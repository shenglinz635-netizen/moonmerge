///|
/// Exact Myers O(ND) shortest edit script (SES) algorithm.
///
/// Computes a minimal edit script transforming `old_seq` into `new_seq`.
/// Strips common prefix and suffix in O(N) before running the D-path search
/// so identical or mostly-unchanged files complete in linear time.
pub fn[T : Eq] myers_diff(
  old_seq : Array[T],
  new_seq : Array[T],
) -> Array[EditOp[T]] {
  let n_total = old_seq.length()
  let m_total = new_seq.length()

  // Strip common prefix
  let mut prefix = 0
  while prefix < n_total &&
        prefix < m_total &&
        old_seq[prefix] == new_seq[prefix] {
    prefix += 1
  }

  // Strip common suffix
  let mut suffix = 0
  while suffix < n_total - prefix &&
        suffix < m_total - prefix &&
        old_seq[n_total - 1 - suffix] == new_seq[m_total - 1 - suffix] {
    suffix += 1
  }

  let a_start = prefix
  let a_end = n_total - suffix
  let b_start = prefix
  let b_end = m_total - suffix
  let n = a_end - a_start
  let m = b_end - b_start

  let result : Array[EditOp[T]] = []
  for i in 0..<prefix {
    result.push(Equal(old_seq[i]))
  }

  if n == 0 {
    for j in b_start..<b_end {
      result.push(Insert(new_seq[j]))
    }
  } else if m == 0 {
    for i in a_start..<a_end {
      result.push(Delete(old_seq[i]))
    }
  } else {
    let mid_ops = myers_core(old_seq, a_start, n, new_seq, b_start, m)
    for op in mid_ops {
      result.push(op)
    }
  }

  for i in (n_total - suffix)..<n_total {
    result.push(Equal(old_seq[i]))
  }
  result
}

///|
/// Core Myers forward D-path search with trace snapshots and deterministic backtracking.
fn[T : Eq] myers_core(
  old_seq : Array[T],
  a_off : Int32,
  n : Int32,
  new_seq : Array[T],
  b_off : Int32,
  m : Int32,
) -> Array[EditOp[T]] {
  let max_d = n + m
  let offset = max_d
  let v_len = 2 * max_d + 1
  let v : Array[Int32] = Array::make(v_len, 0)
  let trace : Array[Array[Int32]] = []

  let mut final_d = 0
  let mut found = false
  for d = 0; d <= max_d && !found; d = d + 1 {
    // Save snapshot of V before computing step d
    trace.push(v.copy())
    let mut k = -d
    while k <= d {
      let mut x = if k == -d ||
        (k != d && v[offset + k - 1] < v[offset + k + 1]) {
        v[offset + k + 1]
      } else {
        v[offset + k - 1] + 1
      }
      let mut y = x - k
      while x < n && y < m && old_seq[a_off + x] == new_seq[b_off + y] {
        x += 1
        y += 1
      }
      v[offset + k] = x
      if x >= n && y >= m {
        final_d = d
        found = true
        break
      }
      k += 2
    }
  }

  // Backtrack from (n, m) to (0, 0)
  let rev_ops : Array[EditOp[T]] = []
  let mut x = n
  let mut y = m
  let mut d = final_d
  while d > 0 {
    let prev_v = trace[d]
    let k = x - y
    let prev_k = if k == -d ||
      (k != d && prev_v[offset + k - 1] < prev_v[offset + k + 1]) {
      k + 1
    } else {
      k - 1
    }
    let prev_x = prev_v[offset + prev_k]
    let prev_y = prev_x - prev_k

    // Diagonal snake (Equal elements)
    while x > prev_x && y > prev_y {
      x -= 1
      y -= 1
      rev_ops.push(Equal(old_seq[a_off + x]))
    }

    // Single non-diagonal edit step
    if x == prev_x {
      y -= 1
      rev_ops.push(Insert(new_seq[b_off + y]))
    } else {
      x -= 1
      rev_ops.push(Delete(old_seq[a_off + x]))
    }
    d -= 1
  }

  // Remaining initial diagonal at d = 0
  while x > 0 && y > 0 {
    x -= 1
    y -= 1
    rev_ops.push(Equal(old_seq[a_off + x]))
  }

  rev_ops.rev()
}

///|
/// Compute a line-level diff between two arrays of lines using the chosen algorithm.
pub fn diff_lines(
  old_lines : Array[String],
  new_lines : Array[String],
  algorithm~ : DiffAlgorithm = Myers,
) -> Array[EditOp[String]] {
  match algorithm {
    Myers => myers_diff(old_lines, new_lines)
    Patience => patience_diff(old_lines, new_lines)
    Histogram => histogram_diff(old_lines, new_lines)
  }
}

///|
/// Compute a line-level diff directly between two raw strings.
pub fn diff_text(
  old_text : String,
  new_text : String,
  algorithm~ : DiffAlgorithm = Myers,
) -> Array[EditOp[String]] {
  let a = split_lines(old_text)
  let b = split_lines(new_text)
  diff_lines(a.lines, b.lines, algorithm~)
}
