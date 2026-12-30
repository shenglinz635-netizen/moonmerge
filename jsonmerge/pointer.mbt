///|
/// RFC 6902 JSON Patch operation.
#derive(Eq, Debug)
pub(all) enum JsonPatchOp {
  Add(path~ : String, value~ : Json)
  Remove(path~ : String)
  Replace(path~ : String, value~ : Json)
  Move(from~ : String, path~ : String)
  Copy(from~ : String, path~ : String)
  Test(path~ : String, value~ : Json)
}

///|
/// Error returned when parsing or applying RFC 6901 / RFC 6902 JSON patches or parsing JSON.
#derive(Eq, Debug)
pub(all) enum JsonPatchError {
  InvalidJson(message~ : String)
  InvalidPointer(pointer~ : String, message~ : String)
  InvalidPatchOp(index~ : Int32, message~ : String)
  PathNotFound(path~ : String)
  IndexOutOfBounds(path~ : String, index~ : Int32, len~ : Int32)
  TypeMismatch(path~ : String, message~ : String)
  TestFailed(path~ : String, expected~ : Json, actual~ : Json)
}

///|
/// Fallback value choice placed in the merged JSON document when a conflict occurs.
#derive(Eq, Debug)
pub(all) enum JsonMergePolicy {
  PreferOurs
  PreferTheirs
  PreferBase
}

///|
/// A single semantic conflict detected during three-way JSON merge, located by RFC 6901 JSON Pointer.
#derive(Eq, Debug)
pub(all) struct JsonConflict {
  path : String
  base : Json?
  ours : Json?
  theirs : Json?
}

///|
/// Complete result of a three-way structural JSON merge.
#derive(Eq, Debug)
pub(all) struct JsonMergeResult {
  merged : Json
  conflicts : Array[JsonConflict]
  has_conflicts : Bool
}

///|
/// Escape a single key token per RFC 6901 (`~` -> `~0`, `/` -> `~1`).
pub fn escape_pointer_token(token : String) -> String {
  let buf = StringBuilder()
  for ch in token.to_array() {
    if ch == '~' {
      buf.write_string("~0")
    } else if ch == '/' {
      buf.write_string("~1")
    } else {
      buf.write_char(ch)
    }
  }
  buf.to_string()
}

///|
/// Unescape a single RFC 6901 token (`~1` -> `/`, `~0` -> `~`).
pub fn unescape_pointer_token(token : String) -> Result[String, JsonPatchError] {
  let chars = token.to_array()
  let buf = StringBuilder()
  let mut i = 0
  while i < chars.length() {
    if chars[i] == '~' {
      if i + 1 >= chars.length() {
        return Err(
          InvalidPointer(
            pointer=token,
            message="Dangling '~' escape in pointer",
          ),
        )
      }
      if chars[i + 1] == '0' {
        buf.write_char('~')
        i += 2
      } else if chars[i + 1] == '1' {
        buf.write_char('/')
        i += 2
      } else {
        return Err(
          InvalidPointer(
            pointer=token,
            message="Invalid escape sequence in pointer",
          ),
        )
      }
    } else {
      buf.write_char(chars[i])
      i += 1
    }
  }
  Ok(buf.to_string())
}

///|
/// Append a raw key/index token to an RFC 6901 JSON Pointer path.
pub fn join_pointer(base_path : String, token : String) -> String {
  base_path + "/" + escape_pointer_token(token)
}

///|
/// Parse an RFC 6901 JSON Pointer into unescaped path segments.
/// Root pointer `""` returns `Ok([])`.
pub fn parse_pointer(pointer : String) -> Result[Array[String], JsonPatchError] {
  if pointer.length() == 0 {
    return Ok([])
  }
  let chars = pointer.to_array()
  if chars[0] != '/' {
    return Err(
      InvalidPointer(
        pointer~,
        message="Non-empty JSON Pointer must start with '/'",
      ),
    )
  }
  let tokens : Array[String] = []
  let buf = StringBuilder()
  let mut i = 1
  while i < chars.length() {
    if chars[i] == '/' {
      match unescape_pointer_token(buf.to_string()) {
        Ok(tok) => tokens.push(tok)
        Err(e) => return Err(e)
      }
      buf.reset()
    } else {
      buf.write_char(chars[i])
    }
    i += 1
  }
  match unescape_pointer_token(buf.to_string()) {
    Ok(tok) => tokens.push(tok)
    Err(e) => return Err(e)
  }
  Ok(tokens)
}

///|
fn parse_array_index(token : String) -> Int32? {
  let chars = token.to_array()
  if chars.length() == 0 {
    return None
  }
  // RFC 6901 forbids leading zeros except "0" itself
  if chars.length() > 1 && chars[0] == '0' {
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
/// Resolve an RFC 6901 JSON Pointer against a `Json` document.
pub fn get_pointer(
  doc : Json,
  pointer : String,
) -> Result[Json, JsonPatchError] {
  let tokens = match parse_pointer(pointer) {
    Ok(ts) => ts
    Err(e) => return Err(e)
  }
  let mut cur = doc
  for tok in tokens {
    match cur {
      Object(map) =>
        match map.get(tok) {
          Some(v) => cur = v
          None => return Err(PathNotFound(path=pointer))
        }
      Array(arr) =>
        match parse_array_index(tok) {
          Some(idx) if idx >= 0 && idx < arr.length() => cur = arr[idx]
          Some(idx) =>
            return Err(
              IndexOutOfBounds(path=pointer, index=idx, len=arr.length()),
            )
          None =>
            return Err(
              InvalidPointer(
                pointer~,
                message="Invalid array index token '" + tok + "'",
              ),
            )
        }
      _ =>
        return Err(
          TypeMismatch(
            path=pointer,
            message="Cannot traverse into primitive JSON value",
          ),
        )
    }
  }
  Ok(cur)
}
