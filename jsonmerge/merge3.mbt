///|
fn pick_conflict_value(
  base : Json?,
  ours : Json?,
  theirs : Json?,
  policy : JsonMergePolicy,
) -> Json? {
  match policy {
    PreferOurs => ours
    PreferTheirs => theirs
    PreferBase => base
  }
}

///|
/// Three-way structural merge of JSON arrays using exact Myers base alignment.
fn merge3_json_array(
  path : String,
  base : Array[Json],
  ours : Array[Json],
  theirs : Array[Json],
  policy : JsonMergePolicy,
  conflicts : Array[JsonConflict],
) -> Array[Json] {
  let ops_a = @diff.myers_diff(base, ours)
  let ops_b = @diff.myers_diff(base, theirs)

  let match_a : Array[Int32] = Array::make(base.length(), -1)
  let mut bi = 0
  let mut si = 0
  for op in ops_a {
    match op {
      @diff.Equal(_) => {
        match_a[bi] = si
        bi += 1
        si += 1
      }
      @diff.Delete(_) => bi += 1
      @diff.Insert(_) => si += 1
    }
  }

  let match_b : Array[Int32] = Array::make(base.length(), -1)
  bi = 0
  si = 0
  for op in ops_b {
    match op {
      @diff.Equal(_) => {
        match_b[bi] = si
        bi += 1
        si += 1
      }
      @diff.Delete(_) => bi += 1
      @diff.Insert(_) => si += 1
    }
  }

  let out : Array[Json] = []
  let b_len = base.length()
  let a_len = ours.length()
  let t_len = theirs.length()
  let mut b_cur = 0
  let mut a_cur = 0
  let mut t_cur = 0

  while b_cur < b_len || a_cur < a_len || t_cur < t_len {
    if b_cur < b_len && match_a[b_cur] == a_cur && match_b[b_cur] == t_cur {
      out.push(clone_json(base[b_cur]))
      b_cur += 1
      a_cur += 1
      t_cur += 1
      continue
    }

    let mut next_b = b_len
    let mut next_a = a_len
    let mut next_t = t_len
    let mut scan = b_cur
    while scan < b_len {
      let ma = match_a[scan]
      let mb = match_b[scan]
      if ma >= a_cur && mb >= t_cur {
        next_b = scan
        next_a = ma
        next_t = mb
        break
      }
      scan += 1
    }

    let b_slice : Array[Json] = []
    for i in b_cur..<next_b {
      b_slice.push(base[i])
    }
    let a_slice : Array[Json] = []
    for i in a_cur..<next_a {
      a_slice.push(ours[i])
    }
    let t_slice : Array[Json] = []
    for i in t_cur..<next_t {
      t_slice.push(theirs[i])
    }

    if a_slice == b_slice {
      for x in t_slice {
        out.push(clone_json(x))
      }
    } else if t_slice == b_slice || a_slice == t_slice {
      for x in a_slice {
        out.push(clone_json(x))
      }
    } else if b_slice.length() == 1 &&
      a_slice.length() == 1 &&
      t_slice.length() == 1 {
      // Single-element structural recursion (e.g., object inside an array modified by both sides!)
      let elem_path = join_pointer(path, out.length().to_string())
      let merged_elem = merge3_json_rec(
        elem_path,
        b_slice[0],
        a_slice[0],
        t_slice[0],
        policy,
        conflicts,
      )
      out.push(merged_elem)
    } else {
      let elem_path = join_pointer(path, out.length().to_string())
      conflicts.push({
        path: elem_path,
        base: Some(Json::array(b_slice)),
        ours: Some(Json::array(a_slice)),
        theirs: Some(Json::array(t_slice)),
      })
      let chosen = match policy {
        PreferOurs => a_slice
        PreferTheirs => t_slice
        PreferBase => b_slice
      }
      for x in chosen {
        out.push(clone_json(x))
      }
    }

    b_cur = next_b
    a_cur = next_a
    t_cur = next_t
  }
  out
}

