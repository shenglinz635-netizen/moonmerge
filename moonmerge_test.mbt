///|
/// Deterministic LCG pseudo-random generator for reproducible property testing
/// across all targets (wasm, wasm-gc, js, native).
struct Rng {
  mut state : Int32
}

///|
fn Rng::new(seed : Int32) -> Rng {
  { state: seed, }
}

///|
fn Rng::next_int(self : Rng, bound : Int32) -> Int32 {
  self.state = (self.state * 1103515245 + 12345) & 0x7fffffff
  self.state % bound
}

///|
fn gen_lines(
  rng : Rng,
  alphabet : Array[String],
  max_len : Int32,
) -> Array[String] {
  let n = rng.next_int(max_len + 1)
  let out : Array[String] = []
  for _ in 0..<n {
    out.push(alphabet[rng.next_int(alphabet.length())])
  }
  out
}

///|
fn gen_doc(rng : Rng, alphabet : Array[String], max_len : Int32) -> String {
  let lines = gen_lines(rng, alphabet, max_len)
  if lines.length() == 0 {
    return ""
  }
  let has_nl = rng.next_int(3) != 0
  let ending : @diff.LineEnding = if rng.next_int(4) == 0 {
    @diff.CrLf
  } else {
    @diff.Lf
  }
  @diff.join_lines({ lines, has_trailing_newline: has_nl, line_ending: ending, })
}

///|
/// Mutate a base line array slightly to simulate realistic branching edits.
fn mutate_lines(
  rng : Rng,
  base : Array[String],
  alphabet : Array[String],
  edits : Int32,
) -> Array[String] {
  let cur = base.copy()
  for _ in 0..<edits {
    let op = rng.next_int(3)
    if op == 0 && cur.length() > 0 {
      // Replace a line
      let idx = rng.next_int(cur.length())
      cur[idx] = alphabet[rng.next_int(alphabet.length())]
    } else if op == 1 {
      // Insert a line
      let idx = rng.next_int(cur.length() + 1)
      let val = alphabet[rng.next_int(alphabet.length())]
      let next : Array[String] = []
      for i in 0..<idx {
        next.push(cur[i])
      }
      next.push(val)
      for i in idx..<cur.length() {
        next.push(cur[i])
      }
      cur.clear()
      for x in next {
        cur.push(x)
      }
    } else if cur.length() > 0 {
      // Delete a line
      let idx = rng.next_int(cur.length())
      let next : Array[String] = []
      for i in 0..<cur.length() {
        if i != idx {
          next.push(cur[i])
        }
      }
      cur.clear()
      for x in next {
        cur.push(x)
      }
    }
  }
  cur
}

///|
test "property: Myers, Patience, and Histogram all reconstruct old and new across 80 random pairs" {
  let rng = Rng::new(20261230)
  let alphabet = ["a", "b", "c", "d", "}", "", "fn f()", "中文"]
  for _ in 0..<80 {
    let a = gen_lines(rng, alphabet, 18)
    let b = gen_lines(rng, alphabet, 18)
    let ops_m = @diff.myers_diff(a, b)
    let ops_p = @diff.patience_diff(a, b)
    let ops_h = @diff.histogram_diff(a, b)
    assert_eq(@diff.reconstruct_old(ops_m), a)
    assert_eq(@diff.reconstruct_new(ops_m), b)
    assert_eq(@diff.reconstruct_old(ops_p), a)
    assert_eq(@diff.reconstruct_new(ops_p), b)
    assert_eq(@diff.reconstruct_old(ops_h), a)
    assert_eq(@diff.reconstruct_new(ops_h), b)
    // Myers must never have larger edit distance than Patience or Histogram
    let sm = @diff.diff_stats(ops_m)
    let sp = @diff.diff_stats(ops_p)
    let sh = @diff.diff_stats(ops_h)
    let dm = sm.deletions + sm.insertions
    assert_true(dm <= sp.deletions + sp.insertions)
    assert_true(dm <= sh.deletions + sh.insertions)
  }
}

