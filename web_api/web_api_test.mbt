///|
test "web_api end-to-end JSON bridge for diff, patch, merge3, resolve, and json_merge3" {
  let d = @json.parse(
    @web_api.api_diff("a\nb\nc\n", "a\nB\nc\n", "histogram", 1),
  )
  guard d is Object(dm) else { fail("expected object") }
  assert_eq(dm.get("algorithm"), Some(Json::string("histogram")))

  let udiff = match dm.get("unified") {
    Some(String(s)) => s
    _ => fail("missing unified diff")
  }
  let p = @json.parse(
    @web_api.api_patch_apply("hdr\na\nb\nc\n", udiff, 10, false),
  )
  guard p is Object(pm) else { fail("expected object") }
  assert_eq(pm.get("ok"), Some(Json::boolean(true)))
  assert_eq(pm.get("content"), Some(Json::string("hdr\na\nB\nc\n")))

  let m = @json.parse(
    @web_api.api_merge3(
      "a\nb\nc\n", "a\nX\nc\n", "a\nY\nc\n", "histogram", "zdiff3", "mark", "ours",
      "base", "theirs",
    ),
  )
  guard m is Object(mm) else { fail("expected object") }
  assert_eq(mm.get("has_conflicts"), Some(Json::boolean(true)))
  let merged_txt = match mm.get("content") {
    Some(String(s)) => s
    _ => fail("missing content")
  }
  let resolved = @json.parse(
    @web_api.api_resolve_conflict(merged_txt, 0, "both", "zdiff3"),
  )
  guard resolved is Object(rm) else { fail("expected object") }
  assert_eq(rm.get("ok"), Some(Json::boolean(true)))
  assert_eq(rm.get("remaining_conflicts"), Some(Json::number(0.0)))

  let jm = @json.parse(
    @web_api.api_json_merge3(
      "{\"a\":1}", "{\"a\":1,\"b\":2}", "{\"a\":1,\"c\":3}", "ours",
    ),
  )
  guard jm is Object(jmm) else { fail("expected object") }
  assert_eq(jmm.get("ok"), Some(Json::boolean(true)))
  assert_eq(jmm.get("has_conflicts"), Some(Json::boolean(false)))
}
