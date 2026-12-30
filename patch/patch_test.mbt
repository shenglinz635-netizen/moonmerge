///|
test "unified diff format -> parse -> apply exact round-trip" {
  let old_text = "line1\nline2\nline3\nline4\nline5\nline6\nline7\nline8\nline9\nline10\nline11\nline12\n"
  let new_text = "line1\nline2_mod\nline3\nline4\nline5\nline6\nline7\nline8\nline9\nline10\nline11_a\nline11_b\nline12\n"
  let diff_str = @patch.unified_diff(old_text, new_text)
  let parsed = @patch.parse_patch(diff_str)
  guard parsed is Ok(p) else { fail("expected valid patch parse") }
  assert_eq(p.hunks.length(), 2)
  let applied = @patch.apply_patch(old_text, p)
  guard applied is Ok(rep) else { fail("expected clean patch apply") }
  assert_eq(rep.content, new_text)
  assert_eq(rep.hunks_applied, 2)
  assert_eq(rep.hunk_offsets, [0, 0])
}

///|
test "reverse patch (patch -R) restores original text exactly" {
  let old_text = "alpha\nbeta\ngamma\ndelta\n"
  let new_text = "alpha\nBETA_UPDATED\ngamma\nepsilon\ndelta\n"
  let diff_str = @patch.unified_diff(old_text, new_text)
  let rev_opts : @patch.ApplyOptions = { max_offset: 0, reverse: true, }
  let res = @patch.apply_unified_diff(new_text, diff_str, options=rev_opts)
  guard res is Ok(rep) else { fail("expected reverse apply to succeed") }
  assert_eq(rep.content, old_text)
}

///|
test "fuzzy offset matching applies patch when preceding lines shifted" {
  let v1 = "a\nb\nc\nd\ne\nf\n"
  let v2 = "a\nb\nc\nd_changed\ne\nf\n"
  let diff_str = @patch.unified_diff(v1, v2, options={
    ..@patch.FormatOptions::default(),
    context_lines: 1,
  })
  // Insert 3 new lines at the top before applying the patch
  let shifted = "header1\nheader2\nheader3\na\nb\nc\nd\ne\nf\n"
  let strict = @patch.apply_unified_diff(shifted, diff_str, options={
    max_offset: 0,
    reverse: false,
  })
  assert_true(strict is Err(@patch.HunkApplyFailed(_)))

  let fuzzy = @patch.apply_unified_diff(shifted, diff_str, options={
    max_offset: 10,
    reverse: false,
  })
  guard fuzzy is Ok(rep) else { fail("expected fuzzy match to succeed") }
  assert_eq(
    rep.content,
    "header1\nheader2\nheader3\na\nb\nc\nd_changed\ne\nf\n",
  )
  assert_eq(rep.hunk_offsets, [3])
}

///|
test "missing trailing newline handling across format, parse, apply, and reverse" {
  let old_no_nl = "first\nsecond"
  let new_with_nl = "first\nsecond\n"
  let diff_str = @patch.unified_diff(old_no_nl, new_with_nl)
  assert_true(diff_str.contains("\\ No newline at end of file"))
  let fwd = @patch.apply_unified_diff(old_no_nl, diff_str)
  guard fwd is Ok(rep_f) else { fail("forward apply failed") }
  assert_eq(rep_f.content, new_with_nl)

  let rev = @patch.apply_unified_diff(new_with_nl, diff_str, options={
    max_offset: 0,
    reverse: true,
  })
  guard rev is Ok(rep_r) else { fail("reverse apply failed") }
  assert_eq(rep_r.content, old_no_nl)
}

///|
test "empty file creation and full deletion round-trip" {
  let created_diff = @patch.unified_diff("", "hello\nworld\n")
  let fwd = @patch.apply_unified_diff("", created_diff)
  guard fwd is Ok(rep) else { fail("create patch apply failed") }
  assert_eq(rep.content, "hello\nworld\n")

  let del_diff = @patch.unified_diff("hello\nworld\n", "")
  let del_res = @patch.apply_unified_diff("hello\nworld\n", del_diff)
  guard del_res is Ok(rep2) else { fail("delete patch apply failed") }
  assert_eq(rep2.content, "")
}

///|
test "parse_patch reports line-numbered errors on malformed inputs" {
  let bad_header = "not a diff\n"
  assert_true(@patch.parse_patch(bad_header) is Err(@patch.InvalidHeader(_)))

  let bad_hunk = "--- a/f\n+++ b/f\n@@ bad header @@\n"
  assert_true(@patch.parse_patch(bad_hunk) is Err(@patch.InvalidHunkHeader(_)))

  let bad_len = "--- a/f\n+++ b/f\n@@ -1,3 +1,3 @@\n line1\n"
  assert_true(@patch.parse_patch(bad_len) is Err(@patch.HunkLengthMismatch(_)))
}
