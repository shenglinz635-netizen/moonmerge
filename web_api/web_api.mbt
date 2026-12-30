///|
fn parse_algo(name : String) -> @diff.DiffAlgorithm {
  match name {
    "patience" => @diff.Patience
    "histogram" => @diff.Histogram
    _ => @diff.Myers
  }
}

///|
fn parse_style(name : String) -> @merge3.ConflictStyle {
  match name {
    "standard" => @merge3.Standard
    "diff3" => @merge3.Diff3
    _ => @merge3.ZDiff3
  }
}

///|
fn parse_policy(name : String) -> @merge3.ConflictPolicy {
  match name {
    "ours" => @merge3.FavorOurs
    "theirs" => @merge3.FavorTheirs
    "union" => @merge3.FavorUnion
    _ => @merge3.MarkConflict
  }
}

///|
fn parse_json_policy(name : String) -> @jsonmerge.JsonMergePolicy {
  match name {
    "theirs" => @jsonmerge.PreferTheirs
    "base" => @jsonmerge.PreferBase
    _ => @jsonmerge.PreferOurs
  }
}

///|
fn region_to_json(r : @merge3.MergeRegion) -> Json {
  let obj : Map[String, Json] = Map([], capacity=4)
  match r {
    @merge3.Clean(lines) => {
      obj.set("kind", Json::string("clean"))
      let arr : Array[Json] = []
      for l in lines {
        arr.push(Json::string(l))
      }
      obj.set("lines", Json::array(arr))
    }
    @merge3.Conflict(c) => {
      obj.set("kind", Json::string("conflict"))
      let b : Array[Json] = []
      for l in c.base {
        b.push(Json::string(l))
      }
      let o : Array[Json] = []
      for l in c.ours {
        o.push(Json::string(l))
      }
      let t : Array[Json] = []
      for l in c.theirs {
        t.push(Json::string(l))
      }
      obj.set("base", Json::array(b))
      obj.set("ours", Json::array(o))
      obj.set("theirs", Json::array(t))
    }
  }
  Json::object(obj)
}

///|
/// Compute line diff, inline word highlights, edit stats, and unified diff as JSON.
#export_name("api_diff")
pub fn api_diff(
  old_text : String,
  new_text : String,
  algo : String,
  context_lines : Int32,
) -> String {
  let algorithm = parse_algo(algo)
  let ops = @diff.diff_text(old_text, new_text, algorithm~)
  let stats = @diff.diff_stats(ops)
  let unified = @patch.unified_diff(old_text, new_text, options={
    old_path: "a/source.mbt",
    new_path: "b/source.mbt",
    context_lines,
    algorithm,
  })

  let op_items : Array[Json] = []
  let mut i = 0
  while i < ops.length() {
    match ops[i] {
      @diff.Equal(s) => {
        let m : Map[String, Json] = Map([], capacity=3)
        m.set("kind", Json::string("equal"))
        m.set("text", Json::string(s))
        op_items.push(Json::object(m))
        i += 1
      }
      @diff.Delete(s) =>
        // If paired immediately with Insert, attach inline word markup
        if i + 1 < ops.length() {
          match ops[i + 1] {
            @diff.Insert(s2) => {
              let markup = @diff.format_inline_markup(@diff.diff_inline(s, s2))
              let m1 : Map[String, Json] = Map([], capacity=3)
              m1.set("kind", Json::string("delete"))
              m1.set("text", Json::string(s))
              m1.set("inline", Json::string(markup))
              op_items.push(Json::object(m1))
              let m2 : Map[String, Json] = Map([], capacity=3)
              m2.set("kind", Json::string("insert"))
              m2.set("text", Json::string(s2))
              m2.set("inline", Json::string(markup))
              op_items.push(Json::object(m2))
              i += 2
            }
            _ => {
              let m : Map[String, Json] = Map([], capacity=2)
              m.set("kind", Json::string("delete"))
              m.set("text", Json::string(s))
              op_items.push(Json::object(m))
              i += 1
            }
          }
        } else {
          let m : Map[String, Json] = Map([], capacity=2)
          m.set("kind", Json::string("delete"))
          m.set("text", Json::string(s))
          op_items.push(Json::object(m))
          i += 1
        }
      @diff.Insert(s) => {
        let m : Map[String, Json] = Map([], capacity=2)
        m.set("kind", Json::string("insert"))
        m.set("text", Json::string(s))
        op_items.push(Json::object(m))
        i += 1
      }
    }
  }

  let st : Map[String, Json] = Map([], capacity=3)
  st.set("equal", Json::number(stats.equal.to_double()))
  st.set("deletions", Json::number(stats.deletions.to_double()))
  st.set("insertions", Json::number(stats.insertions.to_double()))

  let root : Map[String, Json] = Map([], capacity=4)
  root.set("algorithm", Json::string(algo))
  root.set("stats", Json::object(st))
  root.set("unified", Json::string(unified))
  root.set("ops", Json::array(op_items))
  Json::object(root).stringify()
}

