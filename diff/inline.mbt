///|
/// Token-level inline diff segment for highlighting intra-line changes.
#derive(Eq, Debug)
pub(all) enum InlineSpan {
  Same(String)
  Removed(String)
  Added(String)
}

///|
/// Classify a character into a coarse token category for word-level splitting.
/// 0 = ASCII/Unicode identifier/number, 1 = whitespace, 2 = punctuation/symbol.
fn char_class(c : Char) -> Int32 {
  if c == ' ' || c == '\t' || c == '\r' || c == '\n' {
    1
  } else if (c >= 'a' && c <= 'z') ||
    (c >= 'A' && c <= 'Z') ||
    (c >= '0' && c <= '9') ||
    c == '_' ||
    c.to_int() >= 0x80 {
    0
  } else {
    2
  }
}

///|
/// Tokenize a single line into words, whitespace runs, and individual punctuation characters.
/// Concatenating all tokens reproduces the original string losslessly.
pub fn tokenize_words(line : String) -> Array[String] {
  let chars = line.to_array()
  let n = chars.length()
  if n == 0 {
    return []
  }
  let tokens : Array[String] = []
  let mut i = 0
  while i < n {
    let cls = char_class(chars[i])
    if cls == 2 {
      let buf = StringBuilder()
      buf.write_char(chars[i])
      tokens.push(buf.to_string())
      i += 1
    } else {
      let buf = StringBuilder()
      while i < n && char_class(chars[i]) == cls {
        buf.write_char(chars[i])
        i += 1
      }
      tokens.push(buf.to_string())
    }
  }
  tokens
}

///|
/// Compute a coalesced word/token-level inline diff between two lines.
/// Adjacent spans of the same kind are merged for compact, readable output.
pub fn diff_inline(old_line : String, new_line : String) -> Array[InlineSpan] {
  let old_tokens = tokenize_words(old_line)
  let new_tokens = tokenize_words(new_line)
  let ops = myers_diff(old_tokens, new_tokens)
  let merged : Array[InlineSpan] = []
  for op in ops {
    let span : InlineSpan = match op {
      Equal(s) => Same(s)
      Delete(s) => Removed(s)
      Insert(s) => Added(s)
    }
    if merged.length() == 0 {
      merged.push(span)
    } else {
      let last_idx = merged.length() - 1
      match (merged[last_idx], span) {
        (Same(a), Same(b)) => merged[last_idx] = Same(a + b)
        (Removed(a), Removed(b)) => merged[last_idx] = Removed(a + b)
        (Added(a), Added(b)) => merged[last_idx] = Added(a + b)
        _ => merged.push(span)
      }
    }
  }
  merged
}

///|
/// Render an inline diff using compact `[-old-]{+new+}` markup (Git word-diff style).
pub fn format_inline_markup(spans : Array[InlineSpan]) -> String {
  let buf = StringBuilder()
  for span in spans {
    match span {
      Same(s) => buf.write_string(s)
      Removed(s) => {
        buf.write_string("[-")
        buf.write_string(s)
        buf.write_string("-]")
      }
      Added(s) => {
        buf.write_string("{+")
        buf.write_string(s)
        buf.write_string("+}")
      }
    }
  }
  buf.to_string()
}
