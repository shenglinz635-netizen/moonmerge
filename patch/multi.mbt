///|
/// Parse a multi-file unified diff stream (e.g., output of `git diff` spanning
/// multiple files) into an ordered list of validated `UnifiedPatch` entries.
pub fn parse_multi_patch(
  text : String,
) -> Result[Array[UnifiedPatch], PatchError] {
  let doc = @diff.split_lines(text)
  let lines = doc.lines
  let n = lines.length()
  if n == 0 {
    return Ok([])
  }

  // Split stream into per-file sections.
  // A new file section starts at `diff --git ...` or at `--- ` when not already
  // inside a freshly started `diff --git` preamble.
  let sections : Array[(Int32, Array[String])] = []
  let mut cur_start = 0
  let mut cur_lines : Array[String] = []
  let mut seen_header_in_section = false

  for i in 0..<n {
    let line = lines[i]
    let is_git_start = starts_with(line, "diff --git ")
    let is_new_file_header = starts_with(line, "--- ") &&
      seen_header_in_section &&
      i + 1 < n &&
      starts_with(lines[i + 1], "+++ ")

    if (is_git_start && cur_lines.length() > 0) || is_new_file_header {
      sections.push((cur_start, cur_lines))
      cur_start = i
      cur_lines = []
      seen_header_in_section = false
    }
    if starts_with(line, "--- ") {
      seen_header_in_section = true
    }
    cur_lines.push(line)
  }
  if cur_lines.length() > 0 {
    sections.push((cur_start, cur_lines))
  }

  let patches : Array[UnifiedPatch] = []
  for sec in sections {
    let (line_offset, sec_lines) = sec
    let joined = @diff.join_lines({
      lines: sec_lines,
      has_trailing_newline: true,
      line_ending: @diff.Lf,
    })
    match parse_patch(joined) {
      Ok(p) =>
        if p.old_path.length() > 0 ||
          p.new_path.length() > 0 ||
          p.hunks.length() > 0 {
          patches.push(p)
        }
      Err(InvalidHeader(line~, message~)) =>
        return Err(InvalidHeader(line=line + line_offset, message~))
      Err(InvalidHunkHeader(line~, raw~)) =>
        return Err(InvalidHunkHeader(line=line + line_offset, raw~))
      Err(InvalidHunkLine(line~, raw~)) =>
        return Err(InvalidHunkLine(line=line + line_offset, raw~))
      Err(e) => return Err(e)
    }
  }
  Ok(patches)
}

///|
/// Format multiple `UnifiedPatch` entries into a single combined multi-file unified diff.
pub fn format_multi_patch(patches : Array[UnifiedPatch]) -> String {
  let buf = StringBuilder()
  for p in patches {
    let rendered = format_patch(p)
    if rendered.length() > 0 {
      buf.write_string(rendered)
    }
  }
  buf.to_string()
}

///|
/// Summary statistics for a parsed `UnifiedPatch`.
#derive(Eq, Debug)
pub(all) struct PatchSummary {
  old_path : String
  new_path : String
  hunks : Int32
  insertions : Int32
  deletions : Int32
}

///|
/// Compute insertion/deletion/hunk statistics for a `UnifiedPatch`.
pub fn summarize_patch(patch : UnifiedPatch) -> PatchSummary {
  let mut insertions = 0
  let mut deletions = 0
  for h in patch.hunks {
    for l in h.lines {
      match l {
        Add(_) => insertions += 1
        Remove(_) => deletions += 1
        Context(_) => ()
      }
    }
  }
  {
    old_path: patch.old_path,
    new_path: patch.new_path,
    hunks: patch.hunks.length(),
    insertions,
    deletions,
  }
}