///|
/// Apply a unified patch string (with fuzzy offset & reverse support) and return JSON report.
#export_name("api_patch_apply")
pub fn api_patch_apply(
  source_text : String,
  patch_text : String,
  max_offset : Int32,
  reverse : Bool,
) -> String {
  let root : Map[String, Json] = Map([], capacity=5)
  match
    @patch.apply_unified_diff(source_text, patch_text, options={
      max_offset,
      reverse,
    }) {
    Ok(rep) => {
      root.set("ok", Json::boolean(true))
      root.set("content", Json::string(rep.content))
      root.set("hunks_applied", Json::number(rep.hunks_applied.to_double()))
      let offs : Array[Json] = []
      for o in rep.hunk_offsets {
        offs.push(Json::number(o.to_double()))
      }
      root.set("hunk_offsets", Json::array(offs))
    }
    Err(e) => {
      root.set("ok", Json::boolean(false))
      let msg = match e {
        @patch.InvalidHeader(line~, message~) =>
          "Line " + line.to_string() + ": " + message
        @patch.InvalidHunkHeader(line~, raw~) =>
          "Line " + line.to_string() + ": invalid hunk header '" + raw + "'"
        @patch.InvalidHunkLine(line~, raw~) =>
          "Line " + line.to_string() + ": invalid hunk line '" + raw + "'"
        @patch.HunkLengthMismatch(
          hunk_index~,
          expected_old~,
          actual_old~,
          expected_new~,
          actual_new~,
        ) =>
          "Hunk #" +
          (hunk_index + 1).to_string() +
          " count mismatch: expected -" +
          expected_old.to_string() +
          "/+" +
          expected_new.to_string() +
          ", got -" +
          actual_old.to_string() +
          "/+" +
          actual_new.to_string()
        @patch.HunkApplyFailed(hunk_index~, expected_line~, message~) =>
          "Hunk #" +
          (hunk_index + 1).to_string() +
          " (line " +
          expected_line.to_string() +
          "): " +
          message
      }
      root.set("error", Json::string(msg))
    }
  }
  Json::object(root).stringify()
}

///|
/// Perform three-way merge (`diff3` / `zdiff3`) and return structured regions + rendered output as JSON.
#export_name("api_merge3")
pub fn api_merge3(
  base_text : String,
  ours_text : String,
  theirs_text : String,
  algo : String,
  style : String,
  policy : String,
  ours_label : String,
  base_label : String,
  theirs_label : String,
) -> String {
  let res = @merge3.merge3(base_text, ours_text, theirs_text, options={
    algorithm: parse_algo(algo),
    style: parse_style(style),
    policy: parse_policy(policy),
    ours_label,
    base_label,
    theirs_label,
    marker_size: 7,
  })
  let reg_json : Array[Json] = []
  for r in res.regions {
    reg_json.push(region_to_json(r))
  }
  let root : Map[String, Json] = Map([], capacity=4)
  root.set("content", Json::string(res.content))
  root.set("has_conflicts", Json::boolean(res.has_conflicts))
  root.set("conflict_count", Json::number(res.conflict_count.to_double()))
  root.set("regions", Json::array(reg_json))
  Json::object(root).stringify()
}

