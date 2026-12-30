# `moonmerge` Architecture & Design

## 1. Engineering Boundaries & Non-Goals

`moonmerge` is intentionally scoped as a **pure, deterministic, zero-dependency text & structural JSON diff, patch, and three-way merge engine** in MoonBit:

* **In scope**:
  * Lossless line splitting (`LF` / `CRLF` and EOF trailing-newline preservation).
  * All three major Git line-diff algorithms: **Myers $O(ND)$**, **Patience Diff** ($O(K \log K)$ LIS on unique lines), and **Histogram Diff** (lowest-frequency common block anchors).
  * Word/token-level inline diff refinement (`diff/inline.mbt`).
  * Single-file and multi-file GNU/Git Unified Diff formatting, strict line-numbered parsing, fuzzy offset application, and reverse patching (`patch/`).
  * Formal Khanna–Kunal–Pierce three-way merge (`diff3`), zealous `zdiff3` conflict minimization, collision-safe conflict marker rendering, marker parsing, and programmatic resolution (`merge3/`).
  * RFC 6901 JSON Pointer, full 6-op RFC 6902 JSON Patch codec/applier, and three-way structural JSON merge (`jsonmerge/`).
  * Zero-glue JS foreign library export (`web_api/`) powering a live interactive browser studio (`web/index.html`).
* **Explicitly out of scope (non-goals)**:
  * Filesystem I/O, Git object database (`.git`) manipulation, or binary delta formats (keeping the core 100% pure so it compiles identically to `wasm-gc`, `wasm`, `js`, and `native`).
  * Language-specific AST/tree-sitter semantic merging (belongs in an upper layer built on top of `moonmerge`).

---

## 2. Package Dependency Graph

```text
   cmd/main (CLI demo)        web_api (ESM JS export -> web/index.html)
          │                                │
      moonmerge (root facade) ─────────────┤
     ╱     │       │        ╲              │
    ▼      ▼       ▼         ▼             ▼
  patch  merge3  jsonmerge  diff ◄─────────┘
    ╲      │       │         ▲
     └──►──┴───►───┴────►────┘
```

All four core subpackages (`diff`, `patch`, `merge3`, `jsonmerge`) maintain a clean, acyclic dependency graph with zero external third-party packages.

---

## 3. Algorithm Notes & Subtle Invariants

### 3.1 Lossless Line Codec (`diff/lines.mbt`)
Naive `split("\n")` loses two critical facts required by Git/POSIX tools:
1. Whether the document uses `LF` (`\n`) or `CRLF` (`\r\n`).
2. Whether the final line ends with a trailing newline (`\ No newline at end of file`).

`TextLines` records `{ lines, has_trailing_newline, line_ending }` so `join_lines(split_lines(s)) == s` holds identically for all UTF-8 strings (empty strings, single lines, blank lines, CRLF, and Unicode/CJK).

### 3.2 Myers, Patience, and Histogram Diff (`diff/`)
* **Myers (`diff/myers.mbt`)**: Strips common prefix/suffix in $O(N)$ before running the forward $D$-path search with trace snapshots and deterministic backtracking. Guarantees globally minimal edit distance $D = |\text{Delete}| + |\text{Insert}|$.
* **Patience (`diff/patience.mbt`)**: Extracts lines unique in both slices, computes their LIS in $O(K \log K)$, anchors on them, and recursively diffs gaps.
* **Histogram (`diff/histogram.mbt`)**: Generalizes Patience Diff (matching Git's modern default algorithm) by scoring common contiguous blocks by their **lowest line occurrence count** (capped at `HISTOGRAM_MAX_CHAIN = 64`), preferring rarer blocks first and longer blocks on ties. Even in files where every line appears multiple times (leaving Patience with 0 anchors), Histogram still recovers clean structural anchors.

### 3.3 Unified Diff EOF Anchor Invariant (`patch/format.mbt`, `patch/apply.mbt`)
With `-U0` (zero context lines), deleting lines at EOF where either side lacks a trailing newline can leave a hunk with zero lines on one side, making `\ No newline at end of file` ambiguous on forward or reverse (`patch -R`) apply.

`create_patch` enforces an explicit **EOF anchor invariant**: whenever `old_doc.has_trailing_newline != new_doc.has_trailing_newline` or either side lacks a trailing newline on an EOF-touching hunk, the final hunk extends to cover the last line of both `old` and `new`, splitting an unchanged final line into `Remove(s) + Add(s)` if the trailing newline flipped. Verified across 60 randomized forward+reverse trials.

### 3.4 Khanna–Kunal–Pierce `diff3`, `zdiff3`, & Collision-Safe Markers (`merge3/`)
1. Computes `diff(base, ours)` and `diff(base, theirs)` and maps ancestor indices to matched side indices (`match_a`, `match_b`).
2. Aligns triple-matched runs as `Clean` and classifies unstable regions via the 4 formal `diff3` cases (including false-conflict convergence when `ours == theirs`).
3. Under `ZDiff3`, shared leading/trailing lines inside a conflict are lifted outside the markers (matching `git merge-file -p --zdiff3` byte-for-byte) while satisfying the soundness law:
   $$\text{resolve\_all}(\text{zdiff3}(b, o, t), \text{KeepSide}) = \text{resolve\_all}(\text{diff3}(b, o, t), \text{KeepSide})$$
4. `safe_marker_size` automatically widens conflict markers by `+2` if any content line starts with `<<<<<<<`, `|||||||`, `=======`, or `>>>>>>>`.

### 3.5 RFC 6901/6902 & Structural JSON 3-Way Merge (`jsonmerge/`)
* **RFC 6901 Pointer**: Strictly enforces leading `/`, rejects leading zeros on array indices (except `"0"`), and handles `~0` (`~`) / `~1` (`/`) escaping.
* **RFC 6902 Patch**: `diff_json` sorts object keys for deterministic output and uses `@diff.myers_diff` on JSON arrays (coalescing adjacent delete+insert into nested structural diffs). `apply_json_patch` executes all 6 operations (`add`, `remove`, `replace`, `move`, `copy`, `test`) immutably.
* **Semantic 3-Way JSON Merge (`merge3_json`)**: Recursively merges JSON objects key-by-key and JSON arrays via Myers base alignment (with single-element object recursion inside arrays), eliminating false textual comma/brace conflicts while pinpointing true conflicts by exact RFC 6901 path.
