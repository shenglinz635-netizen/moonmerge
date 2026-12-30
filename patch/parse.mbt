///|
fn parse_uint(s : String) -> Int32? {
  let chars = s.to_array()
  if chars.length() == 0 {
    return None
  }
  let mut acc = 0
  for ch in chars {
    if ch < '0' || ch > '9' {
      return None
    }
    acc = acc * 10 + (ch.to_int() - '0'.to_int())
  }
  Some(acc)
}

///|
fn substr_chars(chars : Array[Char], start : Int32, end : Int32) -> String {
  let buf = StringBuilder()
  let mut i = start
  while i < end && i < chars.length() {
    buf.write_char(chars[i])
    i += 1
  }
  buf.to_string()
}

///|
fn starts_with(s : String, prefix : String) -> Bool {
  let sc = s.to_array()
  let pc = prefix.to_array()
  if sc.length() < pc.length() {
    return false
  }
  for i in 0..<pc.length() {
    if sc[i] != pc[i] {
      return false
    }
  }
  true
}

///|
fn strip_prefix(s : String, prefix : String) -> String? {
  if !starts_with(s, prefix) {
    return None
  }
  let sc = s.to_array()
  let pc = prefix.to_array()
  Some(substr_chars(sc, pc.length(), sc.length()))
}

///|
fn parse_range_spec(spec : String) -> (Int32, Int32)? {
  let chars = spec.to_array()
  let mut comma = -1
  for i in 0..<chars.length() {
    if chars[i] == ',' {
      comma = i
      break
    }
  }
  if comma < 0 {
    match parse_uint(spec) {
      Some(start) => Some((start, 1))
      None => None
    }
  } else {
    let left = substr_chars(chars, 0, comma)
    let right = substr_chars(chars, comma + 1, chars.length())
    match (parse_uint(left), parse_uint(right)) {
      (Some(start), Some(count)) => Some((start, count))
      _ => None
    }
  }
}

///|
/// Parse a unified hunk header line: `@@ -a,b +c,d @@ optional section`.
fn parse_hunk_header(
  line : String,
  line_no : Int32,
) -> Result[(Int32, Int32, Int32, Int32, String), PatchError] {
  guard strip_prefix(line, "@@ -") is Some(rest) else {
    return Err(InvalidHunkHeader(line=line_no, raw=line))
  }
  let rc = rest.to_array()
  // Find space separating old range and "+new_range"
  let mut sp1 = -1
  for i in 0..<rc.length() {
    if rc[i] == ' ' {
      sp1 = i
      break
    }
  }
  if sp1 < 0 || sp1 + 1 >= rc.length() || rc[sp1 + 1] != '+' {
    return Err(InvalidHunkHeader(line=line_no, raw=line))
  }
  let old_spec = substr_chars(rc, 0, sp1)

  // Find " @@" after "+new_range"
  let mut sp2 = -1
  for i in (sp1 + 2)..<rc.length() {
    if rc[i] == ' ' {
      sp2 = i
      break
    }
  }
  if sp2 < 0 ||
    sp2 + 2 >= rc.length() ||
    rc[sp2 + 1] != '@' ||
    rc[sp2 + 2] != '@' {
    return Err(InvalidHunkHeader(line=line_no, raw=line))
  }
  let new_spec = substr_chars(rc, sp1 + 2, sp2)
  let after_at = sp2 + 3
  let section = if after_at < rc.length() && rc[after_at] == ' ' {
    substr_chars(rc, after_at + 1, rc.length())
  } else if after_at < rc.length() {
    substr_chars(rc, after_at, rc.length())
  } else {
    ""
  }

  match (parse_range_spec(old_spec), parse_range_spec(new_spec)) {
    (Some((old_start, old_count)), Some((new_start, new_count))) =>
      Ok((old_start, old_count, new_start, new_count, section))
    _ => Err(InvalidHunkHeader(line=line_no, raw=line))
  }
}

///|
/// Strip optional timestamp tab suffix from `--- path\t2026-...` headers.
fn clean_header_path(raw : String) -> String {
  let chars = raw.to_array()
  for i in 0..<chars.length() {
    if chars[i] == '\t' {
      return substr_chars(chars, 0, i)
    }
  }
  raw
}

