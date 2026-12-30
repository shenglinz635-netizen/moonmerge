///|
/// Build a structured `UnifiedPatch` from two raw text strings.
pub fn create_patch(
  old_text : String,
  new_text : String,
  options~ : FormatOptions = FormatOptions::default(),
) -> UnifiedPatch {
  let old_doc = @diff.split_lines(old_text)
  let new_doc = @diff.split_lines(new_text)
  let ops = @diff.diff_lines(
    old_doc.lines,
    new_doc.lines,
    algorithm=options.algorithm,
  )
  let ctx = if options.context_lines < 0 { 0 } else { options.context_lines }

  // Find indices of all non-Equal operations
  let change_indices : Array[Int32] = []
  for idx in 0..<ops.length() {
    match ops[idx] {
      @diff.Equal(_) => ()
      @diff.Delete(_) | @diff.Insert(_) => change_indices.push(idx)
    }
  }

  let eof_newline_changed = old_doc.lines.length() > 0 &&
    new_doc.lines.length() > 0 &&
    old_doc.has_trailing_newline != new_doc.has_trailing_newline

  if change_indices.length() == 0 && !eof_newline_changed {
    return {
      old_path: options.old_path,
      new_path: options.new_path,
      hunks: [],
    }
  }

  // Precompute 0-based (old_line, new_line) cursor before each op
  let old_pos : Array[Int32] = Array::make(ops.length() + 1, 0)
  let new_pos : Array[Int32] = Array::make(ops.length() + 1, 0)
  let mut o_cur = 0
  let mut n_cur = 0
  for i in 0..<ops.length() {
    old_pos[i] = o_cur
    new_pos[i] = n_cur
    match ops[i] {
      @diff.Equal(_) => {
        o_cur += 1
        n_cur += 1
      }
      @diff.Delete(_) => o_cur += 1
      @diff.Insert(_) => n_cur += 1
    }
  }
  old_pos[ops.length()] = o_cur
  new_pos[ops.length()] = n_cur

  // Group change indices into overlapping hunk windows [start, end)
  let groups : Array[(Int32, Int32)] = []
  if change_indices.length() == 0 {
    // Only EOF trailing newline changed: emit a hunk covering the final line with context
    let last_idx = ops.length() - 1
    let start = if last_idx - ctx > 0 { last_idx - ctx } else { 0 }
    groups.push((start, ops.length()))
  } else {
    let mut g_start = if change_indices[0] - ctx > 0 {
      change_indices[0] - ctx
    } else {
      0
    }
    let mut g_end = if change_indices[0] + ctx + 1 < ops.length() {
      change_indices[0] + ctx + 1
    } else {
      ops.length()
    }
    for k in 1..<change_indices.length() {
      let c_idx = change_indices[k]
      let next_start = if c_idx - ctx > 0 { c_idx - ctx } else { 0 }
      let next_end = if c_idx + ctx + 1 < ops.length() {
        c_idx + ctx + 1
      } else {
        ops.length()
      }
      if next_start <= g_end {
        if next_end > g_end {
          g_end = next_end
        }
      } else {
        groups.push((g_start, g_end))
        g_start = next_start
        g_end = next_end
      }
    }
    // If EOF newline changed OR either side lacks a trailing newline at an EOF hunk,
    // ensure the final group covers both the last old line and last new line so
    // `\ No newline at end of file` attaches unambiguously in forward & reverse directions.
    let eof_needs_anchor = eof_newline_changed ||
      (
        g_end == ops.length() &&
        old_doc.lines.length() > 0 &&
        new_doc.lines.length() > 0 &&
        (!old_doc.has_trailing_newline || !new_doc.has_trailing_newline)
      )
    if eof_needs_anchor {
      let mut last_old_op = ops.length() - 1
      while last_old_op > 0 {
        match ops[last_old_op] {
          @diff.Insert(_) => last_old_op -= 1
          _ => break
        }
      }
      let mut last_new_op = ops.length() - 1
      while last_new_op > 0 {
        match ops[last_new_op] {
          @diff.Delete(_) => last_new_op -= 1
          _ => break
        }
      }
      let need_start = if last_old_op < last_new_op {
        last_old_op
      } else {
        last_new_op
      }
      let eof_start = if need_start - ctx > 0 { need_start - ctx } else { 0 }
      if g_end < ops.length() {
        if eof_start <= g_end {
          g_end = ops.length()
        } else {
          groups.push((g_start, g_end))
          g_start = eof_start
          g_end = ops.length()
        }
      } else if need_start < g_start {
        g_start = eof_start
      }
    }
    groups.push((g_start, g_end))
  }

  let hunks : Array[Hunk] = []
  let total_old = old_doc.lines.length()
  let total_new = new_doc.lines.length()

  for group in groups {
    let (start_op, end_op) = group
    let lines : Array[PatchLine] = []
    let mut old_count = 0
    let mut new_count = 0
    for idx in start_op..<end_op {
      match ops[idx] {
        @diff.Equal(s) => {
          // If EOF newline differs and this Equal op is the final line on either side,
          // split into Remove+Add so `\ No newline at end of file` attaches unambiguously.
          let is_last_on_either = eof_newline_changed &&
            (old_pos[idx] + 1 == total_old || new_pos[idx] + 1 == total_new)
          if is_last_on_either {
            lines.push(Remove(s))
            lines.push(Add(s))
          } else {
            lines.push(Context(s))
          }
          old_count += 1
          new_count += 1
        }
        @diff.Delete(s) => {
          lines.push(Remove(s))
          old_count += 1
        }
        @diff.Insert(s) => {
          lines.push(Add(s))
          new_count += 1
        }
      }
    }
    let old_start = if old_count == 0 {
      old_pos[start_op]
    } else {
      old_pos[start_op] + 1
    }
    let new_start = if new_count == 0 {
      new_pos[start_op]
    } else {
      new_pos[start_op] + 1
    }
    let touches_old_end = total_old > 0 && old_pos[end_op] == total_old
    let touches_new_end = total_new > 0 && new_pos[end_op] == total_new
    let old_no_newline = touches_old_end && !old_doc.has_trailing_newline
    let new_no_newline = touches_new_end && !new_doc.has_trailing_newline
    hunks.push({
      old_start,
      old_count,
      new_start,
      new_count,
      section_header: "",
      lines,
      old_no_newline,
      new_no_newline,
    })
  }

  { old_path: options.old_path, new_path: options.new_path, hunks, }
}

