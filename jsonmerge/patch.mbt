///|
fn clone_json(val : Json) -> Json {
  match val {
    Null => Json::null()
    True => Json::boolean(true)
    False => Json::boolean(false)
    Number(n, repr~) => Json::number(n, repr?)
    String(s) => Json::string(s)
    Array(arr) => {
      let copy : Array[Json] = []
      for item in arr {
        copy.push(clone_json(item))
      }
      Json::array(copy)
    }
    Object(map) => {
      let copy : Map[String, Json] = Map([], capacity=map.length())
      for k, v in map {
        copy.set(k, clone_json(v))
      }
      Json::object(copy)
    }
  }
}

///|
fn sorted_keys(map : Map[String, Json]) -> Array[String] {
  let keys : Array[String] = []
  for k, _ in map {
    keys.push(k)
  }
  keys.sort()
  keys
}

///|
/// Compute a deterministic RFC 6902 JSON Patch transforming `old_doc` into `new_doc`.
pub fn diff_json(old_doc : Json, new_doc : Json) -> Array[JsonPatchOp] {
  let ops : Array[JsonPatchOp] = []
  diff_json_rec("", old_doc, new_doc, ops)
  ops
}

///|
fn diff_json_rec(
  path : String,
  old_val : Json,
  new_val : Json,
  ops : Array[JsonPatchOp],
) -> Unit {
  if old_val == new_val {
    return
  }
  match (old_val, new_val) {
    (Object(old_map), Object(new_map)) => {
      let old_keys = sorted_keys(old_map)
      for k in old_keys {
        let child_path = join_pointer(path, k)
        match new_map.get(k) {
          None => ops.push(Remove(path=child_path))
          Some(nv) =>
            match old_map.get(k) {
              Some(ov) => diff_json_rec(child_path, ov, nv, ops)
              None => ()
            }
        }
      }
      let new_keys = sorted_keys(new_map)
      for k in new_keys {
        match old_map.get(k) {
          None =>
            match new_map.get(k) {
              Some(nv) =>
                ops.push(Add(path=join_pointer(path, k), value=clone_json(nv)))
              None => ()
            }
          Some(_) => ()
        }
      }
    }
    (Array(old_arr), Array(new_arr)) => {
      // Use exact Myers diff over array elements and emit index-adjusted RFC 6902 ops
      let edits = @diff.myers_diff(old_arr, new_arr)
      let mut cur_idx = 0
      let mut i = 0
      while i < edits.length() {
        match edits[i] {
          @diff.Equal(_) => {
            cur_idx += 1
            i += 1
          }
          @diff.Delete(ov) =>
            // Coalesce adjacent Delete + Insert into recursive diff (Replace or nested patch!)
            if i + 1 < edits.length() {
              match edits[i + 1] {
                @diff.Insert(nv) => {
                  diff_json_rec(
                    join_pointer(path, cur_idx.to_string()),
                    ov,
                    nv,
                    ops,
                  )
                  cur_idx += 1
                  i += 2
                }
                _ => {
                  ops.push(Remove(path=join_pointer(path, cur_idx.to_string())))
                  i += 1
                }
              }
            } else {
              ops.push(Remove(path=join_pointer(path, cur_idx.to_string())))
              i += 1
            }
          @diff.Insert(nv) => {
            ops.push(
              Add(
                path=join_pointer(path, cur_idx.to_string()),
                value=clone_json(nv),
              ),
            )
            cur_idx += 1
            i += 1
          }
        }
      }
    }
    _ => ops.push(Replace(path~, value=clone_json(new_val)))
  }
}

