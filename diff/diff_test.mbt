///|
test "split_lines and join_lines preserve LF, CRLF, and trailing newline" {
  let cases = [
    "", "hello", "hello\n", "a\nb\nc", "a\nb\nc\n", "a\r\nb\r\nc\r\n", "a\r\nb\r\n",
    "\n\n", "中文第一行\n第二行🚀\n",
  ]
  for text in cases {
    let parsed = @diff.split_lines(text)
    assert_eq(@diff.join_lines(parsed), text)
  }
  let crlf = @diff.split_lines("x\r\ny\r\n")
  assert_eq(crlf.line_ending, @diff.CrLf)
  assert_eq(crlf.has_trailing_newline, true)
  assert_eq(crlf.lines, ["x", "y"])

  let no_nl = @diff.split_lines("x\ny")
  assert_eq(no_nl.has_trailing_newline, false)
  assert_eq(no_nl.lines, ["x", "y"])
}

///|
test "myers_diff exact shortest edit script and reconstruction" {
  let a = ["A", "B", "C", "A", "B", "B", "A"]
  let b = ["C", "B", "A", "B", "A", "C"]
  let ops = @diff.myers_diff(a, b)
  assert_eq(@diff.reconstruct_old(ops), a)
  assert_eq(@diff.reconstruct_new(ops), b)
  let stats = @diff.diff_stats(ops)
  // Classic Myers paper example: LCS length = 4, edit distance = 5 (3 del + 2 ins)
  assert_eq(stats.equal, 4)
  assert_eq(stats.deletions + stats.insertions, 5)
}

///|
test "myers_diff edge cases: empty, identical, completely disjoint" {
  let empty : Array[String] = []
  assert_eq(@diff.myers_diff(empty, empty), [])
  let ins = @diff.myers_diff(empty, ["a", "b"])
  assert_eq(ins, [@diff.Insert("a"), @diff.Insert("b")])
  let del = @diff.myers_diff(["a", "b"], empty)
  assert_eq(del, [@diff.Delete("a"), @diff.Delete("b")])
  let same = @diff.myers_diff(["x", "y"], ["x", "y"])
  assert_eq(same, [@diff.Equal("x"), @diff.Equal("y")])
  let disj = @diff.myers_diff(["a", "b"], ["c", "d"])
  assert_eq(@diff.reconstruct_old(disj), ["a", "b"])
  assert_eq(@diff.reconstruct_new(disj), ["c", "d"])
  assert_eq(@diff.diff_stats(disj).equal, 0)
}

///|
test "patience_diff anchors on unique function headers cleanly" {
  let old_code = [
    "fn alpha() {", "  println(\"a\")", "}", "", "fn beta() {", "  println(\"b\")",
    "}",
  ]
  let new_code = [
    "fn alpha() {", "  println(\"a\")", "}", "", "fn helper() {", "  println(\"h\")",
    "}", "", "fn beta() {", "  println(\"b\")", "}",
  ]
  let ops = @diff.patience_diff(old_code, new_code)
  assert_eq(@diff.reconstruct_old(ops), old_code)
  assert_eq(@diff.reconstruct_new(ops), new_code)
  // Patience must keep all 7 original lines equal and cleanly insert the 4 helper lines
  let stats = @diff.diff_stats(ops)
  assert_eq(stats.equal, 7)
  assert_eq(stats.deletions, 0)
  assert_eq(stats.insertions, 4)
}

///|
test "patience_diff falls back cleanly when all lines are duplicated" {
  let a = ["}", "}", "a", "a", "}", "}"]
  let b = ["}", "a", "a", "b", "b", "}", "}"]
  let ops_p = @diff.patience_diff(a, b)
  let ops_m = @diff.myers_diff(a, b)
  assert_eq(@diff.reconstruct_old(ops_p), a)
  assert_eq(@diff.reconstruct_new(ops_p), b)
  assert_eq(@diff.reconstruct_old(ops_m), a)
  assert_eq(@diff.reconstruct_new(ops_m), b)
}

///|
test "histogram_diff handles duplicated blocks cleanly and matches reconstruction" {
  // Every single line appears >= 2 times (Patience has 0 unique anchors here!)
  let old_code = [
    "fn work() {", "  step()", "}", "", "fn work() {", "  step()", "}",
  ]
  let new_code = [
    "fn work() {", "  step()", "}", "", "fn extra() {", "  extra()", "}", "", "fn work() {",
    "  step()", "}",
  ]
  let ops = @diff.histogram_diff(old_code, new_code)
  assert_eq(@diff.reconstruct_old(ops), old_code)
  assert_eq(@diff.reconstruct_new(ops), new_code)
  let stats = @diff.diff_stats(ops)
  assert_eq(stats.equal, 7)
  assert_eq(stats.deletions, 0)
  assert_eq(stats.insertions, 4)

  // Verify diff_lines dispatch for Histogram
  let ops2 = @diff.diff_lines(old_code, new_code, algorithm=@diff.Histogram)
  assert_eq(ops2, ops)
}

///|
test "diff_inline highlights word-level edits cleanly" {
  let spans = @diff.diff_inline(
    "let count = compute_sum(items, 10)", "let total = compute_sum(items, 20)",
  )
  let rendered = @diff.format_inline_markup(spans)
  assert_eq(
    rendered, "let [-count-]{+total+} = compute_sum(items, [-10-]{+20+})",
  )
}