///|
fn format_range(start : Int32, count : Int32) -> String {
  if count == 1 {
    start.to_string()
  } else {
    start.to_string() + "," + count.to_string()
  }
}

///|
/// Render a `UnifiedPatch` to standard GNU/Git unified diff text.
pub fn format_patch(patch : UnifiedPatch) -> String {
  if patch.hunks.length() == 0 {
    return ""
  }
  let buf = StringBuilder()
  buf.write_string("--- ")
  buf.write_string(patch.old_path)
  buf.write_char('\n')
  buf.write_string("+++ ")
  buf.write_string(patch.new_path)
  buf.write_char('\n')

  for hunk in patch.hunks {
    buf.write_string("@@ -")
    buf.write_string(format_range(hunk.old_start, hunk.old_count))
    buf.write_string(" +")
    buf.write_string(format_range(hunk.new_start, hunk.new_count))
    buf.write_string(" @@")
    if hunk.section_header.length() > 0 {
      buf.write_char(' ')
      buf.write_string(hunk.section_header)
    }
    buf.write_char('\n')

    // Track last index of old-side lines and new-side lines for EOF marker placement
    let mut last_old_idx = -1
    let mut last_new_idx = -1
    for i in 0..<hunk.lines.length() {
      match hunk.lines[i] {
        Context(_) => {
          last_old_idx = i
          last_new_idx = i
        }
        Remove(_) => last_old_idx = i
        Add(_) => last_new_idx = i
      }
    }

    for i in 0..<hunk.lines.length() {
      match hunk.lines[i] {
        Context(s) => {
          buf.write_char(' ')
          buf.write_string(s)
          buf.write_char('\n')
        }
        Remove(s) => {
          buf.write_char('-')
          buf.write_string(s)
          buf.write_char('\n')
        }
        Add(s) => {
          buf.write_char('+')
          buf.write_string(s)
          buf.write_char('\n')
        }
      }
      if i == last_old_idx &&
        i == last_new_idx &&
        hunk.old_no_newline &&
        hunk.new_no_newline {
        buf.write_string("\\ No newline at end of file\n")
      } else {
        if i == last_old_idx && hunk.old_no_newline {
          buf.write_string("\\ No newline at end of file\n")
        }
        if i == last_new_idx && hunk.new_no_newline {
          buf.write_string("\\ No newline at end of file\n")
        }
      }
    }
  }
  buf.to_string()
}

///|
/// Convenience helper: compute and format a unified diff string directly from two texts.
pub fn unified_diff(
  old_text : String,
  new_text : String,
  options~ : FormatOptions = FormatOptions::default(),
) -> String {
  format_patch(create_patch(old_text, new_text, options~))
}