///|
fn set_at(
  doc : Json,
  tokens : Array[String],
  depth : Int32,
  value : Json,
  is_replace : Bool,
  full_path : String,
) -> Result[Json, JsonPatchError] {
  if depth == tokens.length() {
    return Ok(clone_json(value))
  }
  let tok = tokens[depth]
  let is_leaf = depth + 1 == tokens.length()
  match doc {
    Object(map) => {
      let copy : Map[String, Json] = Map([], capacity=map.length() + 1)
      for k, v in map {
        copy.set(k, v)
      }
      if is_leaf {
        if is_replace && !copy.contains(tok) {
          return Err(PathNotFound(path=full_path))
        }
        copy.set(tok, clone_json(value))
        Ok(Json::object(copy))
      } else {
        match copy.get(tok) {
          None => Err(PathNotFound(path=full_path))
          Some(child) =>
            match
              set_at(child, tokens, depth + 1, value, is_replace, full_path) {
              Ok(updated) => {
                copy.set(tok, updated)
                Ok(Json::object(copy))
              }
              Err(e) => Err(e)
            }
        }
      }
    }
    Array(arr) => {
      let copy = arr.copy()
      if is_leaf {
        if tok == "-" {
          if is_replace {
            return Err(
              InvalidPointer(
                pointer=full_path,
                message="Cannot replace '-' append token",
              ),
            )
          }
          copy.push(clone_json(value))
          return Ok(Json::array(copy))
        }
        match parse_array_index(tok) {
          None =>
            Err(
              InvalidPointer(
                pointer=full_path,
                message="Invalid array index '" + tok + "'",
              ),
            )
          Some(idx) =>
            if is_replace {
              if idx < 0 || idx >= copy.length() {
                return Err(
                  IndexOutOfBounds(path=full_path, index=idx, len=copy.length()),
                )
              }
              copy[idx] = clone_json(value)
              Ok(Json::array(copy))
            } else {
              if idx < 0 || idx > copy.length() {
                return Err(
                  IndexOutOfBounds(path=full_path, index=idx, len=copy.length()),
                )
              }
              let next : Array[Json] = []
              for i in 0..<idx {
                next.push(copy[i])
              }
              next.push(clone_json(value))
              for i in idx..<copy.length() {
                next.push(copy[i])
              }
              Ok(Json::array(next))
            }
        }
      } else {
        match parse_array_index(tok) {
          Some(idx) if idx >= 0 && idx < copy.length() =>
            match
              set_at(copy[idx], tokens, depth + 1, value, is_replace, full_path) {
              Ok(updated) => {
                copy[idx] = updated
                Ok(Json::array(copy))
              }
              Err(e) => Err(e)
            }
          Some(idx) =>
            Err(IndexOutOfBounds(path=full_path, index=idx, len=copy.length()))
          None =>
            Err(
              InvalidPointer(
                pointer=full_path,
                message="Invalid array index '" + tok + "'",
              ),
            )
        }
      }
    }
    _ =>
      Err(
        TypeMismatch(
          path=full_path,
          message="Cannot apply operation inside primitive JSON value",
        ),
      )
  }
}

///|
fn remove_at(
  doc : Json,
  tokens : Array[String],
  depth : Int32,
  full_path : String,
) -> Result[(Json, Json), JsonPatchError] {
  if tokens.length() == 0 {
    return Err(
      InvalidPointer(pointer=full_path, message="Cannot remove root document"),
    )
  }
  let tok = tokens[depth]
  let is_leaf = depth + 1 == tokens.length()
  match doc {
    Object(map) => {
      let copy : Map[String, Json] = Map([], capacity=map.length())
      for k, v in map {
        copy.set(k, v)
      }
      if is_leaf {
        match copy.get(tok) {
          None => Err(PathNotFound(path=full_path))
          Some(removed) => {
            copy.remove(tok)
            Ok((Json::object(copy), removed))
          }
        }
      } else {
        match copy.get(tok) {
          None => Err(PathNotFound(path=full_path))
          Some(child) =>
            match remove_at(child, tokens, depth + 1, full_path) {
              Ok((updated, removed)) => {
                copy.set(tok, updated)
                Ok((Json::object(copy), removed))
              }
              Err(e) => Err(e)
            }
        }
      }
    }
    Array(arr) => {
      let copy = arr.copy()
      match parse_array_index(tok) {
        Some(idx) if idx >= 0 && idx < copy.length() =>
          if is_leaf {
            let removed = copy[idx]
            let next : Array[Json] = []
            for i in 0..<copy.length() {
              if i != idx {
                next.push(copy[i])
              }
            }
            Ok((Json::array(next), removed))
          } else {
            match remove_at(copy[idx], tokens, depth + 1, full_path) {
              Ok((updated, removed)) => {
                copy[idx] = updated
                Ok((Json::array(copy), removed))
              }
              Err(e) => Err(e)
            }
          }
        Some(idx) =>
          Err(IndexOutOfBounds(path=full_path, index=idx, len=copy.length()))
        None =>
          Err(
            InvalidPointer(
              pointer=full_path,
              message="Invalid array index '" + tok + "'",
            ),
          )
      }
    }
    _ =>
      Err(
        TypeMismatch(
          path=full_path,
          message="Cannot remove inside primitive JSON value",
        ),
      )
  }
}

