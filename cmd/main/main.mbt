///|
fn format_offsets(xs : Array[Int32]) -> String {
  let buf = StringBuilder()
  buf.write_char('[')
  for i in 0..<xs.length() {
    if i > 0 {
      buf.write_string(", ")
    }
    let v = xs[i]
    if v > 0 {
      buf.write_char('+')
    }
    buf.write_string(v.to_string())
  }
  buf.write_char(']')
  buf.to_string()
}

///|
/// Runnable demonstration of `moonmerge`:
/// 1. Patience Diff & Inline Word Diff
/// 2. Unified Diff generation, Fuzzy Offset Patch Application, and Reverse Patch (`patch -R`)
/// 3. Multi-file `git diff` parsing & summary statistics
/// 4. Clean Three-Way Merge (`diff3`) with disjoint edits & false-conflict convergence
/// 5. Zealous `zdiff3` conflict minimization & programmatic conflict resolution
fn main {
  println("================================================================")
  println("  moonmerge — Pure MoonBit Diff, Patch & Three-Way Merge Engine")
  println("================================================================")

  // 1. Patience Diff + Inline Word Diff
  println("\n[1] Patience Diff & Inline Word Diff")
  let old_fn =
    #|fn greet(name : String) -> String {
    #|  "Hello, " + name
    #|}
    #|
    #|fn farewell(name : String) -> String {
    #|  "Bye, " + name
    #|}
    #|
  let new_fn =
    #|fn greet(name : String) -> String {
    #|  "Hello, " + name + "!"
    #|}
    #|
    #|fn shout(name : String) -> String {
    #|  "HEY, " + name
    #|}
    #|
    #|fn farewell(name : String) -> String {
    #|  "Bye, " + name
    #|}
    #|
  let patience_ops = @mm.diff_text(old_fn, new_fn, algorithm=@diff.Patience)
  let stats = @diff.diff_stats(patience_ops)
  println(
    "  Patience diff stats: equal=" +
    stats.equal.to_string() +
    ", deletions=" +
    stats.deletions.to_string() +
    ", insertions=" +
    stats.insertions.to_string(),
  )
  let inline_spans = @mm.diff_inline(
    "  \"Hello, \" + name", "  \"Hello, \" + name + \"!\"",
  )
  println("  Inline highlight: " + @mm.format_inline_markup(inline_spans))

  // 2. Unified Diff + Fuzzy Offset Apply + Reverse Patch
  println("\n[2] Unified Diff + Fuzzy Offset Apply + Reverse Patch")
  let udiff = @mm.unified_diff(
    old_fn,
    new_fn,
    old_path="a/greet.mbt",
    new_path="b/greet.mbt",
    context_lines=1,
    algorithm=@diff.Patience,
  )
  println(udiff)
  let shifted_source = "// File license header\n// Auto-generated banner\n" +
    old_fn
  match @mm.apply_unified_diff(shifted_source, udiff, max_offset=20) {
    Ok(rep) => {
      println(
        "  Fuzzy patch applied cleanly! hunks=" +
        rep.hunks_applied.to_string() +
        ", offsets=" +
        format_offsets(rep.hunk_offsets),
      )
      match
        @mm.apply_unified_diff(rep.content, udiff, max_offset=20, reverse=true) {
        Ok(rev) =>
          println(
            "  Reverse patch (patch -R) restored exact source: " +
            (rev.content == shifted_source).to_string(),
          )
        Err(_) => println("  Reverse patch failed")
      }
    }
    Err(_) => println("  Fuzzy patch failed")
  }

  // 3. Multi-file git diff parsing
  println("\n[3] Multi-File Patch Parsing")
  let multi_diff =
    #|diff --git a/README.md b/README.md
    #|--- a/README.md
    #|+++ b/README.md
    #|@@ -1,2 +1,3 @@
    #| # Project
    #|+Added quickstart guide
    #| License: Apache-2.0
    #|diff --git a/src/config.mbt b/src/config.mbt
    #|--- a/src/config.mbt
    #|+++ b/src/config.mbt
    #|@@ -1,2 +1,2 @@
    #|-let timeout = 30
    #|+let timeout = 60
    #| let retries = 3
    #|
  match @mm.parse_multi_patch(multi_diff) {
    Ok(files) => {
      println(
        "  Parsed " + files.length().to_string() + " files from git diff:",
      )
      for f in files {
        let s = @patch.summarize_patch(f)
        println(
          "   - " +
          s.new_path +
          " (" +
          s.hunks.to_string() +
          " hunk, +" +
          s.insertions.to_string() +
          "/-" +
          s.deletions.to_string() +
          ")",
        )
      }
    }
    Err(_) => println("  Failed to parse multi-file diff")
  }

  // 4. Clean Three-Way Merge (disjoint edits + false conflict convergence)
  println("\n[4] Three-Way Merge (diff3): Clean Merge & Convergence")
  let base_cfg =
    #|host = "127.0.0.1"
    #|port = 8080
    #|log_level = "info"
    #|workers = 4
    #|timeout = 30
    #|
  let ours_cfg =
    #|host = "0.0.0.0"
    #|port = 8080
    #|log_level = "debug"
    #|workers = 4
    #|timeout = 30
    #|
  let theirs_cfg =
    #|host = "127.0.0.1"
    #|port = 8080
    #|log_level = "debug"
    #|workers = 4
    #|timeout = 60
    #|
  let clean_merge = @mm.merge3(base_cfg, ours_cfg, theirs_cfg)
  println(
    "  has_conflicts=" +
    clean_merge.has_conflicts.to_string() +
    " (both sides set log_level=\"debug\" -> false conflict converged!)",
  )
  println(clean_merge.content)

  // 5. Zealous zdiff3 Conflict Minimization & Programmatic Resolution
  println("[5] Zealous zdiff3 Conflict Minimization & Resolution")
  let anc = "fn run() {\n  step_old()\n}\n"
  let branch_a = "fn run() {\n  init_logger()\n  run_fast_path()\n  flush()\n}\n"
  let branch_b = "fn run() {\n  init_logger()\n  run_safe_path()\n  flush()\n}\n"
  let zmerge = @mm.merge3(
    anc,
    branch_a,
    branch_b,
    style=@merge3.ZDiff3,
    ours_label="feat/fast-path",
    base_label="main",
    theirs_label="feat/safe-path",
  )
  println(
    "  zdiff3 lifted shared `init_logger()` and `flush()` outside markers (conflicts=" +
    zmerge.conflict_count.to_string() +
    "):",
  )
  println(zmerge.content)

  match @mm.parse_conflict_markers(zmerge.content) {
    Ok(regions) => {
      let resolved = @mm.resolve_all(
        regions,
        @merge3.Custom(["  run_hybrid_path()"]),
      )
      println("  Programmatically resolved output:")
      println(resolved)
    }
    Err(_) => println("  Failed to parse conflict markers")
  }

  // 6. Structural JSON Three-Way Merge & RFC 6902 Patch
  println("[6] Structural JSON Three-Way Merge & RFC 6902 JSON Patch")
  let j_base = "{\"db\":{\"host\":\"10.0.0.1\",\"pool\":16},\"features\":[\"http2\"]}"
  let j_ours = "{\"db\":{\"host\":\"10.0.0.1\",\"pool\":32,\"ssl\":true},\"features\":[\"http2\",\"grpc\"]}"
  let j_theirs = "{\"db\":{\"host\":\"10.0.0.2\",\"pool\":64},\"features\":[\"quic\",\"http2\"]}"
  match
    @mm.merge3_json_str(
      j_base,
      j_ours,
      j_theirs,
      policy=@jsonmerge.PreferTheirs,
    ) {
    Ok(jres) => {
      println(
        "  has_conflicts=" +
        jres.has_conflicts.to_string() +
        ", conflicts=" +
        jres.conflicts.length().to_string() +
        " (sibling keys host/ssl & array items quic/grpc merged cleanly!)",
      )
      for c in jres.conflicts {
        println("   - Conflict at RFC 6901 pointer: " + c.path)
      }
      println("  Merged JSON:\n" + jres.merged.stringify(indent=2))
    }
    Err(_) => println("  JSON merge failed")
  }
}