///|
/// Parse an existing conflicted text, resolve conflict `#conflict_index` with `choice`, and re-render.
#export_name("api_resolve_conflict")
pub fn api_resolve_conflict(
  merged_text : String,
  conflict_index : Int32,
  choice : String,
  style : String,
) -> String {
  let root : Map[String, Json] = Map([], capacity=4)
  match @merge3.parse_conflict_markers(merged_text) {
    Err(_) => {
      root.set("ok", Json::boolean(false))
      root.set("error", Json::string("Failed to parse conflict markers"))
    }
    Ok(regions) => {
      let res_choice : @merge3.ResolutionChoice = match choice {
        "ours" => @merge3.KeepOurs
        "theirs" => @merge3.KeepTheirs
        "base" => @merge3.KeepBase
        "both" => @merge3.KeepBothOursFirst
        _ => @merge3.KeepOurs
      }
      let updated = @merge3.resolve_conflict(
        regions, conflict_index, res_choice,
      )
      let mut remaining = 0
      let reg_json : Array[Json] = []
      for r in updated {
        reg_json.push(region_to_json(r))
        match r {
          @merge3.Conflict(_) => remaining += 1
          @merge3.Clean(_) => ()
        }
      }
      let rendered_lines = @merge3.render_regions_to_lines(updated, {
        ..@merge3.MergeOptions::default(),
        style: parse_style(style),
      })
      let doc = @diff.split_lines(merged_text)
      let out = @diff.join_lines({
        lines: rendered_lines,
        has_trailing_newline: doc.has_trailing_newline,
        line_ending: doc.line_ending,
      })
      root.set("ok", Json::boolean(true))
      root.set("content", Json::string(out))
      root.set("remaining_conflicts", Json::number(remaining.to_double()))
      root.set("regions", Json::array(reg_json))
    }
  }
  Json::object(root).stringify()
}

///|
/// Run structural three-way JSON merge + RFC 6902 patch diff between `base` and `merged`.
#export_name("api_json_merge3")
pub fn api_json_merge3(
  base_str : String,
  ours_str : String,
  theirs_str : String,
  policy : String,
) -> String {
  let root : Map[String, Json] = Map([], capacity=5)
  match
    @jsonmerge.merge3_json_str(
      base_str,
      ours_str,
      theirs_str,
      policy=parse_json_policy(policy),
    ) {
    Err(e) => {
      root.set("ok", Json::boolean(false))
      let msg = match e {
        @jsonmerge.InvalidJson(message~) => message
        _ => "JSON merge failed"
      }
      root.set("error", Json::string(msg))
    }
    Ok(res) => {
      let base_val = @json.parse(base_str) catch { _ => Json::null() }
      let rfc_ops = @jsonmerge.diff_json(base_val, res.merged)
      let rfc_json = @jsonmerge.patch_ops_to_json(rfc_ops)

      let c_arr : Array[Json] = []
      for c in res.conflicts {
        let cm : Map[String, Json] = Map([], capacity=4)
        cm.set("path", Json::string(c.path))
        cm.set(
          "base",
          match c.base {
            Some(v) => v
            None => Json::string("<absent>")
          },
        )
        cm.set(
          "ours",
          match c.ours {
            Some(v) => v
            None => Json::string("<deleted>")
          },
        )
        cm.set(
          "theirs",
          match c.theirs {
            Some(v) => v
            None => Json::string("<deleted>")
          },
        )
        c_arr.push(Json::object(cm))
      }

      root.set("ok", Json::boolean(true))
      root.set("merged", Json::string(res.merged.stringify(indent=2)))
      root.set("has_conflicts", Json::boolean(res.has_conflicts))
      root.set("conflicts", Json::array(c_arr))
      root.set("rfc6902_patch", Json::string(rfc_json.stringify(indent=2)))
    }
  }
  Json::object(root).stringify()
}
