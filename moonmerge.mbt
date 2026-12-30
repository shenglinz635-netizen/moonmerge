///|
/// High-level facade for `moonmerge`: Myers/Patience diff, Unified Patch codec
/// & fuzzy applier, and Khanna-Kunal-Pierce three-way merge (`diff3` / `zdiff3`).
///
/// For lower-level types and fine-grained configuration, import the subpackages
/// directly: `moonmerge/diff`, `moonmerge/patch`, and `moonmerge/merge3`.

///|
/// Compute a line-level edit script between two texts using Myers (default) or Patience diff.
pub fn diff_text(
  old_text : String,
  new_text : String,
  algorithm~ : @diff.DiffAlgorithm = @diff.Myers,
) -> Array[@diff.EditOp[String]] {
  @diff.diff_text(old_text, new_text, algorithm~)
}

///|
/// Compute a word/token-level inline diff between two single lines.
pub fn diff_inline(
  old_line : String,
  new_line : String,
) -> Array[@diff.InlineSpan] {
  @diff.diff_inline(old_line, new_line)
}

///|
/// Render an inline word diff as compact `[-old-]{+new+}` markup.
pub fn format_inline_markup(spans : Array[@diff.InlineSpan]) -> String {
  @diff.format_inline_markup(spans)
}

///|
/// Generate a standard GNU/Git unified diff string between `old_text` and `new_text`.
pub fn unified_diff(
  old_text : String,
  new_text : String,
  old_path~ : String = "a/file",
  new_path~ : String = "b/file",
  context_lines~ : Int32 = 3,
  algorithm~ : @diff.DiffAlgorithm = @diff.Myers,
) -> String {
  @patch.unified_diff(old_text, new_text, options={
    old_path,
    new_path,
    context_lines,
    algorithm,
  })
}

///|
/// Parse a single-file unified diff string into a validated `UnifiedPatch`.
pub fn parse_patch(
  patch_text : String,
) -> Result[@patch.UnifiedPatch, @patch.PatchError] {
  @patch.parse_patch(patch_text)
}

///|
/// Parse a multi-file `git diff` / unified diff stream into a list of `UnifiedPatch`es.
pub fn parse_multi_patch(
  patch_text : String,
) -> Result[Array[@patch.UnifiedPatch], @patch.PatchError] {
  @patch.parse_multi_patch(patch_text)
}

///|
/// Parse and apply a unified diff string to `source_text` (supports fuzzy offset matching and reverse mode).
pub fn apply_unified_diff(
  source_text : String,
  patch_text : String,
  max_offset~ : Int32 = 50,
  reverse~ : Bool = false,
) -> Result[@patch.ApplyReport, @patch.PatchError] {
  @patch.apply_unified_diff(source_text, patch_text, options={
    max_offset,
    reverse,
  })
}

///|
/// Perform a three-way merge (`diff3` / `zdiff3`) of `ours` and `theirs` against their common ancestor `base`.
pub fn merge3(
  base : String,
  ours : String,
  theirs : String,
  algorithm~ : @diff.DiffAlgorithm = @diff.Patience,
  style~ : @merge3.ConflictStyle = @merge3.ZDiff3,
  policy~ : @merge3.ConflictPolicy = @merge3.MarkConflict,
  ours_label~ : String = "ours",
  base_label~ : String = "base",
  theirs_label~ : String = "theirs",
) -> @merge3.MergeResult {
  @merge3.merge3(base, ours, theirs, options={
    algorithm,
    style,
    policy,
    ours_label,
    base_label,
    theirs_label,
    marker_size: 7,
  })
}

///|
/// Parse Git Standard / Diff3 / ZDiff3 conflict markers back into structured regions.
pub fn parse_conflict_markers(
  text : String,
  marker_size~ : Int32 = 7,
) -> Result[Array[@merge3.MergeRegion], @merge3.ConflictParseError] {
  @merge3.parse_conflict_markers(text, marker_size~)
}

///|
/// Resolve a single conflict block by 0-based index.
pub fn resolve_conflict(
  regions : Array[@merge3.MergeRegion],
  conflict_index : Int32,
  choice : @merge3.ResolutionChoice,
) -> Array[@merge3.MergeRegion] {
  @merge3.resolve_conflict(regions, conflict_index, choice)
}

///|
/// Resolve all remaining conflicts with a uniform choice and render final clean text.
pub fn resolve_all(
  regions : Array[@merge3.MergeRegion],
  choice : @merge3.ResolutionChoice,
) -> String {
  @merge3.resolve_all(regions, choice)
}

///|
/// Compute a deterministic RFC 6902 JSON Patch transforming `old_doc` into `new_doc`.
pub fn diff_json(
  old_doc : Json,
  new_doc : Json,
) -> Array[@jsonmerge.JsonPatchOp] {
  @jsonmerge.diff_json(old_doc, new_doc)
}

///|
/// Apply RFC 6902 JSON Patch operations to `doc` without mutating the original.
pub fn apply_json_patch(
  doc : Json,
  ops : Array[@jsonmerge.JsonPatchOp],
) -> Result[Json, @jsonmerge.JsonPatchError] {
  @jsonmerge.apply_json_patch(doc, ops)
}

///|
/// Perform a three-way structural merge of JSON documents (`base`, `ours`, `theirs`).
pub fn merge3_json(
  base : Json,
  ours : Json,
  theirs : Json,
  policy~ : @jsonmerge.JsonMergePolicy = @jsonmerge.PreferOurs,
) -> @jsonmerge.JsonMergeResult {
  @jsonmerge.merge3_json(base, ours, theirs, policy~)
}

///|
/// Parse three raw JSON strings and run three-way structural JSON merge.
pub fn merge3_json_str(
  base_str : String,
  ours_str : String,
  theirs_str : String,
  policy~ : @jsonmerge.JsonMergePolicy = @jsonmerge.PreferOurs,
) -> Result[@jsonmerge.JsonMergeResult, @jsonmerge.JsonPatchError] {
  @jsonmerge.merge3_json_str(base_str, ours_str, theirs_str, policy~)
}