///|
test "property: unified_diff forward & reverse round-trip across 60 random documents" {
  let rng = Rng::new(424242)
  let alphabet = [
    "alpha", "beta", "gamma", "", "  indented", "let x = 1", "中文测试", "}",
  ]
  for trial in 0..<60 {
    let a = gen_doc(rng, alphabet, 20)
    // Keep same line ending style for standard single-file patch round-trip
    let a_doc = @diff.split_lines(a)
    let b_lines = mutate_lines(rng, a_doc.lines, alphabet, 1 + rng.next_int(5))
    let b_has_nl = if b_lines.length() == 0 {
      false
    } else if rng.next_int(5) == 0 {
      !a_doc.has_trailing_newline
    } else {
      a_doc.has_trailing_newline
    }
    let b = @diff.join_lines({
      lines: b_lines,
      has_trailing_newline: b_has_nl,
      line_ending: a_doc.line_ending,
    })
    let algo : @diff.DiffAlgorithm = if trial % 2 == 0 {
      @diff.Myers
    } else {
      @diff.Patience
    }
    let ctx = rng.next_int(4)
    let udiff = @moonmerge.unified_diff(a, b, context_lines=ctx, algorithm=algo)
    let fwd = @moonmerge.apply_unified_diff(a, udiff, max_offset=0)
    guard fwd is Ok(rep_f) else {
      fail("forward round-trip failed on trial " + trial.to_string())
    }
    assert_eq(rep_f.content, b)

    let rev = @moonmerge.apply_unified_diff(
      b,
      udiff,
      max_offset=0,
      reverse=true,
    )
    guard rev is Ok(rep_r) else {
      fail("reverse round-trip failed on trial " + trial.to_string())
    }
    if b.length() > 0 && a_doc.lines.length() > 1 {
      // Non-empty target preserves line_ending metadata losslessly
      if @diff.split_lines(b).line_ending == a_doc.line_ending {
        assert_eq(rep_r.content, a)
      } else {
        assert_eq(@diff.split_lines(rep_r.content).lines, a_doc.lines)
      }
    } else {
      assert_eq(@diff.split_lines(rep_r.content).lines, a_doc.lines)
    }
  }
}

///|
test "property: diff3 algebraic laws (identity, convergence, symmetry, zdiff3 soundness)" {
  let rng = Rng::new(987654)
  let alphabet = ["L0", "L1", "L2", "L3", "L4", "L5", "L6", "L7", "L8", "L9"]
  for _ in 0..<50 {
    let base_l = gen_lines(rng, alphabet, 14)
    let ours_l = mutate_lines(rng, base_l, alphabet, 1 + rng.next_int(3))
    let theirs_l = mutate_lines(rng, base_l, alphabet, 1 + rng.next_int(3))

    let base = @diff.join_lines({
      lines: base_l,
      has_trailing_newline: true,
      line_ending: @diff.Lf,
    })
    let ours = @diff.join_lines({
      lines: ours_l,
      has_trailing_newline: true,
      line_ending: @diff.Lf,
    })
    let theirs = @diff.join_lines({
      lines: theirs_l,
      has_trailing_newline: true,
      line_ending: @diff.Lf,
    })

    // 1. Identity laws
    let id1 = @moonmerge.merge3(base, base, theirs)
    assert_eq(id1.has_conflicts, false)
    assert_eq(id1.content, theirs)

    let id2 = @moonmerge.merge3(base, ours, base)
    assert_eq(id2.has_conflicts, false)
    assert_eq(id2.content, ours)

    // 2. False-conflict convergence law
    let conv = @moonmerge.merge3(base, ours, ours)
    assert_eq(conv.has_conflicts, false)
    assert_eq(conv.content, ours)

    // 3. Symmetry on conflict detection & clean results
    let ab = @moonmerge.merge3(base, ours, theirs)
    let ba = @moonmerge.merge3(base, theirs, ours)
    assert_eq(ab.has_conflicts, ba.has_conflicts)
    if !ab.has_conflicts {
      assert_eq(ab.content, ba.content)
    }

    // 4. ZDiff3 soundness: resolving ZDiff3 as KeepOurs/KeepTheirs MUST equal Diff3 KeepOurs/KeepTheirs
    let std_m = @moonmerge.merge3(base, ours, theirs, style=@merge3.Diff3)
    assert_eq(
      @moonmerge.resolve_all(ab.regions, @merge3.KeepOurs),
      @moonmerge.resolve_all(std_m.regions, @merge3.KeepOurs),
    )
    assert_eq(
      @moonmerge.resolve_all(ab.regions, @merge3.KeepTheirs),
      @moonmerge.resolve_all(std_m.regions, @merge3.KeepTheirs),
    )

    // 5. Conflict marker round-trip when conflicts exist
    if ab.has_conflicts {
      let parsed = @moonmerge.parse_conflict_markers(ab.content)
      guard parsed is Ok(p_regions) else {
        fail("parse_conflict_markers failed on merge3 output")
      }
      assert_eq(p_regions, ab.regions)
    }
  }
}

///|
test "git merge-file --zdiff3 oracle verification on adjacent convergence" {
  let base = "host = \"127.0.0.1\"\nport = 8080\nlog_level = \"info\"\ntimeout = 30\n"
  let ours = "host = \"0.0.0.0\"\nport = 8080\nlog_level = \"debug\"\ntimeout = 30\n"
  let theirs = "host = \"127.0.0.1\"\nport = 8080\nlog_level = \"debug\"\ntimeout = 60\n"
  let res = @moonmerge.merge3(base, ours, theirs, style=@merge3.ZDiff3)
  let git_expected =
    #|host = "0.0.0.0"
    #|port = 8080
    #|log_level = "debug"
    #|<<<<<<< ours
    #|timeout = 30
    #|||||||| base
    #|log_level = "info"
    #|timeout = 30
    #|=======
    #|timeout = 60
    #|>>>>>>> theirs
    #|
  assert_eq(res.has_conflicts, true)
  assert_eq(res.conflict_count, 1)
  assert_eq(res.content, git_expected)
}

