///|
/// A single line inside a unified diff hunk.
#derive(Eq, Debug)
pub(all) enum PatchLine {
  Context(String)
  Remove(String)
  Add(String)
}

///|
/// A single unified diff hunk (`@@ -old_start,old_count +new_start,new_count @@`).
#derive(Eq, Debug)
pub(all) struct Hunk {
  old_start : Int32
  old_count : Int32
  new_start : Int32
  new_count : Int32
  section_header : String
  lines : Array[PatchLine]
  old_no_newline : Bool
  new_no_newline : Bool
}

///|
/// Structured representation of a single-file unified diff patch.
#derive(Eq, Debug)
pub(all) struct UnifiedPatch {
  old_path : String
  new_path : String
  hunks : Array[Hunk]
}

///|
/// Structured error returned when parsing or applying a unified patch fails.
#derive(Eq, Debug)
pub(all) enum PatchError {
  InvalidHeader(line~ : Int32, message~ : String)
  InvalidHunkHeader(line~ : Int32, raw~ : String)
  InvalidHunkLine(line~ : Int32, raw~ : String)
  HunkLengthMismatch(
    hunk_index~ : Int32,
    expected_old~ : Int32,
    actual_old~ : Int32,
    expected_new~ : Int32,
    actual_new~ : Int32,
  )
  HunkApplyFailed(
    hunk_index~ : Int32,
    expected_line~ : Int32,
    message~ : String,
  )
}

///|
/// Configuration for patch generation.
#derive(Eq, Debug)
pub(all) struct FormatOptions {
  old_path : String
  new_path : String
  context_lines : Int32
  algorithm : @diff.DiffAlgorithm
}

///|
/// Default unified diff formatting options (3 context lines, Myers algorithm).
pub fn FormatOptions::default() -> FormatOptions {
  {
    old_path: "a/file",
    new_path: "b/file",
    context_lines: 3,
    algorithm: @diff.Myers,
  }
}

///|
/// Configuration for patch application.
#derive(Eq, Debug)
pub(all) struct ApplyOptions {
  /// Maximum line offset (+/-) to search when exact line numbers shifted.
  /// Set to `0` for strict line-number matching.
  max_offset : Int32
  /// When `true`, apply the patch in reverse (`patch -R`).
  reverse : Bool
}

///|
/// Default patch application options (fuzzy offset search up to +/- 50 lines, forward direction).
pub fn ApplyOptions::default() -> ApplyOptions {
  { max_offset: 50, reverse: false, }
}

///|
/// Detailed report returned upon successful patch application.
#derive(Eq, Debug)
pub(all) struct ApplyReport {
  content : String
  hunks_applied : Int32
  /// Line offset applied for each hunk (0 means exact position match).
  hunk_offsets : Array[Int32]
}