///|
/// Parse a single-file unified diff string into a validated `UnifiedPatch`.
///
/// Tolerates optional git preamble lines (`diff --git ...`, `index ...`) before `--- `.
/// Strictly validates every hunk's line counts against its `@@ -a,b +c,d @@` header.
pub fn parse_patch(text : String) -> Result[UnifiedPatch, PatchError] {
  let doc = @diff.split_lines(text)
  let lines = doc.lines
  let n = lines.length()
  if n == 0 {
    return Ok({ old_path: "", new_path: "", hunks: [], })
  }

  // Advance past optional git preamble lines to `--- `
  let mut i = 0
  while i < n && !starts_with(lines[i], "--- ") {
    let cur = lines[i]
    if starts_with(cur, "diff ") ||
      starts_with(cur, "index ") ||
      starts_with(cur, "old mode ") ||
      starts_with(cur, "new mode ") ||
      starts_with(cur, "new file mode ") ||
      starts_with(cur, "deleted file mode ") ||
      cur.length() == 0 {
      i += 1
    } else {
      return Err(
        InvalidHeader(line=i + 1, message="Expected '--- <old_path>' header"),
      )
    }
  }
  if i >= n {
    return Ok({ old_path: "", new_path: "", hunks: [], })
  }

  let old_path = match strip_prefix(lines[i], "--- ") {
    Some(p) => clean_header_path(p)
    None =>
      return Err(
        InvalidHeader(line=i + 1, message="Expected '--- <old_path>' header"),
      )
  }
  i += 1
  if i >= n {
    return Err(
      InvalidHeader(line=i + 1, message="Missing '+++ <new_path>' header"),
    )
  }
  let new_path = match strip_prefix(lines[i], "+++ ") {
    Some(p) => clean_header_path(p)
    None =>
      return Err(
        InvalidHeader(line=i + 1, message="Expected '+++ <new_path>' header"),
      )
  }
  i += 1

  let hunks : Array[Hunk] = []
  while i < n {
    if lines[i].length() == 0 {
      i += 1
      continue
    }
    let header_res = parse_hunk_header(lines[i], i + 1)
    let (old_start, old_count, new_start, new_count, section_header) = match
      header_res {
      Ok(v) => v
      Err(e) => return Err(e)
    }
    i += 1

    let hunk_lines : Array[PatchLine] = []
    let mut seen_old = 0
    let mut seen_new = 0
    let mut old_no_newline = false
    let mut new_no_newline = false
    let mut last_kind = 0 // 1 = Context, 2 = Remove, 3 = Add

    while i < n && !starts_with(lines[i], "@@ ") {
      let raw = lines[i]
      if starts_with(raw, "\\ ") {
        if last_kind == 1 {
          old_no_newline = true
          new_no_newline = true
        } else if last_kind == 2 {
          old_no_newline = true
        } else if last_kind == 3 {
          new_no_newline = true
        }
        i += 1
        continue
      }
      if seen_old >= old_count && seen_new >= new_count && raw.length() == 0 {
        i += 1
        break
      }
      let chars = raw.to_array()
      if chars.length() == 0 {
        // Empty context line stripped of its leading space by some editors
        hunk_lines.push(Context(""))
        seen_old += 1
        seen_new += 1
        last_kind = 1
      } else if chars[0] == ' ' {
        hunk_lines.push(Context(substr_chars(chars, 1, chars.length())))
        seen_old += 1
        seen_new += 1
        last_kind = 1
      } else if chars[0] == '-' {
        hunk_lines.push(Remove(substr_chars(chars, 1, chars.length())))
        seen_old += 1
        last_kind = 2
      } else if chars[0] == '+' {
        hunk_lines.push(Add(substr_chars(chars, 1, chars.length())))
        seen_new += 1
        last_kind = 3
      } else {
        return Err(InvalidHunkLine(line=i + 1, raw~))
      }
      i += 1
    }

    if seen_old != old_count || seen_new != new_count {
      return Err(
        HunkLengthMismatch(
          hunk_index=hunks.length(),
          expected_old=old_count,
          actual_old=seen_old,
          expected_new=new_count,
          actual_new=seen_new,
        ),
      )
    }

    hunks.push({
      old_start,
      old_count,
      new_start,
      new_count,
      section_header,
      lines: hunk_lines,
      old_no_newline,
      new_no_newline,
    })
  }

  Ok({ old_path, new_path, hunks, })
}
