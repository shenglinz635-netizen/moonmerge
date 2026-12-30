///|
/// Output style for conflict markers.
#derive(Eq, Debug)
pub(all) enum ConflictStyle {
  /// Standard 2-way markers: `<<<<<<< ours`, `=======`, `>>>>>>> theirs`.
  Standard
  /// Classic diff3 markers including common ancestor: `<<<<<<<`, `||||||| base`, `=======`, `>>>>>>>`.
  Diff3
  /// Zealous diff3 (modern Git `zdiff3`): trims shared prefix/suffix lines out of conflicts and emits diff3 markers.
  ZDiff3
}

///|
/// Automatic conflict resolution policy during three-way merge.
#derive(Eq, Debug)
pub(all) enum ConflictPolicy {
  /// Emit conflict markers for manual/programmatic resolution.
  MarkConflict
  /// Automatically prefer `ours` on conflicting hunks.
  FavorOurs
  /// Automatically prefer `theirs` on conflicting hunks.
  FavorTheirs
  /// Keep `ours` followed by `theirs` (similar to Git `merge=union`).
  FavorUnion
}

///|
/// Manual resolution choice when resolving a parsed or structured conflict.
#derive(Eq, Debug)
pub(all) enum ResolutionChoice {
  KeepOurs
  KeepTheirs
  KeepBase
  KeepBothOursFirst
  KeepBothTheirsFirst
  Custom(Array[String])
}

///|
/// A single conflicting region carrying the ancestor (`base`) and both divergent sides.
#derive(Eq, Debug)
pub(all) struct ConflictBlock {
  base : Array[String]
  ours : Array[String]
  theirs : Array[String]
}

///|
/// One segment of a three-way merge output: either cleanly merged lines or a conflict block.
#derive(Eq, Debug)
pub(all) enum MergeRegion {
  Clean(Array[String])
  Conflict(ConflictBlock)
}

///|
/// Configuration for three-way merge (`merge3`).
#derive(Eq, Debug)
pub(all) struct MergeOptions {
  algorithm : @diff.DiffAlgorithm
  style : ConflictStyle
  policy : ConflictPolicy
  ours_label : String
  base_label : String
  theirs_label : String
  marker_size : Int32
}

///|
/// Default three-way merge options (`Patience` diff, `ZDiff3` conflict style, standard labels).
pub fn MergeOptions::default() -> MergeOptions {
  {
    algorithm: @diff.Patience,
    style: ZDiff3,
    policy: MarkConflict,
    ours_label: "ours",
    base_label: "base",
    theirs_label: "theirs",
    marker_size: 7,
  }
}

///|
/// Complete result of a three-way merge operation.
#derive(Eq, Debug)
pub(all) struct MergeResult {
  /// Rendered merged text (containing conflict markers if `has_conflicts` and policy is `MarkConflict`).
  content : String
  /// Structured sequence of clean and conflicting regions.
  regions : Array[MergeRegion]
  /// Number of true conflicts detected.
  conflict_count : Int32
  /// Convenience flag: `true` iff `conflict_count > 0`.
  has_conflicts : Bool
}

///|
/// Error raised when parsing conflict markers from a text file.
#derive(Eq, Debug)
pub(all) enum ConflictParseError {
  NestedConflictMarker(line~ : Int32)
  UnexpectedMarker(line~ : Int32, marker~ : String)
  UnclosedConflict(start_line~ : Int32)
}
