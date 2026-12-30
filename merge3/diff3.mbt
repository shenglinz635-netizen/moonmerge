///|
/// Extract a mapping `base_idx -> side_idx` (or `-1` if deleted) from a diff script.
fn build_base_matches(
  base_len : Int32,
  ops : Array[@diff.EditOp[String]],
) -> Array[Int32] {
  let map : Array[Int32] = Array::make(base_len, -1)
  let mut bi = 0
  let mut si = 0
  for op in ops {
    match op {
      @diff.Equal(_) => {
        map[bi] = si
        bi += 1
        si += 1
      }
      @diff.Delete(_) => bi += 1
      @diff.Insert(_) => si += 1
    }
  }
  map
}

///|
fn slice_array(arr : Array[String], lo : Int32, hi : Int32) -> Array[String] {
  let out : Array[String] = []
  let mut i = lo
  while i < hi {
    out.push(arr[i])
    i += 1
  }
  out
}

///|
fn push_clean(regions : Array[MergeRegion], lines : Array[String]) -> Unit {
  if lines.length() == 0 {
    return
  }
  if regions.length() > 0 {
    let last_idx = regions.length() - 1
    match regions[last_idx] {
      Clean(existing) => {
        for l in lines {
          existing.push(l)
        }
        return
      }
      Conflict(_) => ()
    }
  }
  regions.push(Clean(lines.copy()))
}

///|
/// Compute the structured `diff3` regions using the formal Khanna-Kunal-Pierce algorithm.
///
/// - Cleanly merges non-overlapping edits on `ours` and `theirs`.
/// - Eliminates false conflicts when both sides apply identical edits.
/// - When `minimize_zdiff3` is `true`, strips shared leading/trailing lines out of
///   conflicting blocks (matching Git's `merge.conflictStyle = zdiff3`).
pub fn diff3_regions(
  base : Array[String],
  ours : Array[String],
  theirs : Array[String],
  algorithm~ : @diff.DiffAlgorithm = @diff.Patience,
  minimize_zdiff3~ : Bool = true,
) -> Array[MergeRegion] {
  let ops_a = @diff.diff_lines(base, ours, algorithm~)
  let ops_b = @diff.diff_lines(base, theirs, algorithm~)
  let match_a = build_base_matches(base.length(), ops_a)
  let match_b = build_base_matches(base.length(), ops_b)

  let b_len = base.length()
  let a_len = ours.length()
  let t_len = theirs.length()

  let regions : Array[MergeRegion] = []
  let mut b_cur = 0
  let mut a_cur = 0
  let mut t_cur = 0

  while b_cur < b_len || a_cur < a_len || t_cur < t_len {
    // Fast path: all three sides aligned on the exact same ancestor line
    if b_cur < b_len && match_a[b_cur] == a_cur && match_b[b_cur] == t_cur {
      let clean_run : Array[String] = []
      while b_cur < b_len && match_a[b_cur] == a_cur && match_b[b_cur] == t_cur {
        clean_run.push(base[b_cur])
        b_cur += 1
        a_cur += 1
        t_cur += 1
      }
      push_clean(regions, clean_run)
      continue
    }

    // Unstable region: locate next sync anchor where both sides match base at >= current cursors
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

    let b_slice = slice_array(base, b_cur, next_b)
    let a_slice = slice_array(ours, a_cur, next_a)
    let t_slice = slice_array(theirs, t_cur, next_t)

    if a_slice == b_slice {
      // Only theirs modified this region
      push_clean(regions, t_slice)
    } else if t_slice == b_slice {
      // Only ours modified this region
      push_clean(regions, a_slice)
    } else if a_slice == t_slice {
      // False conflict: both sides made the exact same edit -> converge cleanly
      push_clean(regions, a_slice)
    } else if minimize_zdiff3 {
      // Zealous diff3: pull shared prefix and suffix of (ours, theirs) outside the conflict
      let mut pre = 0
      while pre < a_slice.length() &&
            pre < t_slice.length() &&
            a_slice[pre] == t_slice[pre] {
        pre += 1
      }
      let mut suf = 0
      while suf < a_slice.length() - pre &&
            suf < t_slice.length() - pre &&
            a_slice[a_slice.length() - 1 - suf] ==
            t_slice[t_slice.length() - 1 - suf] {
        suf += 1
      }

      if pre > 0 {
        push_clean(regions, slice_array(a_slice, 0, pre))
      }

      // Trim matching prefix/suffix from base slice only when it matches the trimmed lines
      let mut b_pre = 0
      while b_pre < pre &&
            b_pre < b_slice.length() &&
            b_slice[b_pre] == a_slice[b_pre] {
        b_pre += 1
      }
      let mut b_suf = 0
      while b_suf < suf &&
            b_suf < b_slice.length() - b_pre &&
            b_slice[b_slice.length() - 1 - b_suf] ==
            a_slice[a_slice.length() - 1 - b_suf] {
        b_suf += 1
      }

      let rem_a = slice_array(a_slice, pre, a_slice.length() - suf)
      let rem_t = slice_array(t_slice, pre, t_slice.length() - suf)
      let rem_b = slice_array(b_slice, b_pre, b_slice.length() - b_suf)
      regions.push(Conflict({ base: rem_b, ours: rem_a, theirs: rem_t, }))

      if suf > 0 {
        push_clean(
          regions,
          slice_array(a_slice, a_slice.length() - suf, a_slice.length()),
        )
      }
    } else {
      regions.push(Conflict({ base: b_slice, ours: a_slice, theirs: t_slice, }))
    }

    b_cur = next_b
    a_cur = next_a
    t_cur = next_t
  }

  regions
}

///|
/// Three-way merge on raw text documents (`base`, `ours`, `theirs`).
///
/// Preserves line endings and applies three-way resolution to trailing newline state.
pub fn merge3(
  base_text : String,
  ours_text : String,
  theirs_text : String,
  options~ : MergeOptions = MergeOptions::default(),
) -> MergeResult {
  let base_doc = @diff.split_lines(base_text)
  let ours_doc = @diff.split_lines(ours_text)
  let theirs_doc = @diff.split_lines(theirs_text)

  let minimize = match options.style {
    ZDiff3 => true
    Standard | Diff3 => false
  }

  let regions = diff3_regions(
    base_doc.lines,
    ours_doc.lines,
    theirs_doc.lines,
    algorithm=options.algorithm,
    minimize_zdiff3=minimize,
  )

  let mut conflict_count = 0
  for r in regions {
    match r {
      Conflict(_) => conflict_count += 1
      Clean(_) => ()
    }
  }

  // Three-way resolution for trailing newline and line ending
  let has_trailing_newline = if ours_doc.has_trailing_newline ==
    base_doc.has_trailing_newline {
    theirs_doc.has_trailing_newline
  } else {
    ours_doc.has_trailing_newline
  }
  let line_ending = if ours_doc.line_ending == base_doc.line_ending {
    theirs_doc.line_ending
  } else {
    ours_doc.line_ending
  }

  let rendered_lines = render_regions_to_lines(regions, options)
  let content = @diff.join_lines({
    lines: rendered_lines,
    has_trailing_newline: if rendered_lines.length() == 0 {
      false
    } else {
      has_trailing_newline
    },
    line_ending,
  })

  { content, regions, conflict_count, has_conflicts: conflict_count > 0, }
}
