///|
/// Maximum occurrence frequency considered for Histogram Diff anchor candidates.
/// High-frequency noise lines (e.g. `}`, blank lines) exceeding this cap are skipped.
const HISTOGRAM_MAX_CHAIN : Int32 = 64

///|
/// Git's Histogram Diff algorithm (JGit / Git `xdiff` refinement of Patience Diff).
///
/// Unlike Patience Diff, which only anchors on lines occurring *exactly once* in both
/// inputs, Histogram Diff selects the longest common matching block containing the
/// **lowest-frequency** line in `old_seq`. Even in files where every line appears
/// multiple times, Histogram Diff still discovers high-signal structural anchors before
/// falling back to exact Myers O(ND).
pub fn[T : Eq + Hash] histogram_diff(
  old_seq : Array[T],
  new_seq : Array[T],
) -> Array[EditOp[T]] {
  let result : Array[EditOp[T]] = []
  histogram_range(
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
fn[T : Eq + Hash] histogram_range(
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

  // Trim common suffix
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
    match find_histogram_anchor(old_seq, lo_a, hi_a, new_seq, lo_b, hi_b) {
      None => {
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
      }
      Some((anchor_a, anchor_b, anchor_len)) => {
        histogram_range(old_seq, lo_a, anchor_a, new_seq, lo_b, anchor_b, out)
        for k in 0..<anchor_len {
          out.push(Equal(old_seq[anchor_a + k]))
        }
        histogram_range(
          old_seq,
          anchor_a + anchor_len,
          hi_a,
          new_seq,
          anchor_b + anchor_len,
          hi_b,
          out,
        )
      }
    }
  }

  // Emit trimmed common suffix
  for i in hi_a..<a_hi {
    out.push(Equal(old_seq[i]))
  }
}

///|
/// Locate the highest-signal common matching block `(a_start, b_start, len)`
/// preferring lowest line frequency first, then longest contiguous match length.
fn[T : Eq + Hash] find_histogram_anchor(
  old_seq : Array[T],
  a_lo : Int32,
  a_hi : Int32,
  new_seq : Array[T],
  b_lo : Int32,
  b_hi : Int32,
) -> (Int32, Int32, Int32)? {
  // Build frequency table & occurrence index lists for old_seq[a_lo..a_hi)
  let positions : Map[T, Array[Int32]] = Map([], capacity=a_hi - a_lo)
  let counts : Map[T, Int32] = Map([], capacity=a_hi - a_lo)
  for i in a_lo..<a_hi {
    let item = old_seq[i]
    let cnt = match counts.get(item) {
      None => 1
      Some(c) => c + 1
    }
    counts.set(item, cnt)
    if cnt <= HISTOGRAM_MAX_CHAIN {
      match positions.get(item) {
        None => positions.set(item, [i])
        Some(arr) => arr.push(i)
      }
    }
  }

  let mut has_best = false
  let mut best_a = 0
  let mut best_b = 0
  let mut best_len = 0
  let mut best_cnt = HISTOGRAM_MAX_CHAIN + 1

  let mut b_idx = b_lo
  while b_idx < b_hi {
    let item = new_seq[b_idx]
    let cnt = match counts.get(item) {
      None => HISTOGRAM_MAX_CHAIN + 2
      Some(c) => c
    }
    if cnt > best_cnt || cnt > HISTOGRAM_MAX_CHAIN {
      b_idx += 1
      continue
    }

    let mut next_b = b_idx + 1
    match positions.get(item) {
      None => ()
      Some(occ_list) =>
        for occ in occ_list {
          // Extend match backwards
          let mut a_s = occ
          let mut b_s = b_idx
          while a_s > a_lo && b_s > b_lo && old_seq[a_s - 1] == new_seq[b_s - 1] {
            a_s -= 1
            b_s -= 1
          }
          // Extend match forwards
          let mut a_e = occ + 1
          let mut b_e = b_idx + 1
          while a_e < a_hi && b_e < b_hi && old_seq[a_e] == new_seq[b_e] {
            a_e += 1
            b_e += 1
          }

          if b_e > next_b {
            next_b = b_e
          }

          let len = a_e - a_s
          // Compute minimum occurrence frequency across the matched block
          let mut region_min_cnt = cnt
          for k in a_s..<a_e {
            match counts.get(old_seq[k]) {
              Some(c) if c < region_min_cnt => region_min_cnt = c
              _ => ()
            }
          }

          if !has_best ||
            region_min_cnt < best_cnt ||
            (region_min_cnt == best_cnt && len > best_len) {
            has_best = true
            best_a = a_s
            best_b = b_s
            best_len = len
            best_cnt = region_min_cnt
          }
        }
    }
    b_idx = next_b
  }

  if has_best {
    Some((best_a, best_b, best_len))
  } else {
    None
  }
}
