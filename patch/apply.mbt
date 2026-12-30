///|
/// Invert a hunk so it can be applied in reverse (`patch -R`).
fn reverse_hunk(h : Hunk) -> Hunk {
  let rev_lines : Array[PatchLine] = []
  for pl in h.lines {
    match pl {
      Context(s) => rev_lines.push(Context(s))
      Remove(s) => rev_lines.push(Add(s))
      Add(s) => rev_lines.push(Remove(s))
    }
  }
  {
    old_start: h.new_start,
    old_count: h.new_count,
    new_start: h.old_start,
    new_count: h.old_count,
    section_header: h.section_header,
    lines: rev_lines,
    old_no_newline: h.new_no_newline,
    new_no_newline: h.old_no_newline,
  }
}

///|
/// Check whether `expected` lines match `source` starting at 0-based index `pos`.
fn matches_at(
  source : Array[String],
  pos : Int32,
  expected : Array[String],
) -> Bool {
  if pos < 0 || pos + expected.length() > source.length() {
    return false
  }
  for i in 0..<expected.length() {
    if source[pos + i] != expected[i] {
      return false
    }
  }
  true
}

///|
/// Find the closest matching 0-based position >= `min_pos` within `+/- max_offset` of `target`.
fn find_hunk_position(
  source : Array[String],
  target : Int32,
  min_pos : Int32,
  max_offset : Int32,
  expected : Array[String],
) -> (Int32, Int32)? {
  // Empty expected slice (pure insertion) anchors at clamped target
  if expected.length() == 0 {
    let clamped = if target < min_pos {
      min_pos
    } else if target > source.length() {
      source.length()
    } else {
      target
    }
    return Some((clamped, clamped - target))
  }
  if target >= min_pos && matches_at(source, target, expected) {
    return Some((target, 0))
  }
  let limit = if max_offset < 0 { 0 } else { max_offset }
  for delta in 1..<=limit {
    let pos_plus = target + delta
    if pos_plus >= min_pos && matches_at(source, pos_plus, expected) {
      return Some((pos_plus, delta))
    }
    let pos_minus = target - delta
    if pos_minus >= min_pos && matches_at(source, pos_minus, expected) {
      return Some((pos_minus, -delta))
    }
  }
  None
}

///|
/// Apply a structured `UnifiedPatch` to `source_text`.
///
/// Supports strict or fuzzy line-offset matching, reverse patching (`patch -R`),
/// and exact preservation/update of trailing newline and CRLF/LF endings.
pub fn apply_patch(
  source_text : String,
  patch : UnifiedPatch,
  options~ : ApplyOptions = ApplyOptions::default(),
) -> Result[ApplyReport, PatchError] {
  if patch.hunks.length() == 0 {
    return Ok({ content: source_text, hunks_applied: 0, hunk_offsets: [], })
  }

  let doc = @diff.split_lines(source_text)
  let src = doc.lines
  let out : Array[String] = []
  let offsets : Array[Int32] = []
  let mut cursor = 0
  let mut running_delta = 0
  let mut final_trailing_newline = doc.has_trailing_newline

  for h_idx in 0..<patch.hunks.length() {
    let hunk = if options.reverse {
      reverse_hunk(patch.hunks[h_idx])
    } else {
      patch.hunks[h_idx]
    }

    let expected : Array[String] = []
    let replacement : Array[String] = []
    for pl in hunk.lines {
      match pl {
        Context(s) => {
          expected.push(s)
          replacement.push(s)
        }
        Remove(s) => expected.push(s)
        Add(s) => replacement.push(s)
      }
    }

    // 1-based old_start to 0-based index (old_count == 0 means insert after old_start)
    let base_idx = if hunk.old_count == 0 {
      hunk.old_start
    } else if hunk.old_start > 0 {
      hunk.old_start - 1
    } else {
      0
    }
    let predicted_idx = base_idx + running_delta

    match
      find_hunk_position(
        src,
        predicted_idx,
        cursor,
        options.max_offset,
        expected,
      ) {
      None =>
        return Err(
          HunkApplyFailed(
            hunk_index=h_idx,
            expected_line=base_idx + 1,
            message="Hunk context/removed lines did not match target text",
          ),
        )
      Some((match_pos, local_offset)) => {
        // Copy untouched lines before match_pos
        while cursor < match_pos {
          out.push(src[cursor])
          cursor += 1
        }
        // Emit replacement lines
        for line in replacement {
          out.push(line)
        }
        cursor = match_pos + expected.length()
        offsets.push(match_pos - base_idx)
        running_delta = running_delta + local_offset

        // Update EOF trailing newline flag when hunk reaches the end of source
        if cursor == src.length() {
          if hunk.new_no_newline {
            final_trailing_newline = false
          } else if hunk.old_no_newline && !hunk.new_no_newline {
            final_trailing_newline = true
          } else if src.length() == 0 && replacement.length() > 0 {
            final_trailing_newline = !hunk.new_no_newline
          }
        }
      }
    }
  }

  // Copy remaining lines after last hunk
  while cursor < src.length() {
    out.push(src[cursor])
    cursor += 1
  }

  let result_doc : @diff.TextLines = {
    lines: out,
    has_trailing_newline: if out.length() == 0 {
      false
    } else {
      final_trailing_newline
    },
    line_ending: doc.line_ending,
  }

  Ok({
    content: @diff.join_lines(result_doc),
    hunks_applied: patch.hunks.length(),
    hunk_offsets: offsets,
  })
}

///|
/// Parse a raw unified diff string and apply it to `source_text`.
pub fn apply_unified_diff(
  source_text : String,
  patch_text : String,
  options~ : ApplyOptions = ApplyOptions::default(),
) -> Result[ApplyReport, PatchError] {
  match parse_patch(patch_text) {
    Err(e) => Err(e)
    Ok(p) => apply_patch(source_text, p, options~)
  }
}

///|
/// Check whether a unified patch applies cleanly without throwing or modifying inputs.
pub fn can_apply(
  source_text : String,
  patch : UnifiedPatch,
  options~ : ApplyOptions = ApplyOptions::default(),
) -> Bool {
  match apply_patch(source_text, patch, options~) {
    Ok(_) => true
    Err(_) => false
  }
}
