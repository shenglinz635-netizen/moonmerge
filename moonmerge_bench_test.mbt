///|
fn make_synthetic_code(n : Int32, variant : Int32) -> Array[String] {
  let out : Array[String] = []
  for i in 0..<n {
    if variant == 1 && i % 40 == 5 {
      out.push(
        "  let fast_val_" +
        i.to_string() +
        " = compute_v2(" +
        i.to_string() +
        ")",
      )
    } else if variant == 2 && i % 40 == 25 {
      out.push(
        "  let safe_val_" +
        i.to_string() +
        " = validate_v2(" +
        i.to_string() +
        ")",
      )
    } else if i % 4 == 0 {
      out.push("fn handler_" + i.to_string() + "(x : Int) -> Int {")
    } else if i % 4 == 3 {
      out.push("}")
    } else {
      out.push("  let v_" + i.to_string() + " = x + " + i.to_string())
    }
  }
  out
}

///|
test "bench: myers_diff 400 lines" (b : @bench.T) {
  let a = make_synthetic_code(400, 0)
  let c = make_synthetic_code(400, 1)
  b.bench(fn() { b.keep(@diff.myers_diff(a, c)) })
}

///|
test "bench: patience_diff 400 lines" (b : @bench.T) {
  let a = make_synthetic_code(400, 0)
  let c = make_synthetic_code(400, 1)
  b.bench(fn() { b.keep(@diff.patience_diff(a, c)) })
}

///|
test "bench: histogram_diff 400 lines" (b : @bench.T) {
  let a = make_synthetic_code(400, 0)
  let c = make_synthetic_code(400, 1)
  b.bench(fn() { b.keep(@diff.histogram_diff(a, c)) })
}

///|
test "bench: merge3 zdiff3 400 lines (disjoint branches)" (b : @bench.T) {
  let base = @diff.join_lines({
    lines: make_synthetic_code(400, 0),
    has_trailing_newline: true,
    line_ending: @diff.Lf,
  })
  let ours = @diff.join_lines({
    lines: make_synthetic_code(400, 1),
    has_trailing_newline: true,
    line_ending: @diff.Lf,
  })
  let theirs = @diff.join_lines({
    lines: make_synthetic_code(400, 2),
    has_trailing_newline: true,
    line_ending: @diff.Lf,
  })
  b.bench(fn() { b.keep(@moonmerge.merge3(base, ours, theirs)) })
}
