///|
test "diff3 merges non-overlapping edits cleanly" {
  let base = "line1\nline2\nline3\nline4\nline5\n"
  let ours = "LINE1_OURS\nline2\nline3\nline4\nline5\n"
  let theirs = "line1\nline2\nline3\nline4\nLINE5_THEIRS\n"
  let res = @merge3.merge3(base, ours, theirs)
  assert_eq(res.has_conflicts, false)
  assert_eq(res.conflict_count, 0)
  assert_eq(res.content, "LINE1_OURS\nline2\nline3\nline4\nLINE5_THEIRS\n")
}

///|
test "diff3 false-conflict convergence: identical edits merge cleanly" {
  let base = "a\nb\nc\n"
  let ours = "a\nB_FIXED\nc\n"
  let theirs = "a\nB_FIXED\nc\n"
  let res = @merge3.merge3(base, ours, theirs)
  assert_eq(res.has_conflicts, false)
  assert_eq(res.content, "a\nB_FIXED\nc\n")
}

///|
test "diff3 identity laws: unchanged side yields the modified side" {
  let base = "fn main() {\n  println(\"v1\")\n}\n"
  let modified = "fn main() {\n  println(\"v2\")\n  println(\"done\")\n}\n"
  let r1 = @merge3.merge3(base, base, modified)
  let r2 = @merge3.merge3(base, modified, base)
  assert_eq(r1.has_conflicts, false)
  assert_eq(r2.has_conflicts, false)
  assert_eq(r1.content, modified)
  assert_eq(r2.content, modified)
}

///|
test "zdiff3 pulls shared prefix/suffix lines outside conflict block" {
  let base = "header\nold_body\nfooter\n"
  let ours = "header\nshared_top\nours_unique\nshared_bot\nfooter\n"
  let theirs = "header\nshared_top\ntheirs_unique\nshared_bot\nfooter\n"

  let zres = @merge3.merge3(base, ours, theirs, options={
    ..@merge3.MergeOptions::default(),
    style: @merge3.ZDiff3,
  })
  assert_eq(zres.has_conflicts, true)
  assert_eq(zres.conflict_count, 1)
  // shared_top and shared_bot must be lifted OUT of the conflict block!
  let expected = "header\nshared_top\n<<<<<<< ours\nours_unique\n||||||| base\nold_body\n=======\ntheirs_unique\n>>>>>>> theirs\nshared_bot\nfooter\n"
  assert_eq(zres.content, expected)
}

///|
test "conflict resolution policies: FavorOurs, FavorTheirs, FavorUnion" {
  let base = "imports:\n- core\n"
  let ours = "imports:\n- core\n- json\n"
  let theirs = "imports:\n- core\n- yaml\n"

  let r_ours = @merge3.merge3(base, ours, theirs, options={
    ..@merge3.MergeOptions::default(),
    policy: @merge3.FavorOurs,
  })
  assert_eq(r_ours.content, "imports:\n- core\n- json\n")

  let r_theirs = @merge3.merge3(base, ours, theirs, options={
    ..@merge3.MergeOptions::default(),
    policy: @merge3.FavorTheirs,
  })
  assert_eq(r_theirs.content, "imports:\n- core\n- yaml\n")

  let r_union = @merge3.merge3(base, ours, theirs, options={
    ..@merge3.MergeOptions::default(),
    policy: @merge3.FavorUnion,
  })
  assert_eq(r_union.content, "imports:\n- core\n- json\n- yaml\n")
}

///|
test "parse_conflict_markers round-trips and resolves individual conflicts" {
  let base = "top\na\nmid\nb\nend\n"
  let ours = "top\na_ours\nmid\nb_ours\nend\n"
  let theirs = "top\na_theirs\nmid\nb_theirs\nend\n"
  let merged = @merge3.merge3(base, ours, theirs)
  assert_eq(merged.conflict_count, 2)

  let parsed = @merge3.parse_conflict_markers(merged.content)
  guard parsed is Ok(regions) else { fail("expected conflict parse ok") }
  assert_eq(regions, merged.regions)

  // Resolve conflict #0 with KeepOurs, conflict #1 with KeepTheirs
  let step1 = @merge3.resolve_conflict(regions, 0, @merge3.KeepOurs)
  let final_text = @merge3.resolve_all(step1, @merge3.KeepTheirs)
  assert_eq(final_text, "top\na_ours\nmid\nb_theirs\nend\n")
}

///|
test "marker collision safety automatically widens conflict markers" {
  let base = "=======\nold\n"
  let ours = "=======\nours\n"
  let theirs = "=======\ntheirs\n"
  let res = @merge3.merge3(base, ours, theirs)
  assert_eq(res.has_conflicts, true)
  // Because content has `=======`, marker width must widen to 9 (`<<<<<<<<<`)
  assert_true(res.content.contains("<<<<<<<<< ours"))
  assert_true(res.content.contains("========="))
  assert_true(res.content.contains(">>>>>>>>> theirs"))
}

///|
test "parse_conflict_markers rejects unclosed and nested markers" {
  let unclosed = "ok\n<<<<<<< ours\nx\n=======\ny\n"
  assert_true(
    @merge3.parse_conflict_markers(unclosed) is Err(@merge3.UnclosedConflict(_)),
  )

  let nested = "<<<<<<< a\n<<<<<<< b\n=======\n>>>>>>> b\n>>>>>>> a\n"
  assert_true(
    @merge3.parse_conflict_markers(nested)
    is Err(@merge3.NestedConflictMarker(_)),
  )
}
