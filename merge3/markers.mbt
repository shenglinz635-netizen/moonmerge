///|
fn repeat_char(ch : Char, count : Int32) -> String {
  let buf = StringBuilder()
  for _ in 0..<count {
    buf.write_char(ch)
  }
  buf.to_string()
}

///|
fn line_starts_with_repeated(line : String, ch : Char, min_len : Int32) -> Bool {
  let chars = line.to_array()
  if chars.length() < min_len {
    return false
  }
  for i in 0..<min_len {
    if chars[i] != ch {
      return false
    }
  }
  true
}

///|
/// Choose a conflict marker width >= `requested` that never collides with content lines.
fn safe_marker_size(regions : Array[MergeRegion], requested : Int32) -> Int32 {
  let mut size = if requested < 4 { 7 } else { requested }
  let mut collision = true
  while collision {
    collision = false
    for r in regions {
      match r {
        Clean(lines) =>
          for l in lines {
            if line_starts_with_repeated(l, '<', size) ||
              line_starts_with_repeated(l, '|', size) ||
              line_starts_with_repeated(l, '=', size) ||
              line_starts_with_repeated(l, '>', size) {
              collision = true
            }
          }
        Conflict(c) => {
          for l in c.base {
            if line_starts_with_repeated(l, '<', size) ||
              line_starts_with_repeated(l, '|', size) ||
              line_starts_with_repeated(l, '=', size) ||
              line_starts_with_repeated(l, '>', size) {
              collision = true
            }
          }
          for l in c.ours {
            if line_starts_with_repeated(l, '<', size) ||
              line_starts_with_repeated(l, '|', size) ||
              line_starts_with_repeated(l, '=', size) ||
              line_starts_with_repeated(l, '>', size) {
              collision = true
            }
          }
          for l in c.theirs {
            if line_starts_with_repeated(l, '<', size) ||
              line_starts_with_repeated(l, '|', size) ||
              line_starts_with_repeated(l, '=', size) ||
              line_starts_with_repeated(l, '>', size) {
              collision = true
            }
          }
        }
      }
    }
    if collision {
      size += 2
    }
  }
  size
}

///|
/// Render `Array[MergeRegion]` to output lines honoring `ConflictPolicy` and `ConflictStyle`.
pub fn render_regions_to_lines(
  regions : Array[MergeRegion],
  options : MergeOptions,
) -> Array[String] {
  let msize = safe_marker_size(regions, options.marker_size)
  let open_mark = repeat_char('<', msize)
  let base_mark = repeat_char('|', msize)
  let mid_mark = repeat_char('=', msize)
  let close_mark = repeat_char('>', msize)

  let out : Array[String] = []
  for r in regions {
    match r {
      Clean(lines) =>
        for l in lines {
          out.push(l)
        }
      Conflict(c) =>
        match options.policy {
          FavorOurs =>
            for l in c.ours {
              out.push(l)
            }
          FavorTheirs =>
            for l in c.theirs {
              out.push(l)
            }
          FavorUnion => {
            for l in c.ours {
              out.push(l)
            }
            for l in c.theirs {
              out.push(l)
            }
          }
          MarkConflict => {
            let head = if options.ours_label.length() > 0 {
              open_mark + " " + options.ours_label
            } else {
              open_mark
            }
            out.push(head)
            for l in c.ours {
              out.push(l)
            }
            match options.style {
              Diff3 | ZDiff3 => {
                let bhead = if options.base_label.length() > 0 {
                  base_mark + " " + options.base_label
                } else {
                  base_mark
                }
                out.push(bhead)
                for l in c.base {
                  out.push(l)
                }
              }
              Standard => ()
            }
            out.push(mid_mark)
            for l in c.theirs {
              out.push(l)
            }
            let tail = if options.theirs_label.length() > 0 {
              close_mark + " " + options.theirs_label
            } else {
              close_mark
            }
            out.push(tail)
          }
        }
    }
  }
  out
}

///|
fn is_marker_line(line : String, ch : Char, min_len : Int32) -> Bool {
  let chars = line.to_array()
  if chars.length() < min_len {
    return false
  }
  let mut i = 0
  while i < chars.length() && chars[i] == ch {
    i += 1
  }
  if i < min_len {
    return false
  }
  // Must be followed by end-of-line or space (standard Git marker syntax)
  i == chars.length() || chars[i] == ' '
}

