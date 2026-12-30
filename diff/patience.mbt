///|
/// Bram Cohen's Patience Diff algorithm.
///
/// Finds lines that occur **uniquely** in both `old_seq` and `new_seq`, extracts
/// their Longest Common Subsequence via O(K log K) Patience Sorting (LIS), uses
/// those high-signal lines as structural anchors, and recursively diffs the gaps
/// (falling back to exact Myers O(ND) when no unique anchors remain).
///
/// This produces substantially cleaner, more readable diffs for structured source code
/// where braces (`}`), blank lines, or keywords repeat frequently.
pub fn[T : Eq + Hash] patience_diff(
  old_seq : Array[T],
  new_seq : Array[T],
) -> Array[EditOp[T]] {
  let result : Array[EditOp[T]] = []
  patience_range(
    old_seq,
    0,
    old_seq.length(),
    new_seq,
    0,
    new_seq.length(),
    result,
  )
  result
}

///|
fn[T : Eq + Hash] patience_range(
  old_seq : Array[T],
  a_lo : Int32,
  a_hi : Int32,
  new_seq : Array[T],
  b_lo : Int32,
  b_hi : Int32,
  out : Array[EditOp[T]],
) -> Unit {
  // Trim common prefix
  let mut lo_a = a_lo
  let mut lo_b = b_lo
  while lo_a < a_hi && lo_b < b_hi && old_seq[lo_a] == new_seq[lo_b] {
    out.push(Equal(old_seq[lo_a]))
    lo_a += 1
    lo_b += 1
  }

  // Trim common suffix (emit after middle)
  let mut hi_a = a_hi
  let mut hi_b = b_hi
  while hi_a > lo_a && hi_b > lo_b && old_seq[hi_a - 1] == new_seq[hi_b - 1] {
    hi_a -= 1
    hi_b -= 1
  }

  if lo_a == hi_a {
    for j in lo_b..<hi_b {
      out.push(Insert(new_seq[j]))
    }
  } else if lo_b == hi_b {
    for i in lo_a..<hi_a {
      out.push(Delete(old_seq[i]))
    }
  } else {
    let anchors = find_unique_lis_anchors(
      old_seq, lo_a, hi_a, new_seq, lo_b, hi_b,
    )
    if anchors.length() == 0 {
      // No unique common lines remain: fall back to exact Myers on this slice.
      let sub_a : Array[T] = []
      for i in lo_a..<hi_a {
        sub_a.push(old_seq[i])
      }
      let sub_b : Array[T] = []
      for j in lo_b..<hi_b {
        sub_b.push(new_seq[j])
      }
      let fallback = myers_diff(sub_a, sub_b)
      for op in fallback {
        out.push(op)
      }
    } else {
      let mut prev_a = lo_a
      let mut prev_b = lo_b
      for anchor in anchors {
        let (ai, bi) = anchor
        patience_range(old_seq, prev_a, ai, new_seq, prev_b, bi, out)
        out.push(Equal(old_seq[ai]))
        prev_a = ai + 1
        prev_b = bi + 1
      }
      patience_range(old_seq, prev_a, hi_a, new_seq, prev_b, hi_b, out)
    }
  }

  // Emit trimmed common suffix
  for i in hi_a..<a_hi {
    out.push(Equal(old_seq[i]))
  }
}

///|
/// Find pairs `(old_idx, new_idx)` of lines unique in both slices, ordered by
/// Longest Increasing Subsequence on `new_idx`.
fn[T : Eq + Hash] find_unique_lis_anchors(
  old_seq : Array[T],
  a_lo : Int32,
  a_hi : Int32,
  new_seq : Array[T],
  b_lo : Int32,
  b_hi : Int32,
) -> Array[(Int32, Int32)] {
  // Value encoding: >= 0 means unique index; -1 means duplicate (seen >= 2 times)
  let old_pos : Map[T, Int32] = Map([], capacity=a_hi - a_lo)
  for i in a_lo..<a_hi {
    let item = old_seq[i]
    match old_pos.get(item) {
      None => old_pos.set(item, i)
      Some(_) => old_pos.set(item, -1)
    }
  }

  let new_pos : Map[T, Int32] = Map([], capacity=b_hi - b_lo)
  for j in b_lo..<b_hi {
    let item = new_seq[j]
    match new_pos.get(item) {
      None => new_pos.set(item, j)
      Some(_) => new_pos.set(item, -1)
    }
  }

  // Collect unique matches in ascending order of old_idx
  let matches : Array[(Int32, Int32)] = []
  for i in a_lo..<a_hi {
    let item = old_seq[i]
    match old_pos.get(item) {
      Some(ai) if ai == i =>
        match new_pos.get(item) {
          Some(bi) if bi >= 0 => matches.push((ai, bi))
          _ => ()
        }
      _ => ()
    }
  }

  let m_len = matches.length()
  if m_len == 0 {
    return []
  }

  // Patience sorting LIS on matches[k].1 (new_idx)
  // tail_idx[len] stores index into `matches` of the smallest tail for an IS of length len+1
  let tail_idx : Array[Int32] = []
  let prev : Array[Int32] = Array::make(m_len, -1)

  for k in 0..<m_len {
    let target = matches[k].1
    // Binary search for first index in tail_idx with matches[tail_idx[pos]].1 >= target
    let mut lo = 0
    let mut hi = tail_idx.length()
    while lo < hi {
      let mid = lo + (hi - lo) / 2
      if matches[tail_idx[mid]].1 < target {
        lo = mid + 1
      } else {
        hi = mid
      }
    }
    if lo > 0 {
      prev[k] = tail_idx[lo - 1]
    }
    if lo == tail_idx.length() {
      tail_idx.push(k)
    } else {
      tail_idx[lo] = k
    }
  }

  // Reconstruct LIS backwards
  let lis_rev : Array[(Int32, Int32)] = []
  let mut cur = tail_idx[tail_idx.length() - 1]
  while cur >= 0 {
    lis_rev.push(matches[cur])
    cur = prev[cur]
  }
  lis_rev.rev()
}
