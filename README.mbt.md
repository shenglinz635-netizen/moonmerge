# moonmerge

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![MoonBit](https://img.shields.io/badge/MoonBit-v1.0-purple.svg)](https://www.moonbitlang.com)

> **纯 MoonBit、零依赖的统一文本 + 结构化 JSON 差异对比、补丁应用与三方合并引擎。**
>
> A zero-dependency, pure MoonBit engine unifying **Myers / Patience / Histogram Diff**, **Inline Word Diff**, **GNU/Git Unified Patch (single & multi-file, fuzzy offset & reverse `patch -R`)**, **Three-Way Text Merge (`diff3` / `zdiff3`)**, **RFC 6901/6902 JSON Patch & Three-Way Structural JSON Merge (`merge3_json`)**, plus a **compiled MoonBit-to-JS interactive Web Studio**.

---

## 为什么做这个项目？ / Why `moonmerge`?

在 AI 编程 Agent、代码审查工具、配置管理与协作编辑器中，**确定性、零外部依赖、可无缝编译到 Wasm / JS / Native 的文本与结构化数据 Diff / Patch / 三方合并引擎**是最核心的基础设施之一。

在调研 MoonBit 生态后，我们发现社区缺少一套完整覆盖 **Git 三大 Diff 算法（Myers + Patience + Histogram）+ Unified Patch（含模糊行号偏移与反向补丁）+ 形式化 Khanna–Kunal–Pierce `diff3` / Git `zdiff3` 冲突最小化 + 语义级 JSON 三方合并（`merge3_json`）** 的高质量基础库。`moonmerge` 致力于把这一清晰边界内的工程、算法与测试做到生产级可靠。

---

## 核心模块 / Architecture & Modules

| 模块 / Package | 核心能力 / Capabilities |
| :--- | :--- |
| **`diff`** | 无损行编解码（保留 `LF`/`CRLF` 与末尾换行符）、**Myers $O(ND)$**、**Bram Cohen Patience Diff**（唯一行锚点 + $O(K \log K)$ LIS）、**Git Histogram Diff**（最低频公共块锚点，重复代码下依然保持高可读性）、**词级行内 Diff** |
| **`patch`** | 标准 GNU/Git **Unified Diff** 格式化（自定义 `-U` 与 `\ No newline at end of file`）、带精确行号诊断的解析器、**多文件 `git diff` 流解析与统计**、**模糊行号偏移匹配（Fuzzy Offset）**与**反向补丁（`patch -R`）** |
| **`merge3`** | 形式化 **Khanna–Kunal–Pierce `diff3`**、假冲突自动收敛、现代 Git **`zdiff3` 冲突最小化**（与真实 `git merge-file -p --zdiff3` 逐字符一致）、碰撞安全自适应标记加宽、自动合并策略（`MarkConflict` / `FavorOurs` / `FavorTheirs` / `FavorUnion`）、冲突标记解析与逐块编程式消解 |
| **`jsonmerge`** | **RFC 6901 JSON Pointer**（完整 `~0`/`~1` 转义）、**RFC 6902 JSON Patch**（全 6 种操作 `add`/`remove`/`replace`/`move`/`copy`/`test` 编解码与原子应用）、**三方结构化 JSON 合并（`merge3_json`）**（相邻对象键并发修改零冲突、嵌套对象与数组递归合并、精确 RFC 6901 冲突路径定位） |
| **`web_api` & `web/`** | 通过 MoonBit `#export_name` 编译为原生 ES Module 的浏览器交互式演练场（`web/index.html`），支持在线体验 4 大实验室与一键交互式冲突消解 |
| **`cmd/main`** | 开箱即用的 6 大真实场景命令行演示程序 |

---

## 快速开始 / Quick Start

### 1. 运行命令行演示与全量测试

```bash
# 运行 6 大核心场景演示（Diff / Unified Patch / 多文件解析 / diff3 / zdiff3 / JSON 三方合并）
moon run cmd/main

# 运行全部 39 项单元测试、230 轮随机属性测试、Git Oracle 测试与文档测试
moon test

# 零警告严格检查与格式验证
moon check --deny-warn
moon fmt

# 运行跨后端验证（wasm-gc / wasm / js / native）
moon test --target all

# 运行官方 Wasm-GC 性能基准测试
moon bench --target wasm-gc --release
```

### 2. 启动纯 MoonBit 驱动的浏览器交互演练场（moonmerge Studio）

```bash
# 1. 将 MoonBit web_api 包编译为 release ES Module 并同步至 web/
moon build web_api --target js --release
cp _build/js/release/build/web_api/web_api.js web/moonmerge.mjs

# 2. 启动任意本地静态服务器并打开浏览器
python -m http.server -d web 8080
# 访问 http://localhost:8080
```

演练场内置 **4 大交互实验室**（全部直接调用编译后的 MoonBit 代码）：
1. **三方合并 Studio (`diff3` / `zdiff3`)**：三栏实时对比 + 逐块一键消解（Accept Ours / Theirs / Base / Both）
2. **结构化 JSON 三方合并 & RFC 6902**：展示相邻键无冲突合并 + 精确 RFC 6901 冲突表 + 自动生成 RFC 6902 Patch
3. **Diff 实验室**：实时切换 Myers / Patience / Histogram，查看彩色行级 + 词级行内高亮
4. **Unified Patch 实验室**：一键顶部插行制造偏移，实时验证模糊匹配（Fuzzy Offset）与反向补丁（`patch -R`）

---

## 实测性能基准 / Benchmarks (`wasm-gc --release`)

在 `moonc v1.0.0-rc3` (`moon bench --target wasm-gc --release`) 下对 400 行合成源码实测结果：

| Benchmark（400 行源码） | 平均耗时 (`mean ± σ`) | 吞吐估算 |
| :--- | :---: | :---: |
| `myers_diff` | **17.20 µs** ± 0.49 µs | ~58,000 ops/s |
| `patience_diff` | **64.95 µs** ± 0.34 µs | ~15,400 ops/s |
| `histogram_diff` | **232.85 µs** ± 2.57 µs | ~4,300 ops/s |
| `merge3 (zdiff3)` 完整文本三方合并 | **291.45 µs** ± 3.27 µs | ~3,400 merges/s |

---

## 可执行示例 / Runnable Doc-Tests

以下 4 段示例均由 `moon test` 直接编译执行验证：

### 1. Histogram / Patience Diff 与词级行内 Diff

```mbt check
///|
test "doc: histogram diff and inline word diff" {
  let old_code = "fn a() {\n  1\n}\n"
  let new_code = "fn a() {\n  2\n}\n"
  let ops = @moonmerge.diff_text(old_code, new_code, algorithm=@diff.Histogram)
  let stats = @diff.diff_stats(ops)
  assert_eq(stats.equal, 2)
  assert_eq(stats.deletions, 1)
  assert_eq(stats.insertions, 1)

  let spans = @moonmerge.diff_inline("let x = 10", "let total = 20")
  assert_eq(
    @moonmerge.format_inline_markup(spans),
    "let [-x-]{+total+} = [-10-]{+20+}",
  )
}
```

### 2. Unified Diff 生成、模糊偏移应用与反向补丁（`patch -R`）

```mbt check
///|
test "doc: unified diff fuzzy apply and reverse patch" {
  let v1 = "a\nb\nc\nd\ne\n"
  let v2 = "a\nb\nC_MOD\nd\ne\n"
  let patch_str = @moonmerge.unified_diff(v1, v2, context_lines=1)

  // 目标文件顶部新增了 2 行导致行号偏移，模糊匹配依然可以精准应用
  let shifted = "// banner1\n// banner2\n" + v1
  let res = @moonmerge.apply_unified_diff(shifted, patch_str, max_offset=10)
  guard res is Ok(rep) else { fail("fuzzy apply should succeed") }
  assert_eq(rep.hunk_offsets, [2])
  assert_eq(rep.content, "// banner1\n// banner2\n" + v2)

  // 反向补丁无损还原
  let rev = @moonmerge.apply_unified_diff(
    rep.content,
    patch_str,
    max_offset=10,
    reverse=true,
  )
  guard rev is Ok(rev_rep) else { fail("reverse apply should succeed") }
  assert_eq(rev_rep.content, shifted)
}
```

### 3. 三方合并（`diff3` / `zdiff3`）与编程式冲突消解

```mbt check
///|
test "doc: three-way merge zdiff3 and conflict resolution" {
  let base = "fn run() {\n  old()\n}\n"
  let ours = "fn run() {\n  setup()\n  fast()\n  teardown()\n}\n"
  let theirs = "fn run() {\n  setup()\n  safe()\n  teardown()\n}\n"

  let merged = @moonmerge.merge3(base, ours, theirs, style=@merge3.ZDiff3)
  assert_eq(merged.has_conflicts, true)
  assert_eq(merged.conflict_count, 1)

  // zdiff3 自动将双方共同新增的 setup() 和 teardown() 提到冲突标记之外
  let parsed = @moonmerge.parse_conflict_markers(merged.content)
  guard parsed is Ok(regions) else { fail("conflict markers should parse") }
  let final_code = @moonmerge.resolve_all(
    regions,
    @merge3.Custom(["  hybrid()"]),
  )
  assert_eq(final_code, "fn run() {\n  setup()\n  hybrid()\n  teardown()\n}\n")
}
```

### 4. 结构化 JSON 三方合并（`merge3_json`）与精确冲突路径定位

```mbt check
///|
test "doc: structural JSON three-way merge avoids adjacent-key conflicts" {
  let base = "{\"host\":\"127.0.0.1\",\"port\":8080}"
  let ours = "{\"host\":\"127.0.0.1\",\"port\":8080,\"tls\":true}"
  let theirs = "{\"host\":\"127.0.0.1\",\"port\":8080,\"timeout\":30}"
  let res = @moonmerge.merge3_json_str(base, ours, theirs)
  guard res is Ok(m) else { fail("expected clean json merge") }
  assert_eq(m.has_conflicts, false)
  assert_eq(m.conflicts.length(), 0)
}
```

---

## 验证与测试保证 / Verification & Invariants

`moonmerge` 除常规单元测试外，还内置了 **230 轮确定性随机属性测试（Property-Based Testing）**与 **Git Oracle 对照验证**：

1. **三大 Diff 算法互验与最优性**：80 组随机序列验证 Myers、Patience、Histogram 全部无损重建 `old`/`new`，且 Myers 编辑距离始终 $\le$ Patience / Histogram。
2. **补丁双向往返（Round-Trip）**：60 组涵盖空文件、CRLF、缺失末尾换行符、中文/Unicode、多块修改的随机文档，验证前向应用与反向补丁均无损还原。
3. **`diff3` / `zdiff3` 代数定律**：50 组随机三元组验证单位律、假冲突收敛律、对称律、冲突标记无损解析往返，以及 `zdiff3` 语义等价性。
4. **RFC 6902 & `merge3_json` 属性测试**：40 组随机嵌套 JSON 树（含 `/` 和 `~` 特殊键名）验证 RFC 6902 序列化/反序列化/应用往返及 `merge3_json` 单位律与收敛律。
5. **Git Oracle 逐字符对照**：针对相邻收敛边界场景，验证输出与真实 `git merge-file -p --zdiff3` 完全一致。

详细算法设计与工程边界见 [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)。

---

## 开源协议与参考 / License & Attribution

* 本项目采用 **Apache-2.0** 开源许可证，详见 [`LICENSE`](LICENSE)。
* 算法与标准参考：
  * Eugene W. Myers, *An O(ND) Difference Algorithm and Its Variations* (1986)
  * Bram Cohen, *Patience Diff* / JGit & Git `xdiff` *Histogram Diff*
  * Sanjeev Khanna, Keshav Kunal, Benjamin C. Pierce, *A Formal Investigation of Diff3* (FSTTCS 2007)
  * IETF RFC 6901 (JSON Pointer) & RFC 6902 (JSON Patch)
* 全部核心算法与实现均为原创纯 MoonBit 代码，零第三方外部依赖。