///|
fn merge3_json_rec(
  path : String,
  base : Json,
  ours : Json,
  theirs : Json,
  policy : JsonMergePolicy,
  conflicts : Array[JsonConflict],
) -> Json {
  if ours == base {
    return clone_json(theirs)
  }
  if theirs == base || ours == theirs {
    return clone_json(ours)
  }

  match (base, ours, theirs) {
    (Object(b_map), Object(o_map), Object(t_map)) => {
      // Union of all keys in deterministic sorted order
      let key_set : Map[String, Bool] = Map(
        [],
        capacity=b_map.length() + o_map.length() + t_map.length(),
      )
      for k, _ in b_map {
        key_set.set(k, true)
      }
      for k, _ in o_map {
        key_set.set(k, true)
      }
      for k, _ in t_map {
        key_set.set(k, true)
      }
      let keys : Array[String] = []
      for k, _ in key_set {
        keys.push(k)
      }
      keys.sort()

      let out : Map[String, Json] = Map([], capacity=keys.length())
      for k in keys {
        let child_path = join_pointer(path, k)
        let bv = b_map.get(k)
        let ov = o_map.get(k)
        let tv = t_map.get(k)
        match (bv, ov, tv) {
          // Both added the same key
          (None, Some(o), Some(t)) =>
            if o == t {
              out.set(k, clone_json(o))
            } else {
              conflicts.push({
                path: child_path,
                base: None,
                ours: Some(clone_json(o)),
                theirs: Some(clone_json(t)),
              })
              match pick_conflict_value(None, Some(o), Some(t), policy) {
                Some(v) => out.set(k, clone_json(v))
                None => ()
              }
            }
          // Only ours added
          (None, Some(o), None) => out.set(k, clone_json(o))
          // Only theirs added
          (None, None, Some(t)) => out.set(k, clone_json(t))
          // Both deleted
          (Some(_), None, None) => ()
          // Ours deleted, check if theirs modified
          (Some(b), None, Some(t)) =>
            if b == t {
              // Clean deletion
              ()
            } else {
              conflicts.push({
                path: child_path,
                base: Some(clone_json(b)),
                ours: None,
                theirs: Some(clone_json(t)),
              })
              match pick_conflict_value(Some(b), None, Some(t), policy) {
                Some(v) => out.set(k, clone_json(v))
                None => ()
              }
            }
          // Theirs deleted, check if ours modified
          (Some(b), Some(o), None) =>
            if b == o {
              // Clean deletion
              ()
            } else {
              conflicts.push({
                path: child_path,
                base: Some(clone_json(b)),
                ours: Some(clone_json(o)),
                theirs: None,
              })
              match pick_conflict_value(Some(b), Some(o), None, policy) {
                Some(v) => out.set(k, clone_json(v))
                None => ()
              }
            }
          // Present in all three: recurse!
          (Some(b), Some(o), Some(t)) =>
            out.set(k, merge3_json_rec(child_path, b, o, t, policy, conflicts))
          (None, None, None) => ()
        }
      }
      Json::object(out)
    }
    (Array(b_arr), Array(o_arr), Array(t_arr)) =>
      Json::array(
        merge3_json_array(path, b_arr, o_arr, t_arr, policy, conflicts),
      )
    _ => {
      conflicts.push({
        path,
        base: Some(clone_json(base)),
        ours: Some(clone_json(ours)),
        theirs: Some(clone_json(theirs)),
      })
      match policy {
        PreferOurs => clone_json(ours)
        PreferTheirs => clone_json(theirs)
        PreferBase => clone_json(base)
      }
    }
  }
}

///|
/// Perform a three-way structural merge of JSON documents (`base`, `ours`, `theirs`).
///
/// Concurrent changes to different object keys (even adjacent ones that would conflict
/// under line-based `diff3`) merge cleanly. True conflicts are reported with exact
/// RFC 6901 JSON Pointer paths.
pub fn merge3_json(
  base : Json,
  ours : Json,
  theirs : Json,
  policy~ : JsonMergePolicy = PreferOurs,
) -> JsonMergeResult {
  let conflicts : Array[JsonConflict] = []
  let merged = merge3_json_rec("", base, ours, theirs, policy, conflicts)
  { merged, conflicts, has_conflicts: conflicts.length() > 0, }
}

///|
/// Parse three raw JSON strings and run three-way structural JSON merge.
pub fn merge3_json_str(
  base_str : String,
  ours_str : String,
  theirs_str : String,
  policy~ : JsonMergePolicy = PreferOurs,
) -> Result[JsonMergeResult, JsonPatchError] {
  let base = @json.parse(base_str) catch {
    e => return Err(InvalidJson(message="base: " + e.to_string()))
  }
  let ours = @json.parse(ours_str) catch {
    e => return Err(InvalidJson(message="ours: " + e.to_string()))
  }
  let theirs = @json.parse(theirs_str) catch {
    e => return Err(InvalidJson(message="theirs: " + e.to_string()))
  }
  Ok(merge3_json(base, ours, theirs, policy~))
}