///|
/// Apply a sequence of RFC 6902 JSON Patch operations to `doc` without mutating the original.
pub fn apply_json_patch(
  doc : Json,
  ops : Array[JsonPatchOp],
) -> Result[Json, JsonPatchError] {
  let mut cur = clone_json(doc)
  for op in ops {
    match op {
      Add(path~, value~) => {
        let tokens = match parse_pointer(path) {
          Ok(ts) => ts
          Err(e) => return Err(e)
        }
        match set_at(cur, tokens, 0, value, false, path) {
          Ok(next) => cur = next
          Err(e) => return Err(e)
        }
      }
      Replace(path~, value~) => {
        let tokens = match parse_pointer(path) {
          Ok(ts) => ts
          Err(e) => return Err(e)
        }
        match set_at(cur, tokens, 0, value, true, path) {
          Ok(next) => cur = next
          Err(e) => return Err(e)
        }
      }
      Remove(path~) => {
        let tokens = match parse_pointer(path) {
          Ok(ts) => ts
          Err(e) => return Err(e)
        }
        match remove_at(cur, tokens, 0, path) {
          Ok((next, _)) => cur = next
          Err(e) => return Err(e)
        }
      }
      Move(from~, path~) => {
        let from_tokens = match parse_pointer(from) {
          Ok(ts) => ts
          Err(e) => return Err(e)
        }
        let to_tokens = match parse_pointer(path) {
          Ok(ts) => ts
          Err(e) => return Err(e)
        }
        match remove_at(cur, from_tokens, 0, from) {
          Err(e) => return Err(e)
          Ok((without_from, moved_val)) =>
            match set_at(without_from, to_tokens, 0, moved_val, false, path) {
              Ok(next) => cur = next
              Err(e) => return Err(e)
            }
        }
      }
      Copy(from~, path~) => {
        let copied = match get_pointer(cur, from) {
          Ok(v) => v
          Err(e) => return Err(e)
        }
        let to_tokens = match parse_pointer(path) {
          Ok(ts) => ts
          Err(e) => return Err(e)
        }
        match set_at(cur, to_tokens, 0, copied, false, path) {
          Ok(next) => cur = next
          Err(e) => return Err(e)
        }
      }
      Test(path~, value~) =>
        match get_pointer(cur, path) {
          Err(e) => return Err(e)
          Ok(actual) =>
            if actual != value {
              return Err(TestFailed(path~, expected=value, actual~))
            }
        }
    }
  }
  Ok(cur)
}

///|
/// Serialize RFC 6902 patch operations to a standard JSON array.
pub fn patch_ops_to_json(ops : Array[JsonPatchOp]) -> Json {
  let arr : Array[Json] = []
  for op in ops {
    let m : Map[String, Json] = Map([], capacity=3)
    match op {
      Add(path~, value~) => {
        m.set("op", Json::string("add"))
        m.set("path", Json::string(path))
        m.set("value", value)
      }
      Remove(path~) => {
        m.set("op", Json::string("remove"))
        m.set("path", Json::string(path))
      }
      Replace(path~, value~) => {
        m.set("op", Json::string("replace"))
        m.set("path", Json::string(path))
        m.set("value", value)
      }
      Move(from~, path~) => {
        m.set("op", Json::string("move"))
        m.set("from", Json::string(from))
        m.set("path", Json::string(path))
      }
      Copy(from~, path~) => {
        m.set("op", Json::string("copy"))
        m.set("from", Json::string(from))
        m.set("path", Json::string(path))
      }
      Test(path~, value~) => {
        m.set("op", Json::string("test"))
        m.set("path", Json::string(path))
        m.set("value", value)
      }
    }
    arr.push(Json::object(m))
  }
  Json::array(arr)
}

///|
/// Parse an RFC 6902 JSON Patch document (JSON array of operation objects).
pub fn parse_json_patch(
  doc : Json,
) -> Result[Array[JsonPatchOp], JsonPatchError] {
  guard doc is Array(items) else {
    return Err(
      InvalidPatchOp(index=0, message="RFC 6902 patch must be a JSON array"),
    )
  }
  let ops : Array[JsonPatchOp] = []
  for idx in 0..<items.length() {
    guard items[idx] is Object(m) else {
      return Err(
        InvalidPatchOp(index=idx, message="Patch entry must be an object"),
      )
    }
    let op_name = match m.get("op") {
      Some(String(s)) => s
      _ =>
        return Err(
          InvalidPatchOp(index=idx, message="Missing string 'op' field"),
        )
    }
    let path = match m.get("path") {
      Some(String(s)) => s
      _ =>
        return Err(
          InvalidPatchOp(index=idx, message="Missing string 'path' field"),
        )
    }
    match op_name {
      "add" =>
        match m.get("value") {
          Some(v) => ops.push(Add(path~, value=v))
          None =>
            return Err(
              InvalidPatchOp(index=idx, message="'add' requires 'value'"),
            )
        }
      "remove" => ops.push(Remove(path~))
      "replace" =>
        match m.get("value") {
          Some(v) => ops.push(Replace(path~, value=v))
          None =>
            return Err(
              InvalidPatchOp(index=idx, message="'replace' requires 'value'"),
            )
        }
      "move" =>
        match m.get("from") {
          Some(String(f)) => ops.push(Move(from=f, path~))
          _ =>
            return Err(
              InvalidPatchOp(index=idx, message="'move' requires string 'from'"),
            )
        }
      "copy" =>
        match m.get("from") {
          Some(String(f)) => ops.push(Copy(from=f, path~))
          _ =>
            return Err(
              InvalidPatchOp(index=idx, message="'copy' requires string 'from'"),
            )
        }
      "test" =>
        match m.get("value") {
          Some(v) => ops.push(Test(path~, value=v))
          None =>
            return Err(
              InvalidPatchOp(index=idx, message="'test' requires 'value'"),
            )
        }
      _ =>
        return Err(
          InvalidPatchOp(index=idx, message="Unknown op '" + op_name + "'"),
        )
    }
  }
  Ok(ops)
}
