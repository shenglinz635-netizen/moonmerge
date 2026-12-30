///|
test "RFC 6901 JSON Pointer escape, unescape, and traversal" {
  let raw = "{\"a/b\": {\"m~n\": [10, 20, 30]}}"
  let doc = @json.parse(raw)
  let ptr = @jsonmerge.join_pointer(
    @jsonmerge.join_pointer(@jsonmerge.join_pointer("", "a/b"), "m~n"),
    "1",
  )
  assert_eq(ptr, "/a~1b/m~0n/1")
  assert_eq(@jsonmerge.get_pointer(doc, ptr), Ok(Json::number(20.0)))
  assert_true(
    @jsonmerge.get_pointer(doc, "/a~1b/missing")
    is Err(@jsonmerge.PathNotFound(_)),
  )
  assert_true(
    @jsonmerge.parse_pointer("no-leading-slash")
    is Err(@jsonmerge.InvalidPointer(_)),
  )
}

///|
test "RFC 6902 diff_json -> patch_ops_to_json -> parse_json_patch -> apply_json_patch round-trip" {
  let old_doc = @json.parse(
    "{\"name\":\"app\",\"version\":1,\"tags\":[\"core\",\"v1\"],\"db\":{\"host\":\"localhost\",\"port\":5432}}",
  )
  let new_doc = @json.parse(
    "{\"name\":\"app\",\"version\":2,\"tags\":[\"core\",\"v2\",\"wasm\"],\"db\":{\"host\":\"0.0.0.0\",\"ssl\":true}}",
  )
  let ops = @jsonmerge.diff_json(old_doc, new_doc)
  // Serialize to RFC 6902 JSON and parse back
  let serialized = @jsonmerge.patch_ops_to_json(ops)
  let parsed = @jsonmerge.parse_json_patch(serialized)
  guard parsed is Ok(ops2) else { fail("expected RFC 6902 parse ok") }
  assert_eq(ops2, ops)

  let applied = @jsonmerge.apply_json_patch(old_doc, ops2)
  assert_eq(applied, Ok(new_doc))
}

///|
test "RFC 6902 Move, Copy, Test, and '-' array append operations" {
  let doc = @json.parse("{\"a\":{\"x\":1},\"list\":[10,20]}")
  let ops : Array[@jsonmerge.JsonPatchOp] = [
    @jsonmerge.Test(path="/a/x", value=Json::number(1.0)),
    @jsonmerge.Copy(from="/a/x", path="/list/-"),
    @jsonmerge.Move(from="/a/x", path="/moved_x"),
  ]
  let applied = @jsonmerge.apply_json_patch(doc, ops)
  let expected = @json.parse("{\"a\":{},\"list\":[10,20,1],\"moved_x\":1}")
  assert_eq(applied, Ok(expected))

  // Failing Test op aborts atomically
  let bad = @jsonmerge.apply_json_patch(doc, [
    @jsonmerge.Test(path="/a/x", value=Json::number(999.0)),
  ])
  assert_true(bad is Err(@jsonmerge.TestFailed(_)))
}

///|
test "merge3_json merges concurrent adjacent JSON keys cleanly (where line diff3 fails)" {
  let base = "{\"host\":\"127.0.0.1\",\"port\":8080}"
  let ours = "{\"host\":\"127.0.0.1\",\"port\":8080,\"tls\":true}"
  let theirs = "{\"host\":\"127.0.0.1\",\"port\":8080,\"timeout\":30}"
  let res = @jsonmerge.merge3_json_str(base, ours, theirs)
  guard res is Ok(m) else { fail("expected clean json merge") }
  assert_eq(m.has_conflicts, false)
  assert_eq(m.conflicts.length(), 0)
  let expected = @json.parse(
    "{\"host\":\"127.0.0.1\",\"port\":8080,\"timeout\":30,\"tls\":true}",
  )
  assert_eq(m.merged, expected)
}

///|
test "merge3_json reports exact RFC 6901 conflict paths on nested objects and arrays" {
  let base = "{\"db\":{\"pool\":10,\"host\":\"a\"},\"items\":[1,2,3]}"
  let ours = "{\"db\":{\"pool\":20,\"host\":\"a\"},\"items\":[0,1,2,3]}"
  let theirs = "{\"db\":{\"pool\":30,\"host\":\"b\"},\"items\":[1,2,3,4]}"
  let res = @jsonmerge.merge3_json_str(
    base,
    ours,
    theirs,
    policy=@jsonmerge.PreferTheirs,
  )
  guard res is Ok(m) else { fail("expected json merge result") }
  assert_eq(m.has_conflicts, true)
  assert_eq(m.conflicts.length(), 1)
  assert_eq(m.conflicts[0].path, "/db/pool")
  // Non-conflicting sibling /db/host AND disjoint array edits [0,..] + [..,4] BOTH merged cleanly!
  let expected = @json.parse(
    "{\"db\":{\"pool\":30,\"host\":\"b\"},\"items\":[0,1,2,3,4]}",
  )
  assert_eq(m.merged, expected)
}

///|
test "merge3_json delete-vs-modify conflict and clean deletion" {
  let base = "{\"keep\":1,\"del_clean\":2,\"del_conflict\":3}"
  let ours = "{\"keep\":1}"
  let theirs = "{\"keep\":1,\"del_clean\":2,\"del_conflict\":99}"
  let res = @jsonmerge.merge3_json_str(
    base,
    ours,
    theirs,
    policy=@jsonmerge.PreferTheirs,
  )
  guard res is Ok(m) else { fail("expected result") }
  assert_eq(m.has_conflicts, true)
  assert_eq(m.conflicts.length(), 1)
  assert_eq(m.conflicts[0].path, "/del_conflict")
  assert_eq(m.merged, @json.parse("{\"keep\":1,\"del_conflict\":99}"))
}
