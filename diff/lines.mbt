///|
/// Line-ending convention detected in or applied to a text document.
#derive(Eq, Debug)
pub(all) enum LineEnding {
  Lf
  CrLf
}

///|
/// Lossless line representation of a text document.
/// Preserves the exact line-ending style and whether the document ended with a newline.
#derive(Eq, Debug)
pub(all) struct TextLines {
  lines : Array[String]
  has_trailing_newline : Bool
  line_ending : LineEnding
}

///|
/// Diff algorithm selection for line-level diffing and three-way merging.
#derive(Eq, Debug)
pub(all) enum DiffAlgorithm {
  /// Exact Myers O(ND) shortest edit script algorithm.
  Myers
  /// Bram Cohen's Patience Diff: anchors on unique matching lines via LIS for cleaner code diffs.
  Patience
  /// Git's modern Histogram Diff: extends Patience by anchoring on lowest-frequency common blocks.
  Histogram
}

///|
/// Single atomic edit operation on a sequence of items.
#derive(Eq, Debug)
pub(all) enum EditOp[T] {
  Equal(T)
  Delete(T)
  Insert(T)
}

///|
/// Split raw text into `TextLines` without losing CRLF or trailing-newline information.
///
/// Empty string `""` produces `lines = []` and `has_trailing_newline = false`.
pub fn split_lines(text : String) -> TextLines {
  if text.length() == 0 {
    return { lines: [], has_trailing_newline: false, line_ending: Lf, }
  }
  let chars = text.to_array()
  let n = chars.length()
  let lines : Array[String] = []
  let buf = StringBuilder()
  let mut crlf_count = 0
  let mut lf_count = 0
  let mut i = 0
  let mut ends_with_newline = false
  while i < n {
    let ch = chars[i]
    if ch == '\r' && i + 1 < n && chars[i + 1] == '\n' {
      crlf_count += 1
      lines.push(buf.to_string())
      buf.reset()
      i += 2
      ends_with_newline = i == n
    } else if ch == '\n' {
      lf_count += 1
      lines.push(buf.to_string())
      buf.reset()
      i += 1
      ends_with_newline = i == n
    } else {
      buf.write_char(ch)
      i += 1
      ends_with_newline = false
    }
  }
  if !ends_with_newline {
    lines.push(buf.to_string())
  }
  let line_ending : LineEnding = if crlf_count > 0 && crlf_count >= lf_count {
    CrLf
  } else {
    Lf
  }
  { lines, has_trailing_newline: ends_with_newline, line_ending, }
}

///|
/// Reconstruct raw text from `TextLines`, restoring line endings and trailing newline fidelity.
pub fn join_lines(doc : TextLines) -> String {
  if doc.lines.length() == 0 {
    return ""
  }
  let sep = match doc.line_ending {
    Lf => "\n"
    CrLf => "\r\n"
  }
  let buf = StringBuilder()
  for i in 0..<doc.lines.length() {
    if i > 0 {
      buf.write_string(sep)
    }
    buf.write_string(doc.lines[i])
  }
  if doc.has_trailing_newline {
    buf.write_string(sep)
  }
  buf.to_string()
}

///|
/// Reconstruct the old (left) sequence from an edit script.
pub fn[T] reconstruct_old(ops : Array[EditOp[T]]) -> Array[T] {
  let out : Array[T] = []
  for op in ops {
    match op {
      Equal(v) | Delete(v) => out.push(v)
      Insert(_) => ()
    }
  }
  out
}

///|
/// Reconstruct the new (right) sequence from an edit script.
pub fn[T] reconstruct_new(ops : Array[EditOp[T]]) -> Array[T] {
  let out : Array[T] = []
  for op in ops {
    match op {
      Equal(v) | Insert(v) => out.push(v)
      Delete(_) => ()
    }
  }
  out
}

///|
/// Edit statistics summary for a diff script.
#derive(Eq, Debug)
pub(all) struct DiffStats {
  equal : Int32
  deletions : Int32
  insertions : Int32
}

///|
/// Count equal, deleted, and inserted elements in an edit script.
pub fn[T] diff_stats(ops : Array[EditOp[T]]) -> DiffStats {
  let mut equal = 0
  let mut deletions = 0
  let mut insertions = 0
  for op in ops {
    match op {
      Equal(_) => equal += 1
      Delete(_) => deletions += 1
      Insert(_) => insertions += 1
    }
  }
  { equal, deletions, insertions, }
}