///|
/// Parse a text document containing Git Standard or Diff3/ZDiff3 conflict markers
/// back into structured `Array[MergeRegion]`.
pub fn parse_conflict_markers(
  text : String,
  marker_size~ : Int32 = 7,
) -> Result[Array[MergeRegion], ConflictParseError] {
  let doc = @diff.split_lines(text)
  let lines = doc.lines
  let regions : Array[MergeRegion] = []
  let clean_buf : Array[String] = []

  // state: 0 = Clean, 1 = Ours, 2 = Base, 3 = Theirs
  let mut state = 0
  let mut start_line = 0
  let mut cur_ours : Array[String] = []
  let mut cur_base : Array[String] = []
  let mut cur_theirs : Array[String] = []

  for idx in 0..<lines.length() {
    let line = lines[idx]
    let line_no = idx + 1
    if is_marker_line(line, '<', marker_size) {
      if state != 0 {
        return Err(NestedConflictMarker(line=line_no))
      }
      if clean_buf.length() > 0 {
        regions.push(Clean(clean_buf.copy()))
        clean_buf.clear()
      }
      state = 1
      start_line = line_no
      cur_ours = []
      cur_base = []
      cur_theirs = []
    } else if is_marker_line(line, '|', marker_size) {
      if state != 1 {
        return Err(UnexpectedMarker(line=line_no, marker="|||||||"))
      }
      state = 2
    } else if is_marker_line(line, '=', marker_size) {
      if state != 1 && state != 2 {
        return Err(UnexpectedMarker(line=line_no, marker="======="))
      }
      state = 3
    } else if is_marker_line(line, '>', marker_size) {
      if state != 3 {
        return Err(UnexpectedMarker(line=line_no, marker=">>>>>>>"))
      }
      regions.push(
        Conflict({ base: cur_base, ours: cur_ours, theirs: cur_theirs, }),
      )
      state = 0
    } else if state == 0 {
      clean_buf.push(line)
    } else if state == 1 {
      cur_ours.push(line)
    } else if state == 2 {
      cur_base.push(line)
    } else {
      cur_theirs.push(line)
    }
  }

  if state != 0 {
    return Err(UnclosedConflict(start_line~))
  }
  if clean_buf.length() > 0 {
    regions.push(Clean(clean_buf))
  }
  Ok(regions)
}

///|
fn pick_resolution(
  c : ConflictBlock,
  choice : ResolutionChoice,
) -> Array[String] {
  match choice {
    KeepOurs => c.ours
    KeepTheirs => c.theirs
    KeepBase => c.base
    KeepBothOursFirst => {
      let out = c.ours.copy()
      for l in c.theirs {
        out.push(l)
      }
      out
    }
    KeepBothTheirsFirst => {
      let out = c.theirs.copy()
      for l in c.ours {
        out.push(l)
      }
      out
    }
    Custom(lines) => lines
  }
}

///|
/// Resolve a specific conflict by 0-based conflict index, returning updated regions.
pub fn resolve_conflict(
  regions : Array[MergeRegion],
  conflict_index : Int32,
  choice : ResolutionChoice,
) -> Array[MergeRegion] {
  let out : Array[MergeRegion] = []
  let mut c_idx = 0
  for r in regions {
    match r {
      Clean(lines) => push_clean(out, lines)
      Conflict(c) => {
        if c_idx == conflict_index {
          push_clean(out, pick_resolution(c, choice))
        } else {
          out.push(Conflict(c))
        }
        c_idx += 1
      }
    }
  }
  out
}

///|
/// Resolve all conflicts in `regions` with a uniform `ResolutionChoice` and render clean text.
pub fn resolve_all(
  regions : Array[MergeRegion],
  choice : ResolutionChoice,
  has_trailing_newline~ : Bool = true,
  line_ending~ : @diff.LineEnding = @diff.Lf,
) -> String {
  let lines : Array[String] = []
  for r in regions {
    match r {
      Clean(ls) =>
        for l in ls {
          lines.push(l)
        }
      Conflict(c) =>
        for l in pick_resolution(c, choice) {
          lines.push(l)
        }
    }
  }
  @diff.join_lines({
    lines,
    has_trailing_newline: if lines.length() == 0 {
      false
    } else {
      has_trailing_newline
    },
    line_ending,
  })
}