///|
test "multi-file git diff parse, summarize, and format round-trip" {
  let git_diff =
    #|diff --git a/a.txt b/a.txt
    #|index 1111111..2222222 100644
    #|--- a/a.txt
    #|+++ b/a.txt
    #|@@ -1,2 +1,3 @@
    #| one
    #|+two
    #| three
    #|diff --git a/b.txt b/b.txt
    #|index 3333333..4444444 100644
    #|--- a/b.txt
    #|+++ b/b.txt
    #|@@ -1,2 +1,1 @@
    #| keep
    #|-drop
    #|
  let parsed = @moonmerge.parse_multi_patch(git_diff)
  guard parsed is Ok(files) else { fail("expected multi-patch parse ok") }
  assert_eq(files.length(), 2)
  let s0 = @patch.summarize_patch(files[0])
  let s1 = @patch.summarize_patch(files[1])
  assert_eq(s0.new_path, "b/a.txt")
  assert_eq(s0.insertions, 1)
  assert_eq(s0.deletions, 0)
  assert_eq(s1.new_path, "b/b.txt")
  assert_eq(s1.insertions, 0)
  assert_eq(s1.deletions, 1)

  // Format back and re-parse cleanly
  let formatted = @patch.format_multi_patch(files)
  let reparsed = @moonmerge.parse_multi_patch(formatted)
  guard reparsed is Ok(files2) else { fail("expected re-parse ok") }
  assert_eq(files2, files)
}

///|
test "end-to-end facade workflow: diff -> patch -> fuzzy apply -> merge3 -> resolve" {
  let v0 = "title: v0\nid: 100\nauthor: alice\nmeta: ok\nstatus: draft\n"
  let v1 = "title: v1\nid: 100\nauthor: alice\nmeta: ok\nstatus: review\n"
  let p = @moonmerge.unified_diff(v0, v1, context_lines=1)
  let applied = @moonmerge.apply_unified_diff(v0, p)
  guard applied is Ok(rep) else { fail("apply failed") }
  assert_eq(rep.content, v1)

  let v2 = "title: v0\nid: 100\nauthor: bob\nmeta: ok\nstatus: published\n"
  let merged = @moonmerge.merge3(v0, v1, v2)
  assert_eq(merged.has_conflicts, true)
  assert_eq(merged.conflict_count, 1)
  let resolved = @moonmerge.resolve_all(merged.regions, @merge3.KeepTheirs)
  assert_eq(
    resolved, "title: v1\nid: 100\nauthor: bob\nmeta: ok\nstatus: published\n",
  )
}

///|
fn gen_json_val(rng : Rng, depth : Int32) -> Json {
  let kind = if depth <= 0 { rng.next_int(4) } else { rng.next_int(6) }
  if kind == 0 {
    Json::null()
  } else if kind == 1 {
    Json::boolean(rng.next_int(2) == 0)
  } else if kind == 2 {
    Json::number(rng.next_int(50).to_double())
  } else if kind == 3 {
    let words = ["alpha", "beta", "a/b", "m~n", "中文"]
    Json::string(words[rng.next_int(words.length())])
  } else if kind == 4 {
    let n = rng.next_int(4)
    let arr : Array[Json] = []
    for _ in 0..<n {
      arr.push(gen_json_val(rng, depth - 1))
    }
    Json::array(arr)
  } else {
    let keys = ["k1", "k2", "k/3", "k~4", "nested"]
    let m : Map[String, Json] = Map([], capacity=4)
    let n = rng.next_int(4)
    for _ in 0..<n {
      let k = keys[rng.next_int(keys.length())]
      m.set(k, gen_json_val(rng, depth - 1))
    }
    Json::object(m)
  }
}

///|
test "property: RFC 6902 diff_json/apply_json_patch round-trip and merge3_json laws (40 trials)" {
  let rng = Rng::new(777888)
  for _ in 0..<40 {
    let base = gen_json_val(rng, 2)
    let ours = gen_json_val(rng, 2)
    let theirs = gen_json_val(rng, 2)

    // RFC 6902 round-trip + JSON wire serialization round-trip
    let ops = @moonmerge.diff_json(base, ours)
    let wire = @jsonmerge.patch_ops_to_json(ops)
    guard @jsonmerge.parse_json_patch(wire) is Ok(ops2) else {
      fail("RFC 6902 wire parse failed")
    }
    assert_eq(@moonmerge.apply_json_patch(base, ops2), Ok(ours))

    // merge3_json identity & convergence laws
    let id1 = @moonmerge.merge3_json(base, base, theirs)
    assert_eq(id1.has_conflicts, false)
    assert_eq(id1.merged, theirs)

    let id2 = @moonmerge.merge3_json(base, ours, base)
    assert_eq(id2.has_conflicts, false)
    assert_eq(id2.merged, ours)

    let conv = @moonmerge.merge3_json(base, ours, ours)
    assert_eq(conv.has_conflicts, false)
    assert_eq(conv.merged, ours)
  }
}
