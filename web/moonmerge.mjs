var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions(param0, param1, param2, param3, param4, param5, param6) {
  this.algorithm = param0;
  this.style = param1;
  this.policy = param2;
  this.ours_label = param3;
  this.base_label = param4;
  this.theirs_label = param5;
  this.marker_size = param6;
}
function _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine7Context(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine7Context.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine6Remove(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine6Remove.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine3Add(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine3Add.prototype.$tag = 2;
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGUiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGiEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsbEE(param0) {
  this.val = param0;
}
function _M0TPB12MutArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 6;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 5;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 4;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 3;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 2;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 1;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE5Equal(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE5Equal.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE6Delete(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE6Delete.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE6Insert(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE6Insert.prototype.$tag = 2;
function _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Delete(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Delete.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Insert(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Insert.prototype.$tag = 2;
function _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP322shenglinz635_2dnetizen9moonmerge4diff9TextLines(param0, param1, param2) {
  this.lines = param0;
  this.has_trailing_newline = param1;
  this.line_ending = param2;
}
function _M0TP322shenglinz635_2dnetizen9moonmerge4diff9DiffStats(param0, param1, param2) {
  this.equal = param0;
  this.deletions = param1;
  this.insertions = param2;
}
function _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpanE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan4Same(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan4Same.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan7Removed(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan7Removed.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan5Added(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan5Added.prototype.$tag = 2;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp3Add(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp3Add.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp6Remove(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp6Remove.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp7Replace(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp7Replace.prototype.$tag = 2;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp4Move(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp4Move.prototype.$tag = 3;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp4Copy(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp4Copy.prototype.$tag = 4;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp4Test(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp4Test.prototype.$tag = 5;
function _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOpE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP322shenglinz635_2dnetizen9moonmerge9jsonmerge12JsonConflict(param0, param1, param2, param3) {
  this.path = param0;
  this.base = param1;
  this.ours = param2;
  this.theirs = param3;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge12JsonConflictE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResult(param0, param1, param2) {
  this.merged = param0;
  this.conflicts = param1;
  this.has_conflicts = param2;
}
function _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResultRP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResultRP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResultRP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResultRP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchErrorE2Ok.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError11InvalidJson(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError11InvalidJson.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError14InvalidPointer(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError14InvalidPointer.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError14InvalidPatchOp(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError14InvalidPatchOp.prototype.$tag = 2;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError12PathNotFound(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError12PathNotFound.prototype.$tag = 3;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError16IndexOutOfBounds(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError16IndexOutOfBounds.prototype.$tag = 4;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError12TypeMismatch(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError12TypeMismatch.prototype.$tag = 5;
function _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError10TestFailed(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError10TestFailed.prototype.$tag = 6;
function _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE2Ok.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError20NestedConflictMarker(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError20NestedConflictMarker.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError16UnexpectedMarker(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError16UnexpectedMarker.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError16UnclosedConflict(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError16UnclosedConflict.prototype.$tag = 2;
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion5Clean(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion5Clean.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion8Conflict(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion8Conflict.prototype.$tag = 1;
function _M0TP322shenglinz635_2dnetizen9moonmerge6merge313ConflictBlock(param0, param1, param2) {
  this.base = param0;
  this.ours = param1;
  this.theirs = param2;
}
function _M0TP322shenglinz635_2dnetizen9moonmerge6merge311MergeResult(param0, param1, param2, param3) {
  this.content = param0;
  this.regions = param1;
  this.conflict_count = param2;
  this.has_conflicts = param3;
}
function _M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError13InvalidHeader(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError13InvalidHeader.prototype.$tag = 0;
function _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError17InvalidHunkHeader(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError17InvalidHunkHeader.prototype.$tag = 1;
function _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError15InvalidHunkLine(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError15InvalidHunkLine.prototype.$tag = 2;
function _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError18HunkLengthMismatch(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError18HunkLengthMismatch.prototype.$tag = 3;
function _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError15HunkApplyFailed(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError15HunkApplyFailed.prototype.$tag = 4;
function _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok.prototype.$tag = 1;
function _M0TP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatch(param0, param1, param2) {
  this.old_path = param0;
  this.new_path = param1;
  this.hunks = param2;
}
function _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch4HunkE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch9PatchLineE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP322shenglinz635_2dnetizen9moonmerge5patch4Hunk(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.old_start = param0;
  this.old_count = param1;
  this.new_start = param2;
  this.new_count = param3;
  this.section_header = param4;
  this.lines = param5;
  this.old_no_newline = param6;
  this.new_no_newline = param7;
}
function _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReportRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReportRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReportRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReportRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok.prototype.$tag = 1;
function _M0TP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReport(param0, param1, param2) {
  this.content = param0;
  this.hunks_applied = param1;
  this.hunk_offsets = param2;
}
function _M0TP322shenglinz635_2dnetizen9moonmerge5patch13FormatOptions(param0, param1, param2, param3) {
  this.old_path = param0;
  this.new_path = param1;
  this.context_lines = param2;
  this.algorithm = param3;
}
function _M0TP322shenglinz635_2dnetizen9moonmerge5patch12ApplyOptions(param0, param1) {
  this.max_offset = param0;
  this.reverse = param1;
}
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepOurs() {}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepOurs.prototype.$tag = 0;
var _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepOurs__ = new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepOurs();
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice10KeepTheirs() {}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice10KeepTheirs.prototype.$tag = 1;
var _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice10KeepTheirs__ = new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice10KeepTheirs();
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepBase() {}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepBase.prototype.$tag = 2;
var _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepBase__ = new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepBase();
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice17KeepBothOursFirst() {}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice17KeepBothOursFirst.prototype.$tag = 3;
var _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice17KeepBothOursFirst__ = new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice17KeepBothOursFirst();
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice19KeepBothTheirsFirst() {}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice19KeepBothTheirsFirst.prototype.$tag = 4;
function _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice6Custom(param0) {
  this._0 = param0;
}
_M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice6Custom.prototype.$tag = 5;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGiE, method_1: _M0IPC13int3IntPB4Show10to__string };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS517 = 4294967295n;
var _M0MPB4Iter4nextN6constrS564GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS565GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS582GUsRPC14json4JsonEE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1562 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1563 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1564 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1565 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1566 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1567 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1568 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1569 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1570 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1571 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1572 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1573 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1574 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1575 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1576 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1577 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1578 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1579 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1580 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1581 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1582 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1583 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1584 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1585 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1586 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1587 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1588 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1589 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1590 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1591 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1592 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1593 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1594 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1595 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1596 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1597 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1598 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1599 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1600 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1601 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1602 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1603 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1604 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1605 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1606 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1607 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1608 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1609 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1610 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1611 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1612 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1613 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1614 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1615 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1616 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1617 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1618 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1619 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1620 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1621 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1622 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1562, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1563, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1564, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1565, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1566, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1567, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1568, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1569, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1570, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1571, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1572, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1573, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1574, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1575, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1576, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1577, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1578, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1579, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1580, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1581, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1582, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1583, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1584, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1585, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1586, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1587, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1588, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1589, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1590, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1591, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1592, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1593, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1594, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1595, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1596, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1597, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1598, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1599, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1600, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1601, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1602, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1603, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1604, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1605, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1606, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1607, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1608, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1609, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1610, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1611, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1612, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1613, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1614, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1615, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1616, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1617, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1618, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1619, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1620, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1621, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1622];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS1788 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS2100 = 0n;
var _M0MP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions7defaultN6recordS3399 = new _M0TP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions(1, 2, 0, "ours", "base", "theirs", 7);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4042 = 3;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4043 = 3;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4044 = 3;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4045 = 2;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4046 = 2;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4047 = 2;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4048 = 3;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4049 = 4;
var _M0FP322shenglinz635_2dnetizen9moonmerge5patch12parse__patchN6constrS3760 = new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine7Context("");
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__patch__applyN6constrS4090 = 5;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api16region__to__jsonN6constrS4007 = 4;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api11api__merge3N6constrS4129 = 4;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api22api__resolve__conflictN6constrS4149 = 4;
var _M0FPC28internal7strconv17parse__scientificN8exp__numS1660 = 0n;
var _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge20patch__ops__to__jsonN6constrS3188 = 3;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__json__merge3N6constrS4171 = 5;
var _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__json__merge3N6constrS4172 = 4;
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGiEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGUiiEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGiEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUiiEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUiiEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUiiEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUiiEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS475(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS475((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS475((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS493(self, logger, seg, i) {
  if (i > seg) {
    const _bind = self.str;
    const _bind$2 = self.start;
    const _bind$3 = self.end;
    const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, _bind$2, _bind$3, seg);
    const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, _bind$2, _bind$4, _bind$3, i);
    logger.method_table.method_2(logger.self, new _M0TPC16string10StringView(_bind, _bind$4, _bind$5));
    return;
  } else {
    return;
  }
}
function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
  }
  const len = self.end - self.start | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  _L: while (true) {
    const i = _tmp;
    const seg = _tmp$2;
    if (i >= len) {
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS493(self, logger, seg, i);
      break;
    }
    const code = self.str.charCodeAt(self.start + i | 0);
    let c;
    _L$2: {
      switch (code) {
        case 34: {
          c = code;
          break _L$2;
        }
        case 92: {
          c = code;
          break _L$2;
        }
        case 10: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS493(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\n");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 13: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS493(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\r");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 8: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS493(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\b");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 9: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS493(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\t");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        default: {
          if (code < 32) {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS493(self, logger, seg, i);
            logger.method_table.method_0(logger.self, "\\u{");
            logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
            logger.method_table.method_0(logger.self, "}");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          } else {
            _tmp = i + 1 | 0;
            continue _L;
          }
        }
      }
    }
    _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS493(self, logger, seg, i);
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, c);
    _tmp = i + 1 | 0;
    _tmp$2 = i + 1 | 0;
    continue;
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
    return;
  } else {
    return;
  }
}
function _M0MPC16string6String14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS517);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS517);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS517));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0IP016_24default__implPB7Compare2ltGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) < 0;
}
function _M0IP016_24default__implPB7Compare2gtGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) > 0;
}
function _M0IP016_24default__implPB7Compare2geGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) >= 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPC14json10ParseErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS565GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS564GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS582GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGUiiEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGUiiEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUiiEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGUiiEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUiiEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUiiEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGUiiEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGUiiEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGUiiEE(len) {
  return new _M0TPB5ArrayGUiiEE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGiEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGiEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGiEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGiEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map12contains__kvGsRPC14json4JsonE(self, key, value) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && (_entry.key === key && _M0IPC14json4JsonPB2Eq5equal(_entry.value, value))) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGsbE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsbEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsRPC14json4JsonE(self) {
  return _M0MPB3Map4iterGsRPC14json4JsonE(self);
}
function _M0MPB3Map5iter2GsbE(self) {
  return _M0MPB3Map4iterGsbE(self);
}
function _M0IPB3MapPB2Eq5equalGsRPC14json4JsonE(self, that) {
  if (self.size === that.size) {
    const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(self);
    while (true) {
      const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
      if (_bind === undefined) {
        return true;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _k = _x._0;
        const _v = _x._1;
        if (_M0MPB3Map12contains__kvGsRPC14json4JsonE(that, _k, _v)) {
        } else {
          return false;
        }
        continue;
      }
    }
  } else {
    return false;
  }
}
function _M0MPB5Iter24nextGsRPC14json4JsonE(self) {
  return _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
}
function _M0MPB5Iter24nextGsbE(self) {
  return _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC14char4Char7to__hex(char) {
  const code = char;
  return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
}
function _M0MPC14char4Char11is__control(self) {
  return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
}
function _M0MPC14char4Char13is__printable(self) {
  if (_M0MPC14char4Char11is__control(self)) {
    return false;
  }
  const self$2 = self;
  _L: {
    _L$2: {
      if (self$2 >= 57344 && self$2 <= 63743) {
        break _L$2;
      } else {
        if (self$2 >= 983040 && self$2 <= 1048573) {
          break _L$2;
        } else {
          if (self$2 >= 1048576 && self$2 <= 1114109) {
            break _L$2;
          }
        }
      }
      break _L;
    }
    return false;
  }
  _L$2: {
    _L$3: {
      if (self$2 === 173) {
        break _L$3;
      } else {
        if (self$2 >= 1536 && self$2 <= 1541) {
          break _L$3;
        } else {
          if (self$2 === 1564) {
            break _L$3;
          } else {
            if (self$2 === 1757) {
              break _L$3;
            } else {
              if (self$2 === 1807) {
                break _L$3;
              } else {
                if (self$2 >= 2192 && self$2 <= 2193) {
                  break _L$3;
                } else {
                  if (self$2 === 2274) {
                    break _L$3;
                  } else {
                    if (self$2 === 6158) {
                      break _L$3;
                    } else {
                      if (self$2 >= 8203 && self$2 <= 8207) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8234 && self$2 <= 8238) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8288 && self$2 <= 8292) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8294 && self$2 <= 8303) {
                              break _L$3;
                            } else {
                              if (self$2 === 65279) {
                                break _L$3;
                              } else {
                                if (self$2 >= 65529 && self$2 <= 65531) {
                                  break _L$3;
                                } else {
                                  if (self$2 === 69821) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69837) {
                                      break _L$3;
                                    } else {
                                      if (self$2 >= 78896 && self$2 <= 78911) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 113824 && self$2 <= 113827) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 119155 && self$2 <= 119162) {
                                            break _L$3;
                                          } else {
                                            if (self$2 === 917505) {
                                              break _L$3;
                                            } else {
                                              if (self$2 >= 917536 && self$2 <= 917631) {
                                                break _L$3;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$2;
    }
    return false;
  }
  if (55296 <= self$2 && self$2 <= 57343) {
    return false;
  }
  if (self$2 === 8232 || self$2 === 8233) {
    return false;
  }
  _L$3: {
    _L$4: {
      if (self$2 >= 64976 && self$2 <= 65007) {
        break _L$4;
      } else {
        if (self$2 >= 65534 && self$2 <= 65535) {
          break _L$4;
        } else {
          if (self$2 >= 131070 && self$2 <= 131071) {
            break _L$4;
          } else {
            if (self$2 >= 196606 && self$2 <= 196607) {
              break _L$4;
            } else {
              if (self$2 >= 262142 && self$2 <= 262143) {
                break _L$4;
              } else {
                if (self$2 >= 327678 && self$2 <= 327679) {
                  break _L$4;
                } else {
                  if (self$2 >= 393214 && self$2 <= 393215) {
                    break _L$4;
                  } else {
                    if (self$2 >= 458750 && self$2 <= 458751) {
                      break _L$4;
                    } else {
                      if (self$2 >= 524286 && self$2 <= 524287) {
                        break _L$4;
                      } else {
                        if (self$2 >= 589822 && self$2 <= 589823) {
                          break _L$4;
                        } else {
                          if (self$2 >= 655358 && self$2 <= 655359) {
                            break _L$4;
                          } else {
                            if (self$2 >= 720894 && self$2 <= 720895) {
                              break _L$4;
                            } else {
                              if (self$2 >= 786430 && self$2 <= 786431) {
                                break _L$4;
                              } else {
                                if (self$2 >= 851966 && self$2 <= 851967) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 917502 && self$2 <= 917503) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 983038 && self$2 <= 983039) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 1048574 && self$2 <= 1048575) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1114110 && self$2 <= 1114111) {
                                          break _L$4;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$3;
    }
    return false;
  }
  return true;
}
function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
  }
  _L: {
    _L$2: {
      if (self === 39) {
        break _L$2;
      } else {
        if (self === 92) {
          break _L$2;
        } else {
          if (self === 10) {
            logger.method_table.method_0(logger.self, "\\n");
          } else {
            if (self === 13) {
              logger.method_table.method_0(logger.self, "\\r");
            } else {
              if (self === 8) {
                logger.method_table.method_0(logger.self, "\\b");
              } else {
                if (self === 9) {
                  logger.method_table.method_0(logger.self, "\\t");
                } else {
                  if (self >= 32 && self <= 126) {
                    logger.method_table.method_3(logger.self, self);
                  } else {
                    if (!_M0MPC14char4Char13is__printable(self)) {
                      logger.method_table.method_0(logger.self, "\\u{");
                      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                      logger.method_table.method_0(logger.self, "}");
                    } else {
                      logger.method_table.method_3(logger.self, self);
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L;
    }
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, self);
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
    return;
  } else {
    return;
  }
}
function _M0MPC14char4Char14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC15array12MutArrayView4swapGsE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGsE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGsE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGsE(arr) {
  const len = arr.end - arr.start | 0;
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGsE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && _M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0])) {
          _M0MPC15array12MutArrayView4swapGsE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S1422GsE(arr, swaps, a, b) {
  if (_M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0])) {
    _M0MPC15array12MutArrayView4swapGsE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S1423GsE(arr, swaps, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S1422GsE(arr, swaps, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S1422GsE(arr, swaps, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S1422GsE(arr, swaps, a, b);
}
function _M0FPB20fixed__choose__pivotGsE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    const a = Math.imul(len / 4 | 0, 1) | 0;
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S1423GsE(arr, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1423GsE(arr, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S1423GsE(arr, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S1423GsE(arr, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGsE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGsE(arr, index) {
  const len = arr.end - arr.start | 0;
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && _M0IP016_24default__implPB7Compare2ltGsE(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) ? right : left;
      if (_M0IP016_24default__implPB7Compare2geGsE(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0])) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGsE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGsE(arr) {
  const len = arr.end - arr.start | 0;
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGsE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGsE(arr, 0, i);
      _M0FPB17fixed__sift__downGsE(_M0MPC15array12MutArrayView5sliceGsE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGsE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGsE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (_M0IP016_24default__implPB7Compare2ltGsE(arr.buf[arr.start + j | 0], pivot)) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGsE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGsE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGsE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && _M0IP016_24default__implPB7Compare2gtGsE(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0])) {
          _M0MPC15array12MutArrayView4swapGsE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGsE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGsE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGsE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGsE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGsE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGsE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _p = len - _pivot | 0;
    const balanced$2 = (_pivot > _p ? _p : _pivot) >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p$2 = _Some;
      if (_p$2 === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$6 = _pivot;
        while (true) {
          const i$2 = _tmp$6;
          if (i$2 < len && _p$2 === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$6 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGsE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGsE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGsE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGsE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGsE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGsE(self) {
  _M0FPB18fixed__quick__sortGsE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGsE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGsE(new _M0TPB12MutArrayViewGsE(self.buf, 0, _bind));
}
function _M0MPC15array5Array12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPB5ArrayGiEEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGiE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGiE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  _M0MPC15array5Array12unsafe__blitGiE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array4copyGsE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGUiiEE(len);
  _M0MPC15array5Array12unsafe__blitGsE(arr, 0, self, 0, len);
  return arr;
}
function _M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (_M0IPC14json4JsonPB2Eq5equal(self.buf[i], other.buf[i])) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0IPC15array5ArrayPB2Eq5equalGsE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (self.buf[i] === other.buf[i]) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0MPC15array5Array5clearGsE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array5Array3revGUiiEE(self) {
  const len = self.len;
  const arr = _M0MPC15array5Array20unsafe__make__uninitGUiiEE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      const _bind = (len - i | 0) - 1 | 0;
      const _bind$2 = self.buf[_bind];
      arr.buf[i] = _bind$2;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS1660, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS1788;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0IPC14json4JsonPB2Eq5equal(a, b) {
  switch (a.$tag) {
    case 0: {
      if (b.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (b.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (b.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      const _Number = a;
      const _a_num = _Number._0;
      if (b.$tag === 3) {
        const _Number$2 = b;
        const _b_num = _Number$2._0;
        return _a_num === _b_num;
      } else {
        return false;
      }
    }
    case 4: {
      const _String = a;
      const _a_str = _String._0;
      if (b.$tag === 4) {
        const _String$2 = b;
        const _b_str = _String$2._0;
        return _a_str === _b_str;
      } else {
        return false;
      }
    }
    case 5: {
      const _Array = a;
      const _a_arr = _Array._0;
      if (b.$tag === 5) {
        const _Array$2 = b;
        const _b_arr = _Array$2._0;
        return _M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(_a_arr, _b_arr);
      } else {
        return false;
      }
    }
    default: {
      const _Object = a;
      const _a_obj = _Object._0;
      if (b.$tag === 6) {
        const _Object$2 = b;
        const _b_obj = _Object$2._0;
        return _M0IPB3MapPB2Eq5equalGsRPC14json4JsonE(_a_obj, _b_obj);
      } else {
        return false;
      }
    }
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0IPC14json10ParseErrorPB4Show6output(self, logger) {
  switch (self.$tag) {
    case 5: {
      const _InvalidChar = self;
      const _x = _InvalidChar._0;
      const _line = _x.line;
      const _column = _x.column;
      const _c = _InvalidChar._1;
      logger.method_table.method_0(logger.self, "Invalid character ");
      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char14escape_2einner(_c, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 4: {
      logger.method_table.method_0(logger.self, "Unexpected end of file");
      return;
    }
    case 1: {
      const _DuplicateKey = self;
      const _x$2 = _DuplicateKey._0;
      const _line$2 = _x$2.line;
      const _column$2 = _x$2.column;
      const _key = _DuplicateKey._1;
      logger.method_table.method_0(logger.self, "Duplicate key ");
      logger.method_table.method_4(logger.self, { self: _M0MPC16string6String14escape_2einner(_key, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 3: {
      const _InvalidNumber = self;
      const _x$3 = _InvalidNumber._0;
      const _line$3 = _x$3.line;
      const _column$3 = _x$3.column;
      const _s = _InvalidNumber._1;
      logger.method_table.method_0(logger.self, "Invalid number ");
      logger.method_table.method_4(logger.self, { self: _s, method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 2: {
      const _InvalidIdentEscape = self;
      const _x$4 = _InvalidIdentEscape._0;
      const _line$4 = _x$4.line;
      const _column$4 = _x$4.column;
      logger.method_table.method_0(logger.self, "Invalid escape sequence in identifier at line ");
      logger.method_table.method_4(logger.self, { self: _line$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    default: {
      logger.method_table.method_0(logger.self, "Depth limit exceeded, please increase the max_nesting_depth parameter");
      return;
    }
  }
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS2100;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    const _tmp$3 = BigInt.asUintN(64, 9007199254740991n - digit);
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$4;
      if (negative) {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$4;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_447 = ctx.input;
          const _scanner_data_start_448 = _scanner_data_447.start;
          const _scan_cursor_453 = ctx.offset;
          if (_scan_cursor_453 >>> 0 > (_scanner_data_447.end - _scanner_data_447.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_444 = _scanner_data_start_448 + _scan_cursor_453 | 0;
          const _input_end_446 = _scanner_data_start_448 + (_scanner_data_447.end - _scanner_data_447.start | 0) | 0;
          const _start_445 = _cursor_444;
          let _accept_state_449 = -1;
          let _match_end_450 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_444 < _input_end_446) {
              const _next_char_452 = _scanner_data_447.str.charCodeAt(_cursor_444);
              _cursor_444 = _cursor_444 + 1 | 0;
              if (_next_char_452 < 93) {
                if (_next_char_452 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_444 < _input_end_446) {
                    if (_scanner_data_447.str.charCodeAt(_cursor_444) === 117) {
                      _cursor_444 = _cursor_444 + 1 | 0;
                      _accept_state_449 = 1;
                      _match_end_450 = _cursor_444;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_452 > 56319) {
                  if (_next_char_452 < 57344) {
                    _accept_state_449 = 0;
                    _match_end_450 = _cursor_444;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_449;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_450 - _scanner_data_start_448 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_445 - _scanner_data_start_448 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_266 = ctx.input;
  const _scanner_data_start_267 = _scanner_data_266.start;
  const _scan_cursor_301 = ctx.offset;
  if (_scan_cursor_301 >>> 0 > (_scanner_data_266.end - _scanner_data_266.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_263 = _scanner_data_start_267 + _scan_cursor_301 | 0;
  const _input_end_265 = _scanner_data_start_267 + (_scanner_data_266.end - _scanner_data_266.start | 0) | 0;
  const _start_264 = _cursor_263;
  let _accept_state_268 = -1;
  let _match_end_269 = -1;
  let _match_tag_saver_0_270 = -1;
  let _tag_0_283 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_283 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_287 = _scanner_data_266.str.charCodeAt(_cursor_263);
                              _cursor_263 = _cursor_263 + 1 | 0;
                              if (_next_char_287 < 58) {
                                if (_next_char_287 < 33) {
                                  if (_next_char_287 < 13) {
                                    if (_next_char_287 >= 9 && _next_char_287 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_287 > 13) {
                                      if (_next_char_287 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_287 > 33) {
                                    if (_next_char_287 < 46) {
                                      if (_next_char_287 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_287 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 47) {
                                        if (_next_char_287 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_287 > 90) {
                                  if (_next_char_287 < 116) {
                                    if (_next_char_287 < 103) {
                                      if (_next_char_287 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_287 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 109) {
                                        if (_next_char_287 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_287 > 116) {
                                      if (_next_char_287 < 124) {
                                        if (_next_char_287 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_287 > 56319) {
                                          if (_next_char_287 < 57344) {
                                            _accept_state_268 = 0;
                                            _match_end_269 = _cursor_263;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_283 = _cursor_263;
                              if (_cursor_263 < _input_end_265) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_285 = _scanner_data_266.str.charCodeAt(_cursor_263);
                                  _cursor_263 = _cursor_263 + 1 | 0;
                                  if (_next_char_285 < 49) {
                                    if (_next_char_285 < 33) {
                                      if (_next_char_285 < 13) {
                                        if (_next_char_285 >= 9 && _next_char_285 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_285 > 13) {
                                          if (_next_char_285 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_285 > 33) {
                                        if (_next_char_285 < 45) {
                                          if (_next_char_285 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_285 > 45) {
                                            if (_next_char_285 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_285 > 57) {
                                      if (_next_char_285 < 110) {
                                        if (_next_char_285 < 92) {
                                          if (_next_char_285 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_285 > 101) {
                                            if (_next_char_285 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_285 > 110) {
                                          if (_next_char_285 < 117) {
                                            if (_next_char_285 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_285 > 122) {
                                              if (_next_char_285 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_268 = 1;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_289 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_289 < 49) {
                            if (_next_char_289 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_289 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_270 = _tag_0_283;
                        _accept_state_268 = 2;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_291 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_291 < 58) {
                            if (_next_char_291 < 47) {
                              if (_next_char_291 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_291 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_291 > 68) {
                              if (_next_char_291 < 101) {
                                if (_next_char_291 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_291 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_268 = 3;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_270 = _tag_0_283;
                  _accept_state_268 = 2;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    const _next_char_292 = _scanner_data_266.str.charCodeAt(_cursor_263);
                    _cursor_263 = _cursor_263 + 1 | 0;
                    if (_next_char_292 < 69) {
                      if (_next_char_292 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_292 > 69) {
                        if (_next_char_292 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_268 = 4;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  const _next_char_295 = _scanner_data_266.str.charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_295 >= 48 && _next_char_295 <= 57) {
                    while (true) {
                      _match_tag_saver_0_270 = _tag_0_283;
                      _accept_state_268 = 2;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        const _next_char_294 = _scanner_data_266.str.charCodeAt(_cursor_263);
                        _cursor_263 = _cursor_263 + 1 | 0;
                        if (_next_char_294 < 69) {
                          if (_next_char_294 >= 48 && _next_char_294 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_294 > 69) {
                            if (_next_char_294 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_scanner_data_266.str.charCodeAt(_cursor_263) === 114) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 5;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                          _cursor_263 = _cursor_263 + 1 | 0;
                          _accept_state_268 = 6;
                          _match_end_269 = _cursor_263;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_268 = 7;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_297 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_297 < 45) {
                  if (_next_char_297 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_297 > 45) {
                    if (_next_char_297 >= 48 && _next_char_297 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_268 = 7;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                const _next_char_296 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_296 >= 48 && _next_char_296 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_270 = _tag_0_283;
            _accept_state_268 = 2;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              const _next_char_300 = _scanner_data_266.str.charCodeAt(_cursor_263);
              _cursor_263 = _cursor_263 + 1 | 0;
              if (_next_char_300 >= 48 && _next_char_300 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 8;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_268 = 9;
      _match_end_269 = _cursor_263;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_268 = 5;
    _match_end_269 = _cursor_263;
    if (_cursor_263 < _input_end_265) {
      if (_scanner_data_266.str.charCodeAt(_cursor_263) === 97) {
        _cursor_263 = _cursor_263 + 1 | 0;
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 115) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 10;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_268;
  switch (_bind) {
    case 9: {
      const _p = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_270;
      const num_end = _match_end_269;
      const _p$4 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_264 - _scanner_data_start_267 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_626 = ctx.input;
  const _scanner_data_start_627 = _scanner_data_626.start;
  const _scan_cursor_637 = ctx.offset;
  if (_scan_cursor_637 >>> 0 > (_scanner_data_626.end - _scanner_data_626.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_623 = _scanner_data_start_627 + _scan_cursor_637 | 0;
  const _input_end_625 = _scanner_data_start_627 + (_scanner_data_626.end - _scanner_data_626.start | 0) | 0;
  const _start_624 = _cursor_623;
  let _accept_state_628 = -1;
  let _match_end_629 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_623 < _input_end_625) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_635 = _scanner_data_626.str.charCodeAt(_cursor_623);
          _cursor_623 = _cursor_623 + 1 | 0;
          if (_next_char_635 < 32) {
            if (_next_char_635 < 11) {
              if (_next_char_635 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_635 > 12) {
                if (_next_char_635 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_635 > 32) {
              if (_next_char_635 < 35) {
                if (_next_char_635 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_635 > 56319) {
                  if (_next_char_635 < 57344) {
                    _accept_state_628 = 0;
                    _match_end_629 = _cursor_623;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_623 < _input_end_625) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_633 = _scanner_data_626.str.charCodeAt(_cursor_623);
              _cursor_623 = _cursor_623 + 1 | 0;
              if (_next_char_633 < 14) {
                if (_next_char_633 < 11) {
                  if (_next_char_633 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_633 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_633 > 31) {
                  if (_next_char_633 < 34) {
                    if (_next_char_633 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_633 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_628 = 1;
    _match_end_629 = _cursor_623;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_628;
  switch (_bind) {
    case 1: {
      const _p = _match_end_629 - _scanner_data_start_627 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_624 - _scanner_data_start_627 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_660 = ctx.input;
  const _scanner_data_start_661 = _scanner_data_660.start;
  const _scan_cursor_671 = ctx.offset;
  if (_scan_cursor_671 >>> 0 > (_scanner_data_660.end - _scanner_data_660.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_657 = _scanner_data_start_661 + _scan_cursor_671 | 0;
  const _input_end_659 = _scanner_data_start_661 + (_scanner_data_660.end - _scanner_data_660.start | 0) | 0;
  const _start_658 = _cursor_657;
  let _accept_state_662 = -1;
  let _match_end_663 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_657 < _input_end_659) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_669 = _scanner_data_660.str.charCodeAt(_cursor_657);
          _cursor_657 = _cursor_657 + 1 | 0;
          if (_next_char_669 < 32) {
            if (_next_char_669 < 11) {
              if (_next_char_669 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_669 > 12) {
                if (_next_char_669 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_669 > 32) {
              if (_next_char_669 < 59) {
                if (_next_char_669 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_669 > 56319) {
                  if (_next_char_669 < 57344) {
                    _accept_state_662 = 0;
                    _match_end_663 = _cursor_657;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_657 < _input_end_659) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_667 = _scanner_data_660.str.charCodeAt(_cursor_657);
              _cursor_657 = _cursor_657 + 1 | 0;
              if (_next_char_667 < 14) {
                if (_next_char_667 < 11) {
                  if (_next_char_667 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_667 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_667 > 31) {
                  if (_next_char_667 < 58) {
                    if (_next_char_667 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_667 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_662 = 1;
    _match_end_663 = _cursor_657;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_662;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_663 - _scanner_data_start_661 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_658 - _scanner_data_start_661 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGUiiEE(_vec, value$2);
          const _scanner_data_510 = ctx.input;
          const _scanner_data_start_511 = _scanner_data_510.start;
          const _scan_cursor_522 = ctx.offset;
          if (_scan_cursor_522 >>> 0 > (_scanner_data_510.end - _scanner_data_510.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_507 = _scanner_data_start_511 + _scan_cursor_522 | 0;
          const _input_end_509 = _scanner_data_start_511 + (_scanner_data_510.end - _scanner_data_510.start | 0) | 0;
          const _start_508 = _cursor_507;
          let _accept_state_512 = -1;
          let _match_end_513 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_507 < _input_end_509) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_520 = _scanner_data_510.str.charCodeAt(_cursor_507);
                    _cursor_507 = _cursor_507 + 1 | 0;
                    if (_next_char_520 < 33) {
                      if (_next_char_520 < 13) {
                        if (_next_char_520 >= 9 && _next_char_520 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_520 > 13) {
                          if (_next_char_520 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_520 > 43) {
                        if (_next_char_520 < 94) {
                          if (_next_char_520 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_520 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_520 > 56319) {
                            if (_next_char_520 < 57344) {
                              _accept_state_512 = 0;
                              _match_end_513 = _cursor_507;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_507 < _input_end_509) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_518 = _scanner_data_510.str.charCodeAt(_cursor_507);
                        _cursor_507 = _cursor_507 + 1 | 0;
                        if (_next_char_518 < 32) {
                          if (_next_char_518 < 11) {
                            if (_next_char_518 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_518 > 12) {
                              if (_next_char_518 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_518 > 32) {
                            if (_next_char_518 < 45) {
                              if (_next_char_518 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_518 > 92) {
                                if (_next_char_518 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_512 = 1;
              _match_end_513 = _cursor_507;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_512 = 2;
            _match_end_513 = _cursor_507;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_512;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_508 - _scanner_data_start_511 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_548 = ctx.input;
          const _scanner_data_start_549 = _scanner_data_548.start;
          const _scan_cursor_560 = ctx.offset;
          if (_scan_cursor_560 >>> 0 > (_scanner_data_548.end - _scanner_data_548.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_545 = _scanner_data_start_549 + _scan_cursor_560 | 0;
          const _input_end_547 = _scanner_data_start_549 + (_scanner_data_548.end - _scanner_data_548.start | 0) | 0;
          const _start_546 = _cursor_545;
          let _accept_state_550 = -1;
          let _match_end_551 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_545 < _input_end_547) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_558 = _scanner_data_548.str.charCodeAt(_cursor_545);
                    _cursor_545 = _cursor_545 + 1 | 0;
                    if (_next_char_558 < 33) {
                      if (_next_char_558 < 13) {
                        if (_next_char_558 >= 9 && _next_char_558 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_558 > 13) {
                          if (_next_char_558 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_558 > 43) {
                        if (_next_char_558 < 126) {
                          if (_next_char_558 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_558 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_558 > 56319) {
                            if (_next_char_558 < 57344) {
                              _accept_state_550 = 0;
                              _match_end_551 = _cursor_545;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_545 < _input_end_547) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_556 = _scanner_data_548.str.charCodeAt(_cursor_545);
                        _cursor_545 = _cursor_545 + 1 | 0;
                        if (_next_char_556 < 32) {
                          if (_next_char_556 < 11) {
                            if (_next_char_556 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_556 > 12) {
                              if (_next_char_556 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_556 > 32) {
                            if (_next_char_556 < 45) {
                              if (_next_char_556 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_556 > 124) {
                                if (_next_char_556 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_550 = 1;
              _match_end_551 = _cursor_545;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_550 = 2;
            _match_end_551 = _cursor_545;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_550;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_546 - _scanner_data_start_549 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGUiiEE(vec, value);
    const _scanner_data_590 = ctx.input;
    const _scanner_data_start_591 = _scanner_data_590.start;
    const _scan_cursor_602 = ctx.offset;
    if (_scan_cursor_602 >>> 0 > (_scanner_data_590.end - _scanner_data_590.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_587 = _scanner_data_start_591 + _scan_cursor_602 | 0;
    const _input_end_589 = _scanner_data_start_591 + (_scanner_data_590.end - _scanner_data_590.start | 0) | 0;
    const _start_588 = _cursor_587;
    let _accept_state_592 = -1;
    let _match_end_593 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_587 < _input_end_589) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_600 = _scanner_data_590.str.charCodeAt(_cursor_587);
              _cursor_587 = _cursor_587 + 1 | 0;
              if (_next_char_600 < 33) {
                if (_next_char_600 < 13) {
                  if (_next_char_600 >= 9 && _next_char_600 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_600 > 13) {
                    if (_next_char_600 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_600 > 43) {
                  if (_next_char_600 < 94) {
                    if (_next_char_600 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_600 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_600 > 56319) {
                      if (_next_char_600 < 57344) {
                        _accept_state_592 = 0;
                        _match_end_593 = _cursor_587;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_587 < _input_end_589) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_598 = _scanner_data_590.str.charCodeAt(_cursor_587);
                  _cursor_587 = _cursor_587 + 1 | 0;
                  if (_next_char_598 < 32) {
                    if (_next_char_598 < 11) {
                      if (_next_char_598 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_598 > 12) {
                        if (_next_char_598 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_598 > 32) {
                      if (_next_char_598 < 45) {
                        if (_next_char_598 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_598 > 92) {
                          if (_next_char_598 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_592 = 1;
        _match_end_593 = _cursor_587;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_592 = 2;
      _match_end_593 = _cursor_587;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_592;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_588 - _scanner_data_start_591 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_699 = ctx.input;
    const _scanner_data_start_700 = _scanner_data_699.start;
    const _scan_cursor_711 = ctx.offset;
    if (_scan_cursor_711 >>> 0 > (_scanner_data_699.end - _scanner_data_699.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_696 = _scanner_data_start_700 + _scan_cursor_711 | 0;
    const _input_end_698 = _scanner_data_start_700 + (_scanner_data_699.end - _scanner_data_699.start | 0) | 0;
    const _start_697 = _cursor_696;
    let _accept_state_701 = -1;
    let _match_end_702 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_696 < _input_end_698) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_709 = _scanner_data_699.str.charCodeAt(_cursor_696);
              _cursor_696 = _cursor_696 + 1 | 0;
              if (_next_char_709 < 33) {
                if (_next_char_709 < 13) {
                  if (_next_char_709 >= 9 && _next_char_709 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_709 > 13) {
                    if (_next_char_709 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_709 > 43) {
                  if (_next_char_709 < 126) {
                    if (_next_char_709 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_709 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_709 > 56319) {
                      if (_next_char_709 < 57344) {
                        _accept_state_701 = 0;
                        _match_end_702 = _cursor_696;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_696 < _input_end_698) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_707 = _scanner_data_699.str.charCodeAt(_cursor_696);
                  _cursor_696 = _cursor_696 + 1 | 0;
                  if (_next_char_707 < 32) {
                    if (_next_char_707 < 11) {
                      if (_next_char_707 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_707 > 12) {
                        if (_next_char_707 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_707 > 32) {
                      if (_next_char_707 < 45) {
                        if (_next_char_707 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_707 > 124) {
                          if (_next_char_707 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_701 = 1;
        _match_end_702 = _cursor_696;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_701 = 2;
      _match_end_702 = _cursor_696;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_701;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_697 - _scanner_data_start_700 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        const _bind$2 = run_start;
        const _bind$3 = str.length;
        const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
        const _bind$5 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$4, _bind$3, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$5));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = run_start;
  const _bind$3 = str.length;
  const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$3));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGUiiEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGUiiEE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGUiiEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGUiiEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0IP322shenglinz635_2dnetizen9moonmerge4diff10LineEndingPB2Eq5equal(_x_301, _x_302) {
  if (_x_301 === 0) {
    if (_x_302 === 0) {
      return true;
    } else {
      return false;
    }
  } else {
    if (_x_302 === 1) {
      return true;
    } else {
      return false;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff26find__unique__lis__anchorsGsE(old_seq, a_lo, a_hi, new_seq, b_lo, b_hi) {
  const _bind = [];
  const old_pos = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), a_hi - a_lo | 0);
  let _tmp = a_lo;
  while (true) {
    const i = _tmp;
    if (i < a_hi) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      const item = old_seq.buf[i];
      const _bind$2 = _M0MPB3Map3getGsiE(old_pos, item);
      if (_bind$2 === undefined) {
        _M0MPB3Map3setGsiE(old_pos, item, i);
      } else {
        _M0MPB3Map3setGsiE(old_pos, item, -1);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = [];
  const new_pos = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$2, 0, 0), b_hi - b_lo | 0);
  let _tmp$2 = b_lo;
  while (true) {
    const j = _tmp$2;
    if (j < b_hi) {
      if (j < 0 || j >= new_seq.len) {
        $panic();
      }
      const item = new_seq.buf[j];
      const _bind$3 = _M0MPB3Map3getGsiE(new_pos, item);
      if (_bind$3 === undefined) {
        _M0MPB3Map3setGsiE(new_pos, item, j);
      } else {
        _M0MPB3Map3setGsiE(new_pos, item, -1);
      }
      _tmp$2 = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const matches = new _M0TPB5ArrayGUiiEE([], 0);
  let _tmp$3 = a_lo;
  while (true) {
    const i = _tmp$3;
    if (i < a_hi) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      const item = old_seq.buf[i];
      const _bind$3 = _M0MPB3Map3getGsiE(old_pos, item);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _ai = _Some;
        if (_ai === i) {
          const _bind$4 = _M0MPB3Map3getGsiE(new_pos, item);
          if (_bind$4 === undefined) {
          } else {
            const _Some$2 = _bind$4;
            const _bi = _Some$2;
            if (_bi >= 0) {
              _M0MPC15array5Array4pushGUiiEE(matches, { _0: _ai, _1: _bi });
            }
          }
        }
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const m_len = matches.len;
  if (m_len === 0) {
    return new _M0TPB5ArrayGUiiEE([], 0);
  }
  const tail_idx = new _M0TPB5ArrayGiE([], 0);
  const prev = _M0MPC15array5Array4makeGiE(m_len, -1);
  let _tmp$4 = 0;
  while (true) {
    const k = _tmp$4;
    if (k < m_len) {
      if (k < 0 || k >= matches.len) {
        $panic();
      }
      const target = matches.buf[k]._1;
      let lo = 0;
      let hi = tail_idx.len;
      while (true) {
        if (lo < hi) {
          const mid = lo + ((hi - lo | 0) / 2 | 0) | 0;
          if (mid < 0 || mid >= tail_idx.len) {
            $panic();
          }
          const _bind$3 = tail_idx.buf[mid];
          if (_bind$3 < 0 || _bind$3 >= matches.len) {
            $panic();
          }
          if (matches.buf[_bind$3]._1 < target) {
            lo = mid + 1 | 0;
          } else {
            hi = mid;
          }
          continue;
        } else {
          break;
        }
      }
      if (lo > 0) {
        const _bind$3 = lo - 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= tail_idx.len) {
          $panic();
        }
        const _bind$4 = tail_idx.buf[_bind$3];
        if (k < 0 || k >= prev.len) {
          $panic();
        }
        prev.buf[k] = _bind$4;
      }
      if (lo === tail_idx.len) {
        _M0MPC15array5Array4pushGiE(tail_idx, k);
      } else {
        const _bind$3 = lo;
        if (_bind$3 < 0 || _bind$3 >= tail_idx.len) {
          $panic();
        }
        tail_idx.buf[_bind$3] = k;
      }
      _tmp$4 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const lis_rev = new _M0TPB5ArrayGUiiEE([], 0);
  const _bind$3 = tail_idx.len - 1 | 0;
  if (_bind$3 < 0 || _bind$3 >= tail_idx.len) {
    $panic();
  }
  let cur = tail_idx.buf[_bind$3];
  while (true) {
    if (cur >= 0) {
      const _bind$4 = cur;
      if (_bind$4 < 0 || _bind$4 >= matches.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(lis_rev, matches.buf[_bind$4]);
      const _bind$5 = cur;
      if (_bind$5 < 0 || _bind$5 >= prev.len) {
        $panic();
      }
      cur = prev.buf[_bind$5];
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array3revGUiiEE(lis_rev);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__coreGRPC14json4JsonE(old_seq, a_off, n, new_seq, b_off, m) {
  const max_d = n + m | 0;
  const v_len = (Math.imul(2, max_d) | 0) + 1 | 0;
  const v = _M0MPC15array5Array4makeGiE(v_len, 0);
  const trace = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  let final_d = 0;
  let found = false;
  let _tmp = 0;
  while (true) {
    const d = _tmp;
    if (d <= max_d && !found) {
      _M0MPC15array5Array4pushGUiiEE(trace, _M0MPC15array5Array4copyGiE(v));
      let k = -d | 0;
      while (true) {
        if (k <= d) {
          let x;
          let _tmp$2;
          if (k === (-d | 0)) {
            _tmp$2 = true;
          } else {
            let _tmp$3;
            if (k !== d) {
              const _bind = (max_d + k | 0) - 1 | 0;
              if (_bind < 0 || _bind >= v.len) {
                $panic();
              }
              const _tmp$4 = v.buf[_bind];
              const _bind$2 = (max_d + k | 0) + 1 | 0;
              if (_bind$2 < 0 || _bind$2 >= v.len) {
                $panic();
              }
              _tmp$3 = _tmp$4 < v.buf[_bind$2];
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          }
          if (_tmp$2) {
            const _bind = (max_d + k | 0) + 1 | 0;
            if (_bind < 0 || _bind >= v.len) {
              $panic();
            }
            x = v.buf[_bind];
          } else {
            const _bind = (max_d + k | 0) - 1 | 0;
            if (_bind < 0 || _bind >= v.len) {
              $panic();
            }
            x = v.buf[_bind] + 1 | 0;
          }
          let y = x - k | 0;
          while (true) {
            let _tmp$3;
            if (x < n) {
              let _tmp$4;
              if (y < m) {
                const _bind = a_off + x | 0;
                if (_bind < 0 || _bind >= old_seq.len) {
                  $panic();
                }
                const _tmp$5 = old_seq.buf[_bind];
                const _bind$2 = b_off + y | 0;
                if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
                  $panic();
                }
                _tmp$4 = _M0IPC14json4JsonPB2Eq5equal(_tmp$5, new_seq.buf[_bind$2]);
              } else {
                _tmp$4 = false;
              }
              _tmp$3 = _tmp$4;
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              x = x + 1 | 0;
              y = y + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind = max_d + k | 0;
          const _bind$2 = x;
          if (_bind < 0 || _bind >= v.len) {
            $panic();
          }
          v.buf[_bind] = _bind$2;
          if (x >= n && y >= m) {
            final_d = d;
            found = true;
            break;
          }
          k = k + 2 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = d + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rev_ops = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonEE([], 0);
  let x = n;
  let y = m;
  let d = final_d;
  while (true) {
    if (d > 0) {
      const _bind = d;
      if (_bind < 0 || _bind >= trace.len) {
        $panic();
      }
      const prev_v = trace.buf[_bind];
      const k = x - y | 0;
      let prev_k;
      let _tmp$2;
      if (k === (-d | 0)) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        if (k !== d) {
          const _bind$2 = (max_d + k | 0) - 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= prev_v.len) {
            $panic();
          }
          const _tmp$4 = prev_v.buf[_bind$2];
          const _bind$3 = (max_d + k | 0) + 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= prev_v.len) {
            $panic();
          }
          _tmp$3 = _tmp$4 < prev_v.buf[_bind$3];
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      }
      if (_tmp$2) {
        prev_k = k + 1 | 0;
      } else {
        prev_k = k - 1 | 0;
      }
      const _bind$2 = max_d + prev_k | 0;
      if (_bind$2 < 0 || _bind$2 >= prev_v.len) {
        $panic();
      }
      const prev_x = prev_v.buf[_bind$2];
      const prev_y = prev_x - prev_k | 0;
      while (true) {
        if (x > prev_x && y > prev_y) {
          x = x - 1 | 0;
          y = y - 1 | 0;
          const _bind$3 = a_off + x | 0;
          if (_bind$3 < 0 || _bind$3 >= old_seq.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(rev_ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE5Equal(old_seq.buf[_bind$3]));
          continue;
        } else {
          break;
        }
      }
      if (x === prev_x) {
        y = y - 1 | 0;
        const _bind$3 = b_off + y | 0;
        if (_bind$3 < 0 || _bind$3 >= new_seq.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(rev_ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE6Insert(new_seq.buf[_bind$3]));
      } else {
        x = x - 1 | 0;
        const _bind$3 = a_off + x | 0;
        if (_bind$3 < 0 || _bind$3 >= old_seq.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(rev_ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE6Delete(old_seq.buf[_bind$3]));
      }
      d = d - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (x > 0 && y > 0) {
      x = x - 1 | 0;
      y = y - 1 | 0;
      const _bind = a_off + x | 0;
      if (_bind < 0 || _bind >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(rev_ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE5Equal(old_seq.buf[_bind]));
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array3revGUiiEE(rev_ops);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__coreGsE(old_seq, a_off, n, new_seq, b_off, m) {
  const max_d = n + m | 0;
  const v_len = (Math.imul(2, max_d) | 0) + 1 | 0;
  const v = _M0MPC15array5Array4makeGiE(v_len, 0);
  const trace = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  let final_d = 0;
  let found = false;
  let _tmp = 0;
  while (true) {
    const d = _tmp;
    if (d <= max_d && !found) {
      _M0MPC15array5Array4pushGUiiEE(trace, _M0MPC15array5Array4copyGiE(v));
      let k = -d | 0;
      while (true) {
        if (k <= d) {
          let x;
          let _tmp$2;
          if (k === (-d | 0)) {
            _tmp$2 = true;
          } else {
            let _tmp$3;
            if (k !== d) {
              const _bind = (max_d + k | 0) - 1 | 0;
              if (_bind < 0 || _bind >= v.len) {
                $panic();
              }
              const _tmp$4 = v.buf[_bind];
              const _bind$2 = (max_d + k | 0) + 1 | 0;
              if (_bind$2 < 0 || _bind$2 >= v.len) {
                $panic();
              }
              _tmp$3 = _tmp$4 < v.buf[_bind$2];
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          }
          if (_tmp$2) {
            const _bind = (max_d + k | 0) + 1 | 0;
            if (_bind < 0 || _bind >= v.len) {
              $panic();
            }
            x = v.buf[_bind];
          } else {
            const _bind = (max_d + k | 0) - 1 | 0;
            if (_bind < 0 || _bind >= v.len) {
              $panic();
            }
            x = v.buf[_bind] + 1 | 0;
          }
          let y = x - k | 0;
          while (true) {
            let _tmp$3;
            if (x < n) {
              let _tmp$4;
              if (y < m) {
                const _bind = a_off + x | 0;
                if (_bind < 0 || _bind >= old_seq.len) {
                  $panic();
                }
                const _tmp$5 = old_seq.buf[_bind];
                const _bind$2 = b_off + y | 0;
                if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
                  $panic();
                }
                _tmp$4 = _tmp$5 === new_seq.buf[_bind$2];
              } else {
                _tmp$4 = false;
              }
              _tmp$3 = _tmp$4;
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              x = x + 1 | 0;
              y = y + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind = max_d + k | 0;
          const _bind$2 = x;
          if (_bind < 0 || _bind >= v.len) {
            $panic();
          }
          v.buf[_bind] = _bind$2;
          if (x >= n && y >= m) {
            final_d = d;
            found = true;
            break;
          }
          k = k + 2 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = d + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rev_ops = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsEE([], 0);
  let x = n;
  let y = m;
  let d = final_d;
  while (true) {
    if (d > 0) {
      const _bind = d;
      if (_bind < 0 || _bind >= trace.len) {
        $panic();
      }
      const prev_v = trace.buf[_bind];
      const k = x - y | 0;
      let prev_k;
      let _tmp$2;
      if (k === (-d | 0)) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        if (k !== d) {
          const _bind$2 = (max_d + k | 0) - 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= prev_v.len) {
            $panic();
          }
          const _tmp$4 = prev_v.buf[_bind$2];
          const _bind$3 = (max_d + k | 0) + 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= prev_v.len) {
            $panic();
          }
          _tmp$3 = _tmp$4 < prev_v.buf[_bind$3];
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      }
      if (_tmp$2) {
        prev_k = k + 1 | 0;
      } else {
        prev_k = k - 1 | 0;
      }
      const _bind$2 = max_d + prev_k | 0;
      if (_bind$2 < 0 || _bind$2 >= prev_v.len) {
        $panic();
      }
      const prev_x = prev_v.buf[_bind$2];
      const prev_y = prev_x - prev_k | 0;
      while (true) {
        if (x > prev_x && y > prev_y) {
          x = x - 1 | 0;
          y = y - 1 | 0;
          const _bind$3 = a_off + x | 0;
          if (_bind$3 < 0 || _bind$3 >= old_seq.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(rev_ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[_bind$3]));
          continue;
        } else {
          break;
        }
      }
      if (x === prev_x) {
        y = y - 1 | 0;
        const _bind$3 = b_off + y | 0;
        if (_bind$3 < 0 || _bind$3 >= new_seq.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(rev_ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Insert(new_seq.buf[_bind$3]));
      } else {
        x = x - 1 | 0;
        const _bind$3 = a_off + x | 0;
        if (_bind$3 < 0 || _bind$3 >= old_seq.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(rev_ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Delete(old_seq.buf[_bind$3]));
      }
      d = d - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (x > 0 && y > 0) {
      x = x - 1 | 0;
      y = y - 1 | 0;
      const _bind = a_off + x | 0;
      if (_bind < 0 || _bind >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(rev_ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[_bind]));
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array3revGUiiEE(rev_ops);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGRPC14json4JsonE(old_seq, new_seq) {
  const n_total = old_seq.len;
  const m_total = new_seq.len;
  let prefix = 0;
  while (true) {
    let _tmp;
    if (prefix < n_total) {
      let _tmp$2;
      if (prefix < m_total) {
        const _bind = prefix;
        if (_bind < 0 || _bind >= old_seq.len) {
          $panic();
        }
        const _tmp$3 = old_seq.buf[_bind];
        const _bind$2 = prefix;
        if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
          $panic();
        }
        _tmp$2 = _M0IPC14json4JsonPB2Eq5equal(_tmp$3, new_seq.buf[_bind$2]);
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      prefix = prefix + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let suffix = 0;
  while (true) {
    let _tmp;
    if (suffix < (n_total - prefix | 0)) {
      let _tmp$2;
      if (suffix < (m_total - prefix | 0)) {
        const _bind = (n_total - 1 | 0) - suffix | 0;
        if (_bind < 0 || _bind >= old_seq.len) {
          $panic();
        }
        const _tmp$3 = old_seq.buf[_bind];
        const _bind$2 = (m_total - 1 | 0) - suffix | 0;
        if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
          $panic();
        }
        _tmp$2 = _M0IPC14json4JsonPB2Eq5equal(_tmp$3, new_seq.buf[_bind$2]);
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      suffix = suffix + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const a_start = prefix;
  const a_end = n_total - suffix | 0;
  const b_start = prefix;
  const b_end = m_total - suffix | 0;
  const n = a_end - a_start | 0;
  const m = b_end - b_start | 0;
  const result = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonEE([], 0);
  const _bind = prefix;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(result, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE5Equal(old_seq.buf[i]));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (n === 0) {
    let _tmp$2 = b_start;
    while (true) {
      const j = _tmp$2;
      if (j < b_end) {
        if (j < 0 || j >= new_seq.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(result, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE6Insert(new_seq.buf[j]));
        _tmp$2 = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (m === 0) {
      let _tmp$2 = a_start;
      while (true) {
        const i = _tmp$2;
        if (i < a_end) {
          if (i < 0 || i >= old_seq.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(result, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE6Delete(old_seq.buf[i]));
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const mid_ops = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__coreGRPC14json4JsonE(old_seq, a_start, n, new_seq, b_start, m);
      const _bind$2 = mid_ops.len;
      const _bind$3 = mid_ops.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const op = _bind$3[_];
          _M0MPC15array5Array4pushGUiiEE(result, op);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  const _bind$2 = n_total - suffix | 0;
  let _tmp$2 = _bind$2;
  while (true) {
    const i = _tmp$2;
    if (i < n_total) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(result, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGRPC14json4JsonE5Equal(old_seq.buf[i]));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGsE(old_seq, new_seq) {
  const n_total = old_seq.len;
  const m_total = new_seq.len;
  let prefix = 0;
  while (true) {
    let _tmp;
    if (prefix < n_total) {
      let _tmp$2;
      if (prefix < m_total) {
        const _bind = prefix;
        if (_bind < 0 || _bind >= old_seq.len) {
          $panic();
        }
        const _tmp$3 = old_seq.buf[_bind];
        const _bind$2 = prefix;
        if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
          $panic();
        }
        _tmp$2 = _tmp$3 === new_seq.buf[_bind$2];
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      prefix = prefix + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let suffix = 0;
  while (true) {
    let _tmp;
    if (suffix < (n_total - prefix | 0)) {
      let _tmp$2;
      if (suffix < (m_total - prefix | 0)) {
        const _bind = (n_total - 1 | 0) - suffix | 0;
        if (_bind < 0 || _bind >= old_seq.len) {
          $panic();
        }
        const _tmp$3 = old_seq.buf[_bind];
        const _bind$2 = (m_total - 1 | 0) - suffix | 0;
        if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
          $panic();
        }
        _tmp$2 = _tmp$3 === new_seq.buf[_bind$2];
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      suffix = suffix + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const a_start = prefix;
  const a_end = n_total - suffix | 0;
  const b_start = prefix;
  const b_end = m_total - suffix | 0;
  const n = a_end - a_start | 0;
  const m = b_end - b_start | 0;
  const result = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsEE([], 0);
  const _bind = prefix;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(result, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[i]));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (n === 0) {
    let _tmp$2 = b_start;
    while (true) {
      const j = _tmp$2;
      if (j < b_end) {
        if (j < 0 || j >= new_seq.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(result, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Insert(new_seq.buf[j]));
        _tmp$2 = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (m === 0) {
      let _tmp$2 = a_start;
      while (true) {
        const i = _tmp$2;
        if (i < a_end) {
          if (i < 0 || i >= old_seq.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(result, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Delete(old_seq.buf[i]));
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const mid_ops = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__coreGsE(old_seq, a_start, n, new_seq, b_start, m);
      const _bind$2 = mid_ops.len;
      const _bind$3 = mid_ops.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const op = _bind$3[_];
          _M0MPC15array5Array4pushGUiiEE(result, op);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  const _bind$2 = n_total - suffix | 0;
  let _tmp$2 = _bind$2;
  while (true) {
    const i = _tmp$2;
    if (i < n_total) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(result, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[i]));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff15patience__rangeGsE(old_seq, a_lo, a_hi, new_seq, b_lo, b_hi, out) {
  let lo_a = a_lo;
  let lo_b = b_lo;
  while (true) {
    let _tmp;
    if (lo_a < a_hi) {
      let _tmp$2;
      if (lo_b < b_hi) {
        const _bind = lo_a;
        if (_bind < 0 || _bind >= old_seq.len) {
          $panic();
        }
        const _tmp$3 = old_seq.buf[_bind];
        const _bind$2 = lo_b;
        if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
          $panic();
        }
        _tmp$2 = _tmp$3 === new_seq.buf[_bind$2];
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _bind = lo_a;
      if (_bind < 0 || _bind >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[_bind]));
      lo_a = lo_a + 1 | 0;
      lo_b = lo_b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let hi_a = a_hi;
  let hi_b = b_hi;
  while (true) {
    let _tmp;
    if (hi_a > lo_a) {
      let _tmp$2;
      if (hi_b > lo_b) {
        const _bind = hi_a - 1 | 0;
        if (_bind < 0 || _bind >= old_seq.len) {
          $panic();
        }
        const _tmp$3 = old_seq.buf[_bind];
        const _bind$2 = hi_b - 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
          $panic();
        }
        _tmp$2 = _tmp$3 === new_seq.buf[_bind$2];
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      hi_a = hi_a - 1 | 0;
      hi_b = hi_b - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (lo_a === hi_a) {
    const _bind = lo_b;
    const _bind$2 = hi_b;
    let _tmp = _bind;
    while (true) {
      const j = _tmp;
      if (j < _bind$2) {
        if (j < 0 || j >= new_seq.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Insert(new_seq.buf[j]));
        _tmp = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (lo_b === hi_b) {
      const _bind = lo_a;
      const _bind$2 = hi_a;
      let _tmp = _bind;
      while (true) {
        const i = _tmp;
        if (i < _bind$2) {
          if (i < 0 || i >= old_seq.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Delete(old_seq.buf[i]));
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const anchors = _M0FP322shenglinz635_2dnetizen9moonmerge4diff26find__unique__lis__anchorsGsE(old_seq, lo_a, hi_a, new_seq, lo_b, hi_b);
      if (anchors.len === 0) {
        const sub_a = new _M0TPB5ArrayGsE([], 0);
        const _bind = lo_a;
        const _bind$2 = hi_a;
        let _tmp = _bind;
        while (true) {
          const i = _tmp;
          if (i < _bind$2) {
            if (i < 0 || i >= old_seq.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUiiEE(sub_a, old_seq.buf[i]);
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const sub_b = new _M0TPB5ArrayGsE([], 0);
        const _bind$3 = lo_b;
        const _bind$4 = hi_b;
        let _tmp$2 = _bind$3;
        while (true) {
          const j = _tmp$2;
          if (j < _bind$4) {
            if (j < 0 || j >= new_seq.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUiiEE(sub_b, new_seq.buf[j]);
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const fallback = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGsE(sub_a, sub_b);
        const _bind$5 = fallback.len;
        const _bind$6 = fallback.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$5) {
            const op = _bind$6[_];
            _M0MPC15array5Array4pushGUiiEE(out, op);
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        let prev_a = lo_a;
        let prev_b = lo_b;
        const _bind = anchors.len;
        const _bind$2 = anchors.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind) {
            const anchor = _bind$2[_];
            const _ai = anchor._0;
            const _bi = anchor._1;
            _M0FP322shenglinz635_2dnetizen9moonmerge4diff15patience__rangeGsE(old_seq, prev_a, _ai, new_seq, prev_b, _bi, out);
            if (_ai < 0 || _ai >= old_seq.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[_ai]));
            prev_a = _ai + 1 | 0;
            prev_b = _bi + 1 | 0;
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP322shenglinz635_2dnetizen9moonmerge4diff15patience__rangeGsE(old_seq, prev_a, hi_a, new_seq, prev_b, hi_b, out);
      }
    }
  }
  const _bind = hi_a;
  let _tmp = _bind;
  while (true) {
    const i = _tmp;
    if (i < a_hi) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[i]));
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff14patience__diffGsE(old_seq, new_seq) {
  const result = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsEE([], 0);
  _M0FP322shenglinz635_2dnetizen9moonmerge4diff15patience__rangeGsE(old_seq, 0, old_seq.len, new_seq, 0, new_seq.len, result);
  return result;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff23find__histogram__anchorGsE(old_seq, a_lo, a_hi, new_seq, b_lo, b_hi) {
  const _bind = [];
  const positions = _M0MPB3Map3MapGsRPB5ArrayGiEE(new _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(_bind, 0, 0), a_hi - a_lo | 0);
  const _bind$2 = [];
  const counts = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$2, 0, 0), a_hi - a_lo | 0);
  let _tmp = a_lo;
  while (true) {
    const i = _tmp;
    if (i < a_hi) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      const item = old_seq.buf[i];
      const _bind$3 = _M0MPB3Map3getGsiE(counts, item);
      let cnt;
      if (_bind$3 === undefined) {
        cnt = 1;
      } else {
        const _Some = _bind$3;
        const _c = _Some;
        cnt = _c + 1 | 0;
      }
      _M0MPB3Map3setGsiE(counts, item, cnt);
      if (cnt <= 64) {
        const _bind$4 = _M0MPB3Map3getGsRPB5ArrayGiEE(positions, item);
        if (_bind$4 === undefined) {
          _M0MPB3Map3setGsRPB5ArrayGiEE(positions, item, new _M0TPB5ArrayGiE([i], 1));
        } else {
          const _Some = _bind$4;
          const _arr = _Some;
          _M0MPC15array5Array4pushGiE(_arr, i);
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let has_best = false;
  let best_a = 0;
  let best_b = 0;
  let best_len = 0;
  let best_cnt = 65;
  let b_idx = b_lo;
  while (true) {
    if (b_idx < b_hi) {
      const _bind$3 = b_idx;
      if (_bind$3 < 0 || _bind$3 >= new_seq.len) {
        $panic();
      }
      const item = new_seq.buf[_bind$3];
      const _bind$4 = _M0MPB3Map3getGsiE(counts, item);
      let cnt;
      if (_bind$4 === undefined) {
        cnt = 66;
      } else {
        const _Some = _bind$4;
        cnt = _Some;
      }
      if (cnt > best_cnt || cnt > 64) {
        b_idx = b_idx + 1 | 0;
        continue;
      }
      let next_b = b_idx + 1 | 0;
      const _bind$5 = _M0MPB3Map3getGsRPB5ArrayGiEE(positions, item);
      if (_bind$5 === undefined) {
      } else {
        const _Some = _bind$5;
        const _occ_list = _Some;
        const _bind$6 = _occ_list.len;
        const _bind$7 = _occ_list.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$6) {
            const occ = _bind$7[_];
            let a_s = occ;
            let b_s = b_idx;
            while (true) {
              let _tmp$3;
              if (a_s > a_lo) {
                let _tmp$4;
                if (b_s > b_lo) {
                  const _bind$8 = a_s - 1 | 0;
                  if (_bind$8 < 0 || _bind$8 >= old_seq.len) {
                    $panic();
                  }
                  const _tmp$5 = old_seq.buf[_bind$8];
                  const _bind$9 = b_s - 1 | 0;
                  if (_bind$9 < 0 || _bind$9 >= new_seq.len) {
                    $panic();
                  }
                  _tmp$4 = _tmp$5 === new_seq.buf[_bind$9];
                } else {
                  _tmp$4 = false;
                }
                _tmp$3 = _tmp$4;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                a_s = a_s - 1 | 0;
                b_s = b_s - 1 | 0;
                continue;
              } else {
                break;
              }
            }
            let a_e = occ + 1 | 0;
            let b_e = b_idx + 1 | 0;
            while (true) {
              let _tmp$3;
              if (a_e < a_hi) {
                let _tmp$4;
                if (b_e < b_hi) {
                  const _bind$8 = a_e;
                  if (_bind$8 < 0 || _bind$8 >= old_seq.len) {
                    $panic();
                  }
                  const _tmp$5 = old_seq.buf[_bind$8];
                  const _bind$9 = b_e;
                  if (_bind$9 < 0 || _bind$9 >= new_seq.len) {
                    $panic();
                  }
                  _tmp$4 = _tmp$5 === new_seq.buf[_bind$9];
                } else {
                  _tmp$4 = false;
                }
                _tmp$3 = _tmp$4;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                a_e = a_e + 1 | 0;
                b_e = b_e + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if (b_e > next_b) {
              next_b = b_e;
            }
            const len = a_e - a_s | 0;
            let region_min_cnt = cnt;
            const _bind$8 = a_s;
            const _bind$9 = a_e;
            let _tmp$3 = _bind$8;
            while (true) {
              const k = _tmp$3;
              if (k < _bind$9) {
                if (k < 0 || k >= old_seq.len) {
                  $panic();
                }
                const _bind$10 = _M0MPB3Map3getGsiE(counts, old_seq.buf[k]);
                if (_bind$10 === undefined) {
                } else {
                  const _Some$2 = _bind$10;
                  const _c = _Some$2;
                  if (_c < region_min_cnt) {
                    region_min_cnt = _c;
                  }
                }
                _tmp$3 = k + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if (!has_best || (region_min_cnt < best_cnt || region_min_cnt === best_cnt && len > best_len)) {
              has_best = true;
              best_a = a_s;
              best_b = b_s;
              best_len = len;
              best_cnt = region_min_cnt;
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      b_idx = next_b;
      continue;
    } else {
      break;
    }
  }
  return has_best ? { _0: best_a, _1: best_b, _2: best_len } : undefined;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff16histogram__rangeGsE(old_seq, a_lo, a_hi, new_seq, b_lo, b_hi, out) {
  let lo_a = a_lo;
  let lo_b = b_lo;
  while (true) {
    let _tmp;
    if (lo_a < a_hi) {
      let _tmp$2;
      if (lo_b < b_hi) {
        const _bind = lo_a;
        if (_bind < 0 || _bind >= old_seq.len) {
          $panic();
        }
        const _tmp$3 = old_seq.buf[_bind];
        const _bind$2 = lo_b;
        if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
          $panic();
        }
        _tmp$2 = _tmp$3 === new_seq.buf[_bind$2];
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _bind = lo_a;
      if (_bind < 0 || _bind >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[_bind]));
      lo_a = lo_a + 1 | 0;
      lo_b = lo_b + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let hi_a = a_hi;
  let hi_b = b_hi;
  while (true) {
    let _tmp;
    if (hi_a > lo_a) {
      let _tmp$2;
      if (hi_b > lo_b) {
        const _bind = hi_a - 1 | 0;
        if (_bind < 0 || _bind >= old_seq.len) {
          $panic();
        }
        const _tmp$3 = old_seq.buf[_bind];
        const _bind$2 = hi_b - 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= new_seq.len) {
          $panic();
        }
        _tmp$2 = _tmp$3 === new_seq.buf[_bind$2];
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      hi_a = hi_a - 1 | 0;
      hi_b = hi_b - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (lo_a === hi_a) {
    const _bind = lo_b;
    const _bind$2 = hi_b;
    let _tmp = _bind;
    while (true) {
      const j = _tmp;
      if (j < _bind$2) {
        if (j < 0 || j >= new_seq.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Insert(new_seq.buf[j]));
        _tmp = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (lo_b === hi_b) {
      const _bind = lo_a;
      const _bind$2 = hi_a;
      let _tmp = _bind;
      while (true) {
        const i = _tmp;
        if (i < _bind$2) {
          if (i < 0 || i >= old_seq.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE6Delete(old_seq.buf[i]));
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _bind = _M0FP322shenglinz635_2dnetizen9moonmerge4diff23find__histogram__anchorGsE(old_seq, lo_a, hi_a, new_seq, lo_b, hi_b);
      if (_bind === undefined) {
        const sub_a = new _M0TPB5ArrayGsE([], 0);
        const _bind$2 = lo_a;
        const _bind$3 = hi_a;
        let _tmp = _bind$2;
        while (true) {
          const i = _tmp;
          if (i < _bind$3) {
            if (i < 0 || i >= old_seq.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUiiEE(sub_a, old_seq.buf[i]);
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const sub_b = new _M0TPB5ArrayGsE([], 0);
        const _bind$4 = lo_b;
        const _bind$5 = hi_b;
        let _tmp$2 = _bind$4;
        while (true) {
          const j = _tmp$2;
          if (j < _bind$5) {
            if (j < 0 || j >= new_seq.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUiiEE(sub_b, new_seq.buf[j]);
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const fallback = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGsE(sub_a, sub_b);
        const _bind$6 = fallback.len;
        const _bind$7 = fallback.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$6) {
            const op = _bind$7[_];
            _M0MPC15array5Array4pushGUiiEE(out, op);
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _anchor_a = _x._0;
        const _anchor_b = _x._1;
        const _anchor_len = _x._2;
        _M0FP322shenglinz635_2dnetizen9moonmerge4diff16histogram__rangeGsE(old_seq, lo_a, _anchor_a, new_seq, lo_b, _anchor_b, out);
        let _tmp = 0;
        while (true) {
          const k = _tmp;
          if (k < _anchor_len) {
            const _bind$2 = _anchor_a + k | 0;
            if (_bind$2 < 0 || _bind$2 >= old_seq.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[_bind$2]));
            _tmp = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP322shenglinz635_2dnetizen9moonmerge4diff16histogram__rangeGsE(old_seq, _anchor_a + _anchor_len | 0, hi_a, new_seq, _anchor_b + _anchor_len | 0, hi_b, out);
      }
    }
  }
  const _bind = hi_a;
  let _tmp = _bind;
  while (true) {
    const i = _tmp;
    if (i < a_hi) {
      if (i < 0 || i >= old_seq.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsE5Equal(old_seq.buf[i]));
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff15histogram__diffGsE(old_seq, new_seq) {
  const result = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff6EditOpGsEE([], 0);
  _M0FP322shenglinz635_2dnetizen9moonmerge4diff16histogram__rangeGsE(old_seq, 0, old_seq.len, new_seq, 0, new_seq.len, result);
  return result;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff19diff__lines_2einner(old_lines, new_lines, algorithm) {
  switch (algorithm) {
    case 0: {
      return _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGsE(old_lines, new_lines);
    }
    case 1: {
      return _M0FP322shenglinz635_2dnetizen9moonmerge4diff14patience__diffGsE(old_lines, new_lines);
    }
    default: {
      return _M0FP322shenglinz635_2dnetizen9moonmerge4diff15histogram__diffGsE(old_lines, new_lines);
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(text) {
  if (text.length === 0) {
    return new _M0TP322shenglinz635_2dnetizen9moonmerge4diff9TextLines(new _M0TPB5ArrayGsE([], 0), false, 0);
  }
  const chars = _M0MPC16string6String9to__array(text);
  const n = chars.len;
  const lines = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let crlf_count = 0;
  let lf_count = 0;
  let i = 0;
  let ends_with_newline = false;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      let _tmp;
      if (ch === 13) {
        let _tmp$2;
        if ((i + 1 | 0) < n) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 10;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        crlf_count = crlf_count + 1 | 0;
        _M0MPC15array5Array4pushGUiiEE(lines, buf.val);
        buf.val = "";
        i = i + 2 | 0;
        ends_with_newline = i === n;
      } else {
        if (ch === 10) {
          lf_count = lf_count + 1 | 0;
          _M0MPC15array5Array4pushGUiiEE(lines, buf.val);
          buf.val = "";
          i = i + 1 | 0;
          ends_with_newline = i === n;
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
          i = i + 1 | 0;
          ends_with_newline = false;
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (!ends_with_newline) {
    _M0MPC15array5Array4pushGUiiEE(lines, buf.val);
  }
  const line_ending = crlf_count > 0 && crlf_count >= lf_count ? 1 : 0;
  return new _M0TP322shenglinz635_2dnetizen9moonmerge4diff9TextLines(lines, ends_with_newline, line_ending);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff18diff__text_2einner(old_text, new_text, algorithm) {
  const a = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(old_text);
  const b = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(new_text);
  return _M0FP322shenglinz635_2dnetizen9moonmerge4diff19diff__lines_2einner(a.lines, b.lines, algorithm);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff11join__lines(doc) {
  if (doc.lines.len === 0) {
    return "";
  }
  const _bind = doc.line_ending;
  let sep;
  if (_bind === 0) {
    sep = "\n";
  } else {
    sep = "\r\n";
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind$2 = doc.lines.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      if (i > 0) {
        buf.val = `${buf.val}${sep}`;
      }
      const _bind$3 = doc.lines;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const _p = _bind$3.buf[i];
      buf.val = `${buf.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (doc.has_trailing_newline) {
    buf.val = `${buf.val}${sep}`;
  }
  return buf.val;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff11diff__statsGsE(ops) {
  let equal = 0;
  let deletions = 0;
  let insertions = 0;
  const _bind = ops.len;
  const _bind$2 = ops.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const op = _bind$2[_];
      switch (op.$tag) {
        case 0: {
          equal = equal + 1 | 0;
          break;
        }
        case 1: {
          deletions = deletions + 1 | 0;
          break;
        }
        default: {
          insertions = insertions + 1 | 0;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP322shenglinz635_2dnetizen9moonmerge4diff9DiffStats(equal, deletions, insertions);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff11char__class(c) {
  return c === 32 || (c === 9 || (c === 13 || c === 10)) ? 1 : c >= 97 && c <= 122 || (c >= 65 && c <= 90 || (c >= 48 && c <= 57 || (c === 95 || c >= 128))) ? 0 : 2;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff15tokenize__words(line) {
  const chars = _M0MPC16string6String9to__array(line);
  const n = chars.len;
  if (n === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const tokens = new _M0TPB5ArrayGsE([], 0);
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const cls = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11char__class(chars.buf[_bind]);
      if (cls === 2) {
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$2]);
        _M0MPC15array5Array4pushGUiiEE(tokens, buf.val);
        i = i + 1 | 0;
      } else {
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        while (true) {
          let _tmp;
          if (i < n) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11char__class(chars.buf[_bind$2]) === cls;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$2]);
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGUiiEE(tokens, buf.val);
      }
      continue;
    } else {
      break;
    }
  }
  return tokens;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff12diff__inline(old_line, new_line) {
  const old_tokens = _M0FP322shenglinz635_2dnetizen9moonmerge4diff15tokenize__words(old_line);
  const new_tokens = _M0FP322shenglinz635_2dnetizen9moonmerge4diff15tokenize__words(new_line);
  const ops = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGsE(old_tokens, new_tokens);
  const merged = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpanE([], 0);
  const _bind = ops.len;
  const _bind$2 = ops.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const op = _bind$2[_];
      let span;
      switch (op.$tag) {
        case 0: {
          const _Equal = op;
          const _s = _Equal._0;
          span = new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan4Same(_s);
          break;
        }
        case 1: {
          const _Delete = op;
          const _s$2 = _Delete._0;
          span = new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan7Removed(_s$2);
          break;
        }
        default: {
          const _Insert = op;
          const _s$3 = _Insert._0;
          span = new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan5Added(_s$3);
        }
      }
      if (merged.len === 0) {
        _M0MPC15array5Array4pushGUiiEE(merged, span);
      } else {
        const last_idx = merged.len - 1 | 0;
        _L: {
          _L$2: {
            if (last_idx < 0 || last_idx >= merged.len) {
              $panic();
            }
            const _bind$3 = merged.buf[last_idx];
            switch (_bind$3.$tag) {
              case 0: {
                const _Same = _bind$3;
                const _a = _Same._0;
                if (span.$tag === 0) {
                  const _Same$2 = span;
                  const _b = _Same$2._0;
                  const _bind$4 = new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan4Same(`${_a}${_b}`);
                  if (last_idx < 0 || last_idx >= merged.len) {
                    $panic();
                  }
                  merged.buf[last_idx] = _bind$4;
                } else {
                  break _L$2;
                }
                break;
              }
              case 1: {
                const _Removed = _bind$3;
                const _a$2 = _Removed._0;
                if (span.$tag === 1) {
                  const _Removed$2 = span;
                  const _b = _Removed$2._0;
                  const _bind$4 = new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan7Removed(`${_a$2}${_b}`);
                  if (last_idx < 0 || last_idx >= merged.len) {
                    $panic();
                  }
                  merged.buf[last_idx] = _bind$4;
                } else {
                  break _L$2;
                }
                break;
              }
              default: {
                const _Added = _bind$3;
                const _a$3 = _Added._0;
                if (span.$tag === 2) {
                  const _Added$2 = span;
                  const _b = _Added$2._0;
                  const _bind$4 = new _M0DTP322shenglinz635_2dnetizen9moonmerge4diff10InlineSpan5Added(`${_a$3}${_b}`);
                  if (last_idx < 0 || last_idx >= merged.len) {
                    $panic();
                  }
                  merged.buf[last_idx] = _bind$4;
                } else {
                  break _L$2;
                }
              }
            }
            break _L;
          }
          _M0MPC15array5Array4pushGUiiEE(merged, span);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return merged;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge4diff22format__inline__markup(spans) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = spans.len;
  const _bind$2 = spans.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const span = _bind$2[_];
      switch (span.$tag) {
        case 0: {
          const _Same = span;
          const _s = _Same._0;
          buf.val = `${buf.val}${_s}`;
          break;
        }
        case 1: {
          const _Removed = span;
          const _s$2 = _Removed._0;
          const _p = "[-";
          buf.val = `${buf.val}${_p}`;
          buf.val = `${buf.val}${_s$2}`;
          const _p$2 = "-]";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _Added = span;
          const _s$3 = _Added._0;
          const _p$3 = "{+";
          buf.val = `${buf.val}${_p$3}`;
          buf.val = `${buf.val}${_s$3}`;
          const _p$4 = "+}";
          buf.val = `${buf.val}${_p$4}`;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge22escape__pointer__token(token) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(token);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const ch = _bind$3[_];
      if (ch === 126) {
        const _p = "~0";
        buf.val = `${buf.val}${_p}`;
      } else {
        if (ch === 47) {
          const _p = "~1";
          buf.val = `${buf.val}${_p}`;
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(base_path, token) {
  return `${base_path}/${_M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge22escape__pointer__token(token)}`;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(val) {
  switch (val.$tag) {
    case 0: {
      return _M0DTPC14json4Json4Null__;
    }
    case 1: {
      return _M0DTPC14json4Json4True__;
    }
    case 2: {
      return _M0DTPC14json4Json5False__;
    }
    case 3: {
      const _Number = val;
      const _n = _Number._0;
      const _repr = _Number._1;
      return new _M0DTPC14json4Json6Number(_n, _repr);
    }
    case 4: {
      const _String = val;
      const _s = _String._0;
      return new _M0DTPC14json4Json6String(_s);
    }
    case 5: {
      const _Array = val;
      const _arr = _Array._0;
      const copy = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      const _bind = _arr.len;
      const _bind$2 = _arr.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const item = _bind$2[_];
          _M0MPC15array5Array4pushGUiiEE(copy, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(item));
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC14json4Json5Array(copy);
    }
    default: {
      const _Object = val;
      const _map = _Object._0;
      const _bind$3 = [];
      const copy$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 0), _map.size);
      const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_map);
      while (true) {
        const _bind$4 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
        if (_bind$4 === undefined) {
          break;
        } else {
          const _Some = _bind$4;
          const _x = _Some;
          const _k = _x._0;
          const _v = _x._1;
          _M0MPB3Map3setGsRPC14json4JsonE(copy$2, _k, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_v));
          continue;
        }
      }
      return new _M0DTPC14json4Json6Object(copy$2);
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge12sorted__keys(map) {
  const keys = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(map);
  while (true) {
    const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _k = _x._0;
      _M0MPC15array5Array4pushGUiiEE(keys, _k);
      continue;
    }
  }
  _M0MPC15array5Array4sortGsE(keys);
  return keys;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge15diff__json__rec(path, old_val, new_val, ops) {
  if (_M0IPC14json4JsonPB2Eq5equal(old_val, new_val)) {
    return undefined;
  }
  _L: {
    switch (old_val.$tag) {
      case 6: {
        const _Object = old_val;
        const _old_map = _Object._0;
        if (new_val.$tag === 6) {
          const _Object$2 = new_val;
          const _new_map = _Object$2._0;
          const old_keys = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge12sorted__keys(_old_map);
          const _bind = old_keys.len;
          const _bind$2 = old_keys.buf;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind) {
              const k = _bind$2[_];
              const child_path = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, k);
              const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(_new_map, k);
              if (_bind$3 === undefined) {
                _M0MPC15array5Array4pushGUiiEE(ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp6Remove(child_path));
              } else {
                const _Some = _bind$3;
                const _nv = _Some;
                const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(_old_map, k);
                if (_bind$4 === undefined) {
                } else {
                  const _Some$2 = _bind$4;
                  const _ov = _Some$2;
                  _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge15diff__json__rec(child_path, _ov, _nv, ops);
                }
              }
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const new_keys = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge12sorted__keys(_new_map);
          const _bind$3 = new_keys.len;
          const _bind$4 = new_keys.buf;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$3) {
              const k = _bind$4[_];
              const _bind$5 = _M0MPB3Map3getGsRPC14json4JsonE(_old_map, k);
              if (_bind$5 === undefined) {
                const _bind$6 = _M0MPB3Map3getGsRPC14json4JsonE(_new_map, k);
                if (_bind$6 === undefined) {
                } else {
                  const _Some = _bind$6;
                  const _nv = _Some;
                  _M0MPC15array5Array4pushGUiiEE(ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp3Add(_M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, k), _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_nv)));
                }
              }
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              return;
            }
          }
        } else {
          break _L;
        }
      }
      case 5: {
        const _Array = old_val;
        const _old_arr = _Array._0;
        if (new_val.$tag === 5) {
          const _Array$2 = new_val;
          const _new_arr = _Array$2._0;
          const edits = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGRPC14json4JsonE(_old_arr, _new_arr);
          let cur_idx = 0;
          let i = 0;
          while (true) {
            if (i < edits.len) {
              const _bind = i;
              if (_bind < 0 || _bind >= edits.len) {
                $panic();
              }
              const _bind$2 = edits.buf[_bind];
              switch (_bind$2.$tag) {
                case 0: {
                  cur_idx = cur_idx + 1 | 0;
                  i = i + 1 | 0;
                  break;
                }
                case 1: {
                  const _Delete = _bind$2;
                  const _ov = _Delete._0;
                  if ((i + 1 | 0) < edits.len) {
                    const _bind$3 = i + 1 | 0;
                    if (_bind$3 < 0 || _bind$3 >= edits.len) {
                      $panic();
                    }
                    const _bind$4 = edits.buf[_bind$3];
                    if (_bind$4.$tag === 2) {
                      const _Insert = _bind$4;
                      const _nv = _Insert._0;
                      _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge15diff__json__rec(_M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, _M0MPC13int3Int18to__string_2einner(cur_idx, 10)), _ov, _nv, ops);
                      cur_idx = cur_idx + 1 | 0;
                      i = i + 2 | 0;
                    } else {
                      _M0MPC15array5Array4pushGUiiEE(ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp6Remove(_M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, _M0MPC13int3Int18to__string_2einner(cur_idx, 10))));
                      i = i + 1 | 0;
                    }
                  } else {
                    _M0MPC15array5Array4pushGUiiEE(ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp6Remove(_M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, _M0MPC13int3Int18to__string_2einner(cur_idx, 10))));
                    i = i + 1 | 0;
                  }
                  break;
                }
                default: {
                  const _Insert = _bind$2;
                  const _nv = _Insert._0;
                  _M0MPC15array5Array4pushGUiiEE(ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp3Add(_M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, _M0MPC13int3Int18to__string_2einner(cur_idx, 10)), _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_nv)));
                  cur_idx = cur_idx + 1 | 0;
                  i = i + 1 | 0;
                }
              }
              continue;
            } else {
              return;
            }
          }
        } else {
          break _L;
        }
      }
      default: {
        break _L;
      }
    }
  }
  _M0MPC15array5Array4pushGUiiEE(ops, new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOp7Replace(path, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(new_val)));
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge10diff__json(old_doc, new_doc) {
  const ops = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge11JsonPatchOpE([], 0);
  _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge15diff__json__rec("", old_doc, new_doc, ops);
  return ops;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge20patch__ops__to__json(ops) {
  const arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind = ops.len;
  const _bind$2 = ops.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const op = _bind$2[_];
      const _bind$3 = [];
      const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge20patch__ops__to__jsonN6constrS3188);
      switch (op.$tag) {
        case 0: {
          const _Add = op;
          const _path = _Add._0;
          const _value = _Add._1;
          const _p = "add";
          _M0MPB3Map3setGsRPC14json4JsonE(m, "op", new _M0DTPC14json4Json6String(_p));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "path", new _M0DTPC14json4Json6String(_path));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "value", _value);
          break;
        }
        case 1: {
          const _Remove = op;
          const _path$2 = _Remove._0;
          const _p$2 = "remove";
          _M0MPB3Map3setGsRPC14json4JsonE(m, "op", new _M0DTPC14json4Json6String(_p$2));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "path", new _M0DTPC14json4Json6String(_path$2));
          break;
        }
        case 2: {
          const _Replace = op;
          const _path$3 = _Replace._0;
          const _value$2 = _Replace._1;
          const _p$3 = "replace";
          _M0MPB3Map3setGsRPC14json4JsonE(m, "op", new _M0DTPC14json4Json6String(_p$3));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "path", new _M0DTPC14json4Json6String(_path$3));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "value", _value$2);
          break;
        }
        case 3: {
          const _Move = op;
          const _from = _Move._0;
          const _path$4 = _Move._1;
          const _p$4 = "move";
          _M0MPB3Map3setGsRPC14json4JsonE(m, "op", new _M0DTPC14json4Json6String(_p$4));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "from", new _M0DTPC14json4Json6String(_from));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "path", new _M0DTPC14json4Json6String(_path$4));
          break;
        }
        case 4: {
          const _Copy = op;
          const _from$2 = _Copy._0;
          const _path$5 = _Copy._1;
          const _p$5 = "copy";
          _M0MPB3Map3setGsRPC14json4JsonE(m, "op", new _M0DTPC14json4Json6String(_p$5));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "from", new _M0DTPC14json4Json6String(_from$2));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "path", new _M0DTPC14json4Json6String(_path$5));
          break;
        }
        default: {
          const _Test = op;
          const _path$6 = _Test._0;
          const _value$3 = _Test._1;
          const _p$6 = "test";
          _M0MPB3Map3setGsRPC14json4JsonE(m, "op", new _M0DTPC14json4Json6String(_p$6));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "path", new _M0DTPC14json4Json6String(_path$6));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "value", _value$3);
        }
      }
      _M0MPC15array5Array4pushGUiiEE(arr, new _M0DTPC14json4Json6Object(m));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(arr);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge21pick__conflict__value(base, ours, theirs, policy) {
  switch (policy) {
    case 0: {
      return ours;
    }
    case 1: {
      return theirs;
    }
    default: {
      return base;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge19merge3__json__array(path, base, ours, theirs, policy, conflicts) {
  const ops_a = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGRPC14json4JsonE(base, ours);
  const ops_b = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11myers__diffGRPC14json4JsonE(base, theirs);
  const match_a = _M0MPC15array5Array4makeGiE(base.len, -1);
  let bi = 0;
  let si = 0;
  const _bind = ops_a.len;
  const _bind$2 = ops_a.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const op = _bind$2[_];
      switch (op.$tag) {
        case 0: {
          const _bind$3 = bi;
          const _bind$4 = si;
          if (_bind$3 < 0 || _bind$3 >= match_a.len) {
            $panic();
          }
          match_a.buf[_bind$3] = _bind$4;
          bi = bi + 1 | 0;
          si = si + 1 | 0;
          break;
        }
        case 1: {
          bi = bi + 1 | 0;
          break;
        }
        default: {
          si = si + 1 | 0;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const match_b = _M0MPC15array5Array4makeGiE(base.len, -1);
  bi = 0;
  si = 0;
  const _bind$3 = ops_b.len;
  const _bind$4 = ops_b.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const op = _bind$4[_];
      switch (op.$tag) {
        case 0: {
          const _bind$5 = bi;
          const _bind$6 = si;
          if (_bind$5 < 0 || _bind$5 >= match_b.len) {
            $panic();
          }
          match_b.buf[_bind$5] = _bind$6;
          bi = bi + 1 | 0;
          si = si + 1 | 0;
          break;
        }
        case 1: {
          bi = bi + 1 | 0;
          break;
        }
        default: {
          si = si + 1 | 0;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const b_len = base.len;
  const a_len = ours.len;
  const t_len = theirs.len;
  let b_cur = 0;
  let a_cur = 0;
  let t_cur = 0;
  while (true) {
    if (b_cur < b_len || (a_cur < a_len || t_cur < t_len)) {
      let _tmp$3;
      if (b_cur < b_len) {
        let _tmp$4;
        const _bind$5 = b_cur;
        if (_bind$5 < 0 || _bind$5 >= match_a.len) {
          $panic();
        }
        if (match_a.buf[_bind$5] === a_cur) {
          const _bind$6 = b_cur;
          if (_bind$6 < 0 || _bind$6 >= match_b.len) {
            $panic();
          }
          _tmp$4 = match_b.buf[_bind$6] === t_cur;
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        const _bind$5 = b_cur;
        if (_bind$5 < 0 || _bind$5 >= base.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUiiEE(out, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(base.buf[_bind$5]));
        b_cur = b_cur + 1 | 0;
        a_cur = a_cur + 1 | 0;
        t_cur = t_cur + 1 | 0;
        continue;
      }
      let next_b = b_len;
      let next_a = a_len;
      let next_t = t_len;
      let scan = b_cur;
      while (true) {
        if (scan < b_len) {
          const _bind$5 = scan;
          if (_bind$5 < 0 || _bind$5 >= match_a.len) {
            $panic();
          }
          const ma = match_a.buf[_bind$5];
          const _bind$6 = scan;
          if (_bind$6 < 0 || _bind$6 >= match_b.len) {
            $panic();
          }
          const mb = match_b.buf[_bind$6];
          if (ma >= a_cur && mb >= t_cur) {
            next_b = scan;
            next_a = ma;
            next_t = mb;
            break;
          }
          scan = scan + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const b_slice = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      const _bind$5 = b_cur;
      const _bind$6 = next_b;
      let _tmp$4 = _bind$5;
      while (true) {
        const i = _tmp$4;
        if (i < _bind$6) {
          if (i < 0 || i >= base.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(b_slice, base.buf[i]);
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const a_slice = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      const _bind$7 = a_cur;
      const _bind$8 = next_a;
      let _tmp$5 = _bind$7;
      while (true) {
        const i = _tmp$5;
        if (i < _bind$8) {
          if (i < 0 || i >= ours.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(a_slice, ours.buf[i]);
          _tmp$5 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const t_slice = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      const _bind$9 = t_cur;
      const _bind$10 = next_t;
      let _tmp$6 = _bind$9;
      while (true) {
        const i = _tmp$6;
        if (i < _bind$10) {
          if (i < 0 || i >= theirs.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUiiEE(t_slice, theirs.buf[i]);
          _tmp$6 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(a_slice, b_slice)) {
        const _bind$11 = t_slice.len;
        const _bind$12 = t_slice.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$11) {
            const x = _bind$12[_];
            _M0MPC15array5Array4pushGUiiEE(out, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(x));
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        if (_M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(t_slice, b_slice) || _M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(a_slice, t_slice)) {
          const _bind$11 = a_slice.len;
          const _bind$12 = a_slice.buf;
          let _tmp$7 = 0;
          while (true) {
            const _ = _tmp$7;
            if (_ < _bind$11) {
              const x = _bind$12[_];
              _M0MPC15array5Array4pushGUiiEE(out, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(x));
              _tmp$7 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        } else {
          if (b_slice.len === 1 && (a_slice.len === 1 && t_slice.len === 1)) {
            const elem_path = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, _M0MPC13int3Int18to__string_2einner(out.len, 10));
            if (0 >= b_slice.len) {
              $panic();
            }
            const _tmp$7 = b_slice.buf[0];
            if (0 >= a_slice.len) {
              $panic();
            }
            const _tmp$8 = a_slice.buf[0];
            if (0 >= t_slice.len) {
              $panic();
            }
            const merged_elem = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge17merge3__json__rec(elem_path, _tmp$7, _tmp$8, t_slice.buf[0], policy, conflicts);
            _M0MPC15array5Array4pushGUiiEE(out, merged_elem);
          } else {
            const elem_path = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, _M0MPC13int3Int18to__string_2einner(out.len, 10));
            _M0MPC15array5Array4pushGUiiEE(conflicts, new _M0TP322shenglinz635_2dnetizen9moonmerge9jsonmerge12JsonConflict(elem_path, new _M0DTPC14json4Json5Array(b_slice), new _M0DTPC14json4Json5Array(a_slice), new _M0DTPC14json4Json5Array(t_slice)));
            let chosen;
            switch (policy) {
              case 0: {
                chosen = a_slice;
                break;
              }
              case 1: {
                chosen = t_slice;
                break;
              }
              default: {
                chosen = b_slice;
              }
            }
            const _bind$11 = chosen.len;
            const _bind$12 = chosen.buf;
            let _tmp$7 = 0;
            while (true) {
              const _ = _tmp$7;
              if (_ < _bind$11) {
                const x = _bind$12[_];
                _M0MPC15array5Array4pushGUiiEE(out, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(x));
                _tmp$7 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
        }
      }
      b_cur = next_b;
      a_cur = next_a;
      t_cur = next_t;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge17merge3__json__rec(path, base, ours, theirs, policy, conflicts) {
  if (_M0IPC14json4JsonPB2Eq5equal(ours, base)) {
    return _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(theirs);
  }
  if (_M0IPC14json4JsonPB2Eq5equal(theirs, base) || _M0IPC14json4JsonPB2Eq5equal(ours, theirs)) {
    return _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(ours);
  }
  _L: {
    switch (base.$tag) {
      case 6: {
        const _Object = base;
        const _b_map = _Object._0;
        if (ours.$tag === 6) {
          const _Object$2 = ours;
          const _o_map = _Object$2._0;
          if (theirs.$tag === 6) {
            const _Object$3 = theirs;
            const _t_map = _Object$3._0;
            const _bind = [];
            const key_set = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), (_b_map.size + _o_map.size | 0) + _t_map.size | 0);
            const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_b_map);
            while (true) {
              const _bind$2 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
              if (_bind$2 === undefined) {
                break;
              } else {
                const _Some = _bind$2;
                const _x = _Some;
                const _k = _x._0;
                _M0MPB3Map3setGsbE(key_set, _k, true);
                continue;
              }
            }
            const _it$2 = _M0MPB3Map5iter2GsRPC14json4JsonE(_o_map);
            while (true) {
              const _bind$2 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it$2);
              if (_bind$2 === undefined) {
                break;
              } else {
                const _Some = _bind$2;
                const _x = _Some;
                const _k = _x._0;
                _M0MPB3Map3setGsbE(key_set, _k, true);
                continue;
              }
            }
            const _it$3 = _M0MPB3Map5iter2GsRPC14json4JsonE(_t_map);
            while (true) {
              const _bind$2 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it$3);
              if (_bind$2 === undefined) {
                break;
              } else {
                const _Some = _bind$2;
                const _x = _Some;
                const _k = _x._0;
                _M0MPB3Map3setGsbE(key_set, _k, true);
                continue;
              }
            }
            const keys = new _M0TPB5ArrayGsE([], 0);
            const _it$4 = _M0MPB3Map5iter2GsbE(key_set);
            while (true) {
              const _bind$2 = _M0MPB5Iter24nextGsbE(_it$4);
              if (_bind$2 === undefined) {
                break;
              } else {
                const _Some = _bind$2;
                const _x = _Some;
                const _k = _x._0;
                _M0MPC15array5Array4pushGUiiEE(keys, _k);
                continue;
              }
            }
            _M0MPC15array5Array4sortGsE(keys);
            const _bind$2 = [];
            const out = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), keys.len);
            const _bind$3 = keys.len;
            const _bind$4 = keys.buf;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$3) {
                const k = _bind$4[_];
                const child_path = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge13join__pointer(path, k);
                const bv = _M0MPB3Map3getGsRPC14json4JsonE(_b_map, k);
                const ov = _M0MPB3Map3getGsRPC14json4JsonE(_o_map, k);
                const tv = _M0MPB3Map3getGsRPC14json4JsonE(_t_map, k);
                if (bv === undefined) {
                  if (ov === undefined) {
                    if (tv === undefined) {
                    } else {
                      const _Some = tv;
                      const _t = _Some;
                      _M0MPB3Map3setGsRPC14json4JsonE(out, k, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_t));
                    }
                  } else {
                    const _Some = ov;
                    const _o = _Some;
                    if (tv === undefined) {
                      _M0MPB3Map3setGsRPC14json4JsonE(out, k, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_o));
                    } else {
                      const _Some$2 = tv;
                      const _t = _Some$2;
                      if (_M0IPC14json4JsonPB2Eq5equal(_o, _t)) {
                        _M0MPB3Map3setGsRPC14json4JsonE(out, k, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_o));
                      } else {
                        _M0MPC15array5Array4pushGUiiEE(conflicts, new _M0TP322shenglinz635_2dnetizen9moonmerge9jsonmerge12JsonConflict(child_path, undefined, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_o), _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_t)));
                        const _bind$5 = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge21pick__conflict__value(undefined, _o, _t, policy);
                        if (_bind$5 === undefined) {
                        } else {
                          const _Some$3 = _bind$5;
                          const _v = _Some$3;
                          _M0MPB3Map3setGsRPC14json4JsonE(out, k, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_v));
                        }
                      }
                    }
                  }
                } else {
                  const _Some = bv;
                  if (ov === undefined) {
                    if (tv === undefined) {
                    } else {
                      const _b = _Some;
                      const _Some$2 = tv;
                      const _t = _Some$2;
                      if (_M0IPC14json4JsonPB2Eq5equal(_b, _t)) {
                      } else {
                        _M0MPC15array5Array4pushGUiiEE(conflicts, new _M0TP322shenglinz635_2dnetizen9moonmerge9jsonmerge12JsonConflict(child_path, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_b), undefined, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_t)));
                        const _bind$5 = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge21pick__conflict__value(_b, undefined, _t, policy);
                        if (_bind$5 === undefined) {
                        } else {
                          const _Some$3 = _bind$5;
                          const _v = _Some$3;
                          _M0MPB3Map3setGsRPC14json4JsonE(out, k, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_v));
                        }
                      }
                    }
                  } else {
                    const _b = _Some;
                    const _Some$2 = ov;
                    const _o = _Some$2;
                    if (tv === undefined) {
                      if (_M0IPC14json4JsonPB2Eq5equal(_b, _o)) {
                      } else {
                        _M0MPC15array5Array4pushGUiiEE(conflicts, new _M0TP322shenglinz635_2dnetizen9moonmerge9jsonmerge12JsonConflict(child_path, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_b), _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_o), undefined));
                        const _bind$5 = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge21pick__conflict__value(_b, _o, undefined, policy);
                        if (_bind$5 === undefined) {
                        } else {
                          const _Some$3 = _bind$5;
                          const _v = _Some$3;
                          _M0MPB3Map3setGsRPC14json4JsonE(out, k, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(_v));
                        }
                      }
                    } else {
                      const _Some$3 = tv;
                      const _t = _Some$3;
                      _M0MPB3Map3setGsRPC14json4JsonE(out, k, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge17merge3__json__rec(child_path, _b, _o, _t, policy, conflicts));
                    }
                  }
                }
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return new _M0DTPC14json4Json6Object(out);
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      }
      case 5: {
        const _Array = base;
        const _b_arr = _Array._0;
        if (ours.$tag === 5) {
          const _Array$2 = ours;
          const _o_arr = _Array$2._0;
          if (theirs.$tag === 5) {
            const _Array$3 = theirs;
            const _t_arr = _Array$3._0;
            const _p = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge19merge3__json__array(path, _b_arr, _o_arr, _t_arr, policy, conflicts);
            return new _M0DTPC14json4Json5Array(_p);
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      }
      default: {
        break _L;
      }
    }
  }
  _M0MPC15array5Array4pushGUiiEE(conflicts, new _M0TP322shenglinz635_2dnetizen9moonmerge9jsonmerge12JsonConflict(path, _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(base), _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(ours), _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(theirs)));
  switch (policy) {
    case 0: {
      return _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(ours);
    }
    case 1: {
      return _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(theirs);
    }
    default: {
      return _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge11clone__json(base);
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge20merge3__json_2einner(base, ours, theirs, policy) {
  const conflicts = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge12JsonConflictE([], 0);
  const merged = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge17merge3__json__rec("", base, ours, theirs, policy, conflicts);
  return new _M0TP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResult(merged, conflicts, conflicts.len > 0);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge25merge3__json__str_2einner(base_str, ours_str, theirs_str, policy) {
  let base;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(base_str, 0, base_str.length), 128, false, false);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        base = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResultRP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError11InvalidJson(`base: ${_M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err)}`));
  }
  let ours;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(ours_str, 0, ours_str.length), 128, false, false);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        ours = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResultRP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError11InvalidJson(`ours: ${_M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err$2)}`));
  }
  let theirs;
  let _try_err$3;
  _L$3: {
    _L$4: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(theirs_str, 0, theirs_str.length), 128, false, false);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        theirs = _ok._0;
      } else {
        const _err = _bind;
        _try_err$3 = _err._0;
        break _L$4;
      }
      break _L$3;
    }
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResultRP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchError11InvalidJson(`theirs: ${_M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(_try_err$3)}`));
  }
  return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge9jsonmerge15JsonMergeResultRP322shenglinz635_2dnetizen9moonmerge9jsonmerge14JsonPatchErrorE2Ok(_M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge20merge3__json_2einner(base, ours, theirs, policy));
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge312repeat__char(ch, count) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < count) {
      _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(line, ch, min_len) {
  const chars = _M0MPC16string6String9to__array(line);
  if (chars.len < min_len) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < min_len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] !== ch) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge318safe__marker__size(regions, requested) {
  let size = requested < 4 ? 7 : requested;
  let collision = true;
  while (true) {
    if (collision) {
      collision = false;
      const _bind = regions.len;
      const _bind$2 = regions.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const r = _bind$2[_];
          if (r.$tag === 0) {
            const _Clean = r;
            const _lines = _Clean._0;
            const _bind$3 = _lines.len;
            const _bind$4 = _lines.buf;
            let _tmp$2 = 0;
            while (true) {
              const _$2 = _tmp$2;
              if (_$2 < _bind$3) {
                const l = _bind$4[_$2];
                if (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 60, size) || (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 124, size) || (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 61, size) || _M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 62, size)))) {
                  collision = true;
                }
                _tmp$2 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            const _Conflict = r;
            const _c = _Conflict._0;
            const _bind$3 = _c.base;
            const _bind$4 = _bind$3.len;
            const _bind$5 = _bind$3.buf;
            let _tmp$2 = 0;
            while (true) {
              const _$2 = _tmp$2;
              if (_$2 < _bind$4) {
                const l = _bind$5[_$2];
                if (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 60, size) || (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 124, size) || (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 61, size) || _M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 62, size)))) {
                  collision = true;
                }
                _tmp$2 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$6 = _c.ours;
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$7) {
                const l = _bind$8[_$2];
                if (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 60, size) || (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 124, size) || (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 61, size) || _M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 62, size)))) {
                  collision = true;
                }
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$9 = _c.theirs;
            const _bind$10 = _bind$9.len;
            const _bind$11 = _bind$9.buf;
            let _tmp$4 = 0;
            while (true) {
              const _$2 = _tmp$4;
              if (_$2 < _bind$10) {
                const l = _bind$11[_$2];
                if (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 60, size) || (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 124, size) || (_M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 61, size) || _M0FP322shenglinz635_2dnetizen9moonmerge6merge328line__starts__with__repeated(l, 62, size)))) {
                  collision = true;
                }
                _tmp$4 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (collision) {
        size = size + 2 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return size;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge326render__regions__to__lines(regions, options) {
  const msize = _M0FP322shenglinz635_2dnetizen9moonmerge6merge318safe__marker__size(regions, options.marker_size);
  const open_mark = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312repeat__char(60, msize);
  const base_mark = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312repeat__char(124, msize);
  const mid_mark = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312repeat__char(61, msize);
  const close_mark = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312repeat__char(62, msize);
  const out = new _M0TPB5ArrayGsE([], 0);
  const _bind = regions.len;
  const _bind$2 = regions.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const r = _bind$2[_];
      if (r.$tag === 0) {
        const _Clean = r;
        const _lines = _Clean._0;
        const _bind$3 = _lines.len;
        const _bind$4 = _lines.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$3) {
            const l = _bind$4[_$2];
            _M0MPC15array5Array4pushGUiiEE(out, l);
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const _Conflict = r;
        const _c = _Conflict._0;
        const _bind$3 = options.policy;
        switch (_bind$3) {
          case 1: {
            const _bind$4 = _c.ours;
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$2 = 0;
            while (true) {
              const _$2 = _tmp$2;
              if (_$2 < _bind$5) {
                const l = _bind$6[_$2];
                _M0MPC15array5Array4pushGUiiEE(out, l);
                _tmp$2 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break;
          }
          case 2: {
            const _bind$7 = _c.theirs;
            const _bind$8 = _bind$7.len;
            const _bind$9 = _bind$7.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$8) {
                const l = _bind$9[_$2];
                _M0MPC15array5Array4pushGUiiEE(out, l);
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break;
          }
          case 3: {
            const _bind$10 = _c.ours;
            const _bind$11 = _bind$10.len;
            const _bind$12 = _bind$10.buf;
            let _tmp$4 = 0;
            while (true) {
              const _$2 = _tmp$4;
              if (_$2 < _bind$11) {
                const l = _bind$12[_$2];
                _M0MPC15array5Array4pushGUiiEE(out, l);
                _tmp$4 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$13 = _c.theirs;
            const _bind$14 = _bind$13.len;
            const _bind$15 = _bind$13.buf;
            let _tmp$5 = 0;
            while (true) {
              const _$2 = _tmp$5;
              if (_$2 < _bind$14) {
                const l = _bind$15[_$2];
                _M0MPC15array5Array4pushGUiiEE(out, l);
                _tmp$5 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break;
          }
          default: {
            const head = options.ours_label.length > 0 ? `${open_mark} ${options.ours_label}` : open_mark;
            _M0MPC15array5Array4pushGUiiEE(out, head);
            const _bind$16 = _c.ours;
            const _bind$17 = _bind$16.len;
            const _bind$18 = _bind$16.buf;
            let _tmp$6 = 0;
            while (true) {
              const _$2 = _tmp$6;
              if (_$2 < _bind$17) {
                const l = _bind$18[_$2];
                _M0MPC15array5Array4pushGUiiEE(out, l);
                _tmp$6 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _L: {
              _L$2: {
                const _bind$19 = options.style;
                switch (_bind$19) {
                  case 1: {
                    break _L$2;
                  }
                  case 2: {
                    break _L$2;
                  }
                }
                break _L;
              }
              const bhead = options.base_label.length > 0 ? `${base_mark} ${options.base_label}` : base_mark;
              _M0MPC15array5Array4pushGUiiEE(out, bhead);
              const _bind$19 = _c.base;
              const _bind$20 = _bind$19.len;
              const _bind$21 = _bind$19.buf;
              let _tmp$7 = 0;
              while (true) {
                const _$2 = _tmp$7;
                if (_$2 < _bind$20) {
                  const l = _bind$21[_$2];
                  _M0MPC15array5Array4pushGUiiEE(out, l);
                  _tmp$7 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
            _M0MPC15array5Array4pushGUiiEE(out, mid_mark);
            const _bind$19 = _c.theirs;
            const _bind$20 = _bind$19.len;
            const _bind$21 = _bind$19.buf;
            let _tmp$7 = 0;
            while (true) {
              const _$2 = _tmp$7;
              if (_$2 < _bind$20) {
                const l = _bind$21[_$2];
                _M0MPC15array5Array4pushGUiiEE(out, l);
                _tmp$7 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const tail = options.theirs_label.length > 0 ? `${close_mark} ${options.theirs_label}` : close_mark;
            _M0MPC15array5Array4pushGUiiEE(out, tail);
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge316is__marker__line(line, ch, min_len) {
  const chars = _M0MPC16string6String9to__array(line);
  if (chars.len < min_len) {
    return false;
  }
  let i = 0;
  while (true) {
    let _tmp;
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = chars.buf[_bind] === ch;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (i < min_len) {
    return false;
  }
  if (i === chars.len) {
    return true;
  } else {
    const _bind = i;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    return chars.buf[_bind] === 32;
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge332parse__conflict__markers_2einner(text, marker_size) {
  const doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(text);
  const lines = doc.lines;
  const regions = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionE([], 0);
  const clean_buf = new _M0TPB5ArrayGsE([], 0);
  let state = 0;
  let start_line = 0;
  let cur_ours = new _M0TPB5ArrayGsE([], 0);
  let cur_base = new _M0TPB5ArrayGsE([], 0);
  let cur_theirs = new _M0TPB5ArrayGsE([], 0);
  const _bind = lines.len;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind) {
      if (idx < 0 || idx >= lines.len) {
        $panic();
      }
      const line = lines.buf[idx];
      const line_no = idx + 1 | 0;
      if (_M0FP322shenglinz635_2dnetizen9moonmerge6merge316is__marker__line(line, 60, marker_size)) {
        if (state !== 0) {
          return new _M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError20NestedConflictMarker(line_no));
        }
        if (clean_buf.len > 0) {
          _M0MPC15array5Array4pushGUiiEE(regions, new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion5Clean(_M0MPC15array5Array4copyGsE(clean_buf)));
          _M0MPC15array5Array5clearGsE(clean_buf);
        }
        state = 1;
        start_line = line_no;
        cur_ours = new _M0TPB5ArrayGsE([], 0);
        cur_base = new _M0TPB5ArrayGsE([], 0);
        cur_theirs = new _M0TPB5ArrayGsE([], 0);
      } else {
        if (_M0FP322shenglinz635_2dnetizen9moonmerge6merge316is__marker__line(line, 124, marker_size)) {
          if (state !== 1) {
            return new _M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError16UnexpectedMarker(line_no, "|||||||"));
          }
          state = 2;
        } else {
          if (_M0FP322shenglinz635_2dnetizen9moonmerge6merge316is__marker__line(line, 61, marker_size)) {
            if (state !== 1 && state !== 2) {
              return new _M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError16UnexpectedMarker(line_no, "======="));
            }
            state = 3;
          } else {
            if (_M0FP322shenglinz635_2dnetizen9moonmerge6merge316is__marker__line(line, 62, marker_size)) {
              if (state !== 3) {
                return new _M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError16UnexpectedMarker(line_no, ">>>>>>>"));
              }
              _M0MPC15array5Array4pushGUiiEE(regions, new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion8Conflict(new _M0TP322shenglinz635_2dnetizen9moonmerge6merge313ConflictBlock(cur_base, cur_ours, cur_theirs)));
              state = 0;
            } else {
              if (state === 0) {
                _M0MPC15array5Array4pushGUiiEE(clean_buf, line);
              } else {
                if (state === 1) {
                  _M0MPC15array5Array4pushGUiiEE(cur_ours, line);
                } else {
                  if (state === 2) {
                    _M0MPC15array5Array4pushGUiiEE(cur_base, line);
                  } else {
                    _M0MPC15array5Array4pushGUiiEE(cur_theirs, line);
                  }
                }
              }
            }
          }
        }
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (state !== 0) {
    return new _M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseError16UnclosedConflict(start_line));
  }
  if (clean_buf.len > 0) {
    _M0MPC15array5Array4pushGUiiEE(regions, new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion5Clean(clean_buf));
  }
  return new _M0DTPB6ResultGRPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionERP322shenglinz635_2dnetizen9moonmerge6merge318ConflictParseErrorE2Ok(regions);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge316pick__resolution(c, choice) {
  switch (choice.$tag) {
    case 0: {
      return c.ours;
    }
    case 1: {
      return c.theirs;
    }
    case 2: {
      return c.base;
    }
    case 3: {
      const out = _M0MPC15array5Array4copyGsE(c.ours);
      const _bind = c.theirs;
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const l = _bind$3[_];
          _M0MPC15array5Array4pushGUiiEE(out, l);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return out;
    }
    case 4: {
      const out$2 = _M0MPC15array5Array4copyGsE(c.theirs);
      const _bind$4 = c.ours;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$5) {
          const l = _bind$6[_];
          _M0MPC15array5Array4pushGUiiEE(out$2, l);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return out$2;
    }
    default: {
      const _Custom = choice;
      return _Custom._0;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(regions, lines) {
  if (lines.len === 0) {
    return undefined;
  }
  if (regions.len > 0) {
    const last_idx = regions.len - 1 | 0;
    if (last_idx < 0 || last_idx >= regions.len) {
      $panic();
    }
    const _bind = regions.buf[last_idx];
    if (_bind.$tag === 0) {
      const _Clean = _bind;
      const _existing = _Clean._0;
      const _bind$2 = lines.len;
      const _bind$3 = lines.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const l = _bind$3[_];
          _M0MPC15array5Array4pushGUiiEE(_existing, l);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return undefined;
    }
  }
  _M0MPC15array5Array4pushGUiiEE(regions, new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion5Clean(_M0MPC15array5Array4copyGsE(lines)));
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge317resolve__conflict(regions, conflict_index, choice) {
  const out = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionE([], 0);
  let c_idx = 0;
  const _bind = regions.len;
  const _bind$2 = regions.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const r = _bind$2[_];
      if (r.$tag === 0) {
        const _Clean = r;
        const _lines = _Clean._0;
        _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(out, _lines);
      } else {
        const _Conflict = r;
        const _c = _Conflict._0;
        if (c_idx === conflict_index) {
          _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(out, _M0FP322shenglinz635_2dnetizen9moonmerge6merge316pick__resolution(_c, choice));
        } else {
          _M0MPC15array5Array4pushGUiiEE(out, new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion8Conflict(_c));
        }
        c_idx = c_idx + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge320build__base__matches(base_len, ops) {
  const map = _M0MPC15array5Array4makeGiE(base_len, -1);
  let bi = 0;
  let si = 0;
  const _bind = ops.len;
  const _bind$2 = ops.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const op = _bind$2[_];
      switch (op.$tag) {
        case 0: {
          const _bind$3 = bi;
          const _bind$4 = si;
          if (_bind$3 < 0 || _bind$3 >= map.len) {
            $panic();
          }
          map.buf[_bind$3] = _bind$4;
          bi = bi + 1 | 0;
          si = si + 1 | 0;
          break;
        }
        case 1: {
          bi = bi + 1 | 0;
          break;
        }
        default: {
          si = si + 1 | 0;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return map;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(arr, lo, hi) {
  const out = new _M0TPB5ArrayGsE([], 0);
  let i = lo;
  while (true) {
    if (i < hi) {
      const _bind = i;
      if (_bind < 0 || _bind >= arr.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(out, arr.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge322diff3__regions_2einner(base, ours, theirs, algorithm, minimize_zdiff3) {
  const ops_a = _M0FP322shenglinz635_2dnetizen9moonmerge4diff19diff__lines_2einner(base, ours, algorithm);
  const ops_b = _M0FP322shenglinz635_2dnetizen9moonmerge4diff19diff__lines_2einner(base, theirs, algorithm);
  const match_a = _M0FP322shenglinz635_2dnetizen9moonmerge6merge320build__base__matches(base.len, ops_a);
  const match_b = _M0FP322shenglinz635_2dnetizen9moonmerge6merge320build__base__matches(base.len, ops_b);
  const b_len = base.len;
  const a_len = ours.len;
  const t_len = theirs.len;
  const regions = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegionE([], 0);
  let b_cur = 0;
  let a_cur = 0;
  let t_cur = 0;
  while (true) {
    if (b_cur < b_len || (a_cur < a_len || t_cur < t_len)) {
      let _tmp;
      if (b_cur < b_len) {
        let _tmp$2;
        const _bind = b_cur;
        if (_bind < 0 || _bind >= match_a.len) {
          $panic();
        }
        if (match_a.buf[_bind] === a_cur) {
          const _bind$2 = b_cur;
          if (_bind$2 < 0 || _bind$2 >= match_b.len) {
            $panic();
          }
          _tmp$2 = match_b.buf[_bind$2] === t_cur;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const clean_run = new _M0TPB5ArrayGsE([], 0);
        while (true) {
          let _tmp$2;
          if (b_cur < b_len) {
            let _tmp$3;
            const _bind = b_cur;
            if (_bind < 0 || _bind >= match_a.len) {
              $panic();
            }
            if (match_a.buf[_bind] === a_cur) {
              const _bind$2 = b_cur;
              if (_bind$2 < 0 || _bind$2 >= match_b.len) {
                $panic();
              }
              _tmp$3 = match_b.buf[_bind$2] === t_cur;
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            const _bind = b_cur;
            if (_bind < 0 || _bind >= base.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUiiEE(clean_run, base.buf[_bind]);
            b_cur = b_cur + 1 | 0;
            a_cur = a_cur + 1 | 0;
            t_cur = t_cur + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(regions, clean_run);
        continue;
      }
      let next_b = b_len;
      let next_a = a_len;
      let next_t = t_len;
      let scan = b_cur;
      while (true) {
        if (scan < b_len) {
          const _bind = scan;
          if (_bind < 0 || _bind >= match_a.len) {
            $panic();
          }
          const ma = match_a.buf[_bind];
          const _bind$2 = scan;
          if (_bind$2 < 0 || _bind$2 >= match_b.len) {
            $panic();
          }
          const mb = match_b.buf[_bind$2];
          if (ma >= a_cur && mb >= t_cur) {
            next_b = scan;
            next_a = ma;
            next_t = mb;
            break;
          }
          scan = scan + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const b_slice = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(base, b_cur, next_b);
      const a_slice = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(ours, a_cur, next_a);
      const t_slice = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(theirs, t_cur, next_t);
      if (_M0IPC15array5ArrayPB2Eq5equalGsE(a_slice, b_slice)) {
        _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(regions, t_slice);
      } else {
        if (_M0IPC15array5ArrayPB2Eq5equalGsE(t_slice, b_slice)) {
          _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(regions, a_slice);
        } else {
          if (_M0IPC15array5ArrayPB2Eq5equalGsE(a_slice, t_slice)) {
            _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(regions, a_slice);
          } else {
            if (minimize_zdiff3) {
              let pre = 0;
              while (true) {
                let _tmp$2;
                if (pre < a_slice.len) {
                  let _tmp$3;
                  if (pre < t_slice.len) {
                    const _bind = pre;
                    if (_bind < 0 || _bind >= a_slice.len) {
                      $panic();
                    }
                    const _tmp$4 = a_slice.buf[_bind];
                    const _bind$2 = pre;
                    if (_bind$2 < 0 || _bind$2 >= t_slice.len) {
                      $panic();
                    }
                    _tmp$3 = _tmp$4 === t_slice.buf[_bind$2];
                  } else {
                    _tmp$3 = false;
                  }
                  _tmp$2 = _tmp$3;
                } else {
                  _tmp$2 = false;
                }
                if (_tmp$2) {
                  pre = pre + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              let suf = 0;
              while (true) {
                let _tmp$2;
                if (suf < (a_slice.len - pre | 0)) {
                  let _tmp$3;
                  if (suf < (t_slice.len - pre | 0)) {
                    const _bind = (a_slice.len - 1 | 0) - suf | 0;
                    if (_bind < 0 || _bind >= a_slice.len) {
                      $panic();
                    }
                    const _tmp$4 = a_slice.buf[_bind];
                    const _bind$2 = (t_slice.len - 1 | 0) - suf | 0;
                    if (_bind$2 < 0 || _bind$2 >= t_slice.len) {
                      $panic();
                    }
                    _tmp$3 = _tmp$4 === t_slice.buf[_bind$2];
                  } else {
                    _tmp$3 = false;
                  }
                  _tmp$2 = _tmp$3;
                } else {
                  _tmp$2 = false;
                }
                if (_tmp$2) {
                  suf = suf + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (pre > 0) {
                _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(regions, _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(a_slice, 0, pre));
              }
              let b_pre = 0;
              while (true) {
                let _tmp$2;
                if (b_pre < pre) {
                  let _tmp$3;
                  if (b_pre < b_slice.len) {
                    const _bind = b_pre;
                    if (_bind < 0 || _bind >= b_slice.len) {
                      $panic();
                    }
                    const _tmp$4 = b_slice.buf[_bind];
                    const _bind$2 = b_pre;
                    if (_bind$2 < 0 || _bind$2 >= a_slice.len) {
                      $panic();
                    }
                    _tmp$3 = _tmp$4 === a_slice.buf[_bind$2];
                  } else {
                    _tmp$3 = false;
                  }
                  _tmp$2 = _tmp$3;
                } else {
                  _tmp$2 = false;
                }
                if (_tmp$2) {
                  b_pre = b_pre + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              let b_suf = 0;
              while (true) {
                let _tmp$2;
                if (b_suf < suf) {
                  let _tmp$3;
                  if (b_suf < (b_slice.len - b_pre | 0)) {
                    const _bind = (b_slice.len - 1 | 0) - b_suf | 0;
                    if (_bind < 0 || _bind >= b_slice.len) {
                      $panic();
                    }
                    const _tmp$4 = b_slice.buf[_bind];
                    const _bind$2 = (a_slice.len - 1 | 0) - b_suf | 0;
                    if (_bind$2 < 0 || _bind$2 >= a_slice.len) {
                      $panic();
                    }
                    _tmp$3 = _tmp$4 === a_slice.buf[_bind$2];
                  } else {
                    _tmp$3 = false;
                  }
                  _tmp$2 = _tmp$3;
                } else {
                  _tmp$2 = false;
                }
                if (_tmp$2) {
                  b_suf = b_suf + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const rem_a = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(a_slice, pre, a_slice.len - suf | 0);
              const rem_t = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(t_slice, pre, t_slice.len - suf | 0);
              const rem_b = _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(b_slice, b_pre, b_slice.len - b_suf | 0);
              _M0MPC15array5Array4pushGUiiEE(regions, new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion8Conflict(new _M0TP322shenglinz635_2dnetizen9moonmerge6merge313ConflictBlock(rem_b, rem_a, rem_t)));
              if (suf > 0) {
                _M0FP322shenglinz635_2dnetizen9moonmerge6merge311push__clean(regions, _M0FP322shenglinz635_2dnetizen9moonmerge6merge312slice__array(a_slice, a_slice.len - suf | 0, a_slice.len));
              }
            } else {
              _M0MPC15array5Array4pushGUiiEE(regions, new _M0DTP322shenglinz635_2dnetizen9moonmerge6merge311MergeRegion8Conflict(new _M0TP322shenglinz635_2dnetizen9moonmerge6merge313ConflictBlock(b_slice, a_slice, t_slice)));
            }
          }
        }
      }
      b_cur = next_b;
      a_cur = next_a;
      t_cur = next_t;
      continue;
    } else {
      break;
    }
  }
  return regions;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge6merge314merge3_2einner(base_text, ours_text, theirs_text, options) {
  const base_doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(base_text);
  const ours_doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(ours_text);
  const theirs_doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(theirs_text);
  const _bind = options.style;
  let minimize;
  switch (_bind) {
    case 2: {
      minimize = true;
      break;
    }
    case 0: {
      minimize = false;
      break;
    }
    default: {
      minimize = false;
    }
  }
  const regions = _M0FP322shenglinz635_2dnetizen9moonmerge6merge322diff3__regions_2einner(base_doc.lines, ours_doc.lines, theirs_doc.lines, options.algorithm, minimize);
  let conflict_count = 0;
  const _bind$2 = regions.len;
  const _bind$3 = regions.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const r = _bind$3[_];
      if (r.$tag === 1) {
        conflict_count = conflict_count + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const has_trailing_newline = ours_doc.has_trailing_newline === base_doc.has_trailing_newline ? theirs_doc.has_trailing_newline : ours_doc.has_trailing_newline;
  const line_ending = _M0IP322shenglinz635_2dnetizen9moonmerge4diff10LineEndingPB2Eq5equal(ours_doc.line_ending, base_doc.line_ending) ? theirs_doc.line_ending : ours_doc.line_ending;
  const rendered_lines = _M0FP322shenglinz635_2dnetizen9moonmerge6merge326render__regions__to__lines(regions, options);
  const content = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11join__lines(new _M0TP322shenglinz635_2dnetizen9moonmerge4diff9TextLines(rendered_lines, rendered_lines.len === 0 ? false : has_trailing_newline, line_ending));
  return new _M0TP322shenglinz635_2dnetizen9moonmerge6merge311MergeResult(content, regions, conflict_count, conflict_count > 0);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch11parse__uint(s) {
  const chars = _M0MPC16string6String9to__array(s);
  if (chars.len === 0) {
    return undefined;
  }
  let acc = 0;
  const _bind = chars.len;
  const _bind$2 = chars.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const ch = _bind$2[_];
      if (ch < 48 || ch > 57) {
        return undefined;
      }
      acc = (Math.imul(acc, 10) | 0) + (ch - 48 | 0) | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(chars, start, end) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = start;
  while (true) {
    if (i < end && i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(s, prefix) {
  const sc = _M0MPC16string6String9to__array(s);
  const pc = _M0MPC16string6String9to__array(prefix);
  if (sc.len < pc.len) {
    return false;
  }
  const _bind = pc.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= sc.len) {
        $panic();
      }
      const _tmp$2 = sc.buf[i];
      if (i < 0 || i >= pc.len) {
        $panic();
      }
      if (_tmp$2 !== pc.buf[i]) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch13strip__prefix(s, prefix) {
  if (!_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(s, prefix)) {
    return undefined;
  }
  const sc = _M0MPC16string6String9to__array(s);
  const pc = _M0MPC16string6String9to__array(prefix);
  return _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(sc, pc.len, sc.len);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch18parse__range__spec(spec) {
  const chars = _M0MPC16string6String9to__array(spec);
  let comma = -1;
  const _bind = chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 44) {
        comma = i;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (comma < 0) {
    const _bind$2 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch11parse__uint(spec);
    if (_bind$2 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$2;
      const _start = _Some;
      return { _0: _start, _1: 1 };
    }
  } else {
    const left = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(chars, 0, comma);
    const right = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(chars, comma + 1 | 0, chars.len);
    _L: {
      const _bind$2 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch11parse__uint(left);
      const _bind$3 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch11parse__uint(right);
      if (_bind$2 === undefined) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _start = _Some;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some$2 = _bind$3;
          const _count = _Some$2;
          return { _0: _start, _1: _count };
        }
      }
    }
    return undefined;
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch19parse__hunk__header(line, line_no) {
  const _bind = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13strip__prefix(line, "@@ -");
  if (_bind === undefined) {
    return new _M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError17InvalidHunkHeader(line_no, line));
  } else {
    const _Some = _bind;
    const _rest = _Some;
    const rc = _M0MPC16string6String9to__array(_rest);
    let sp1 = -1;
    const _bind$2 = rc.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        if (i < 0 || i >= rc.len) {
          $panic();
        }
        if (rc.buf[i] === 32) {
          sp1 = i;
          break;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$2;
    if (sp1 < 0) {
      _tmp$2 = true;
    } else {
      let _tmp$3;
      if ((sp1 + 1 | 0) >= rc.len) {
        _tmp$3 = true;
      } else {
        const _bind$3 = sp1 + 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= rc.len) {
          $panic();
        }
        _tmp$3 = rc.buf[_bind$3] !== 43;
      }
      _tmp$2 = _tmp$3;
    }
    if (_tmp$2) {
      return new _M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError17InvalidHunkHeader(line_no, line));
    }
    const old_spec = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(rc, 0, sp1);
    let sp2 = -1;
    const _bind$3 = sp1 + 2 | 0;
    const _bind$4 = rc.len;
    let _tmp$3 = _bind$3;
    while (true) {
      const i = _tmp$3;
      if (i < _bind$4) {
        if (i < 0 || i >= rc.len) {
          $panic();
        }
        if (rc.buf[i] === 32) {
          sp2 = i;
          break;
        }
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$4;
    if (sp2 < 0) {
      _tmp$4 = true;
    } else {
      let _tmp$5;
      if ((sp2 + 2 | 0) >= rc.len) {
        _tmp$5 = true;
      } else {
        let _tmp$6;
        const _bind$5 = sp2 + 1 | 0;
        if (_bind$5 < 0 || _bind$5 >= rc.len) {
          $panic();
        }
        if (rc.buf[_bind$5] !== 64) {
          _tmp$6 = true;
        } else {
          const _bind$6 = sp2 + 2 | 0;
          if (_bind$6 < 0 || _bind$6 >= rc.len) {
            $panic();
          }
          _tmp$6 = rc.buf[_bind$6] !== 64;
        }
        _tmp$5 = _tmp$6;
      }
      _tmp$4 = _tmp$5;
    }
    if (_tmp$4) {
      return new _M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError17InvalidHunkHeader(line_no, line));
    }
    const new_spec = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(rc, sp1 + 2 | 0, sp2);
    const after_at = sp2 + 3 | 0;
    let section;
    let _tmp$5;
    if (after_at < rc.len) {
      if (after_at < 0 || after_at >= rc.len) {
        $panic();
      }
      _tmp$5 = rc.buf[after_at] === 32;
    } else {
      _tmp$5 = false;
    }
    if (_tmp$5) {
      section = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(rc, after_at + 1 | 0, rc.len);
    } else {
      section = after_at < rc.len ? _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(rc, after_at, rc.len) : "";
    }
    _L: {
      const _bind$5 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch18parse__range__spec(old_spec);
      const _bind$6 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch18parse__range__spec(new_spec);
      if (_bind$5 === undefined) {
        break _L;
      } else {
        const _Some$2 = _bind$5;
        const _x = _Some$2;
        const _old_start = _x._0;
        const _old_count = _x._1;
        if (_bind$6 === undefined) {
          break _L;
        } else {
          const _Some$3 = _bind$6;
          const _x$2 = _Some$3;
          const _new_start = _x$2._0;
          const _new_count = _x$2._1;
          return new _M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok({ _0: _old_start, _1: _old_count, _2: _new_start, _3: _new_count, _4: section });
        }
      }
    }
    return new _M0DTPB6ResultGUiiiisERP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError17InvalidHunkHeader(line_no, line));
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch19clean__header__path(raw) {
  const chars = _M0MPC16string6String9to__array(raw);
  const _bind = chars.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 9) {
        return _M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(chars, 0, i);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return raw;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch12parse__patch(text) {
  const doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(text);
  const lines = doc.lines;
  const n = lines.len;
  if (n === 0) {
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok(new _M0TP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatch("", "", new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch4HunkE([], 0)));
  }
  let i = 0;
  while (true) {
    let _tmp;
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      _tmp = !_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(lines.buf[_bind], "--- ");
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _bind = i;
      if (_bind < 0 || _bind >= lines.len) {
        $panic();
      }
      const cur = lines.buf[_bind];
      if (_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(cur, "diff ") || (_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(cur, "index ") || (_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(cur, "old mode ") || (_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(cur, "new mode ") || (_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(cur, "new file mode ") || (_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(cur, "deleted file mode ") || cur.length === 0)))))) {
        i = i + 1 | 0;
      } else {
        return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError13InvalidHeader(i + 1 | 0, "Expected '--- <old_path>' header"));
      }
      continue;
    } else {
      break;
    }
  }
  if (i >= n) {
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok(new _M0TP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatch("", "", new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch4HunkE([], 0)));
  }
  const _bind = i;
  if (_bind < 0 || _bind >= lines.len) {
    $panic();
  }
  const _bind$2 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13strip__prefix(lines.buf[_bind], "--- ");
  let old_path;
  if (_bind$2 === undefined) {
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError13InvalidHeader(i + 1 | 0, "Expected '--- <old_path>' header"));
  } else {
    const _Some = _bind$2;
    const _p = _Some;
    old_path = _M0FP322shenglinz635_2dnetizen9moonmerge5patch19clean__header__path(_p);
  }
  i = i + 1 | 0;
  if (i >= n) {
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError13InvalidHeader(i + 1 | 0, "Missing '+++ <new_path>' header"));
  }
  const _bind$3 = i;
  if (_bind$3 < 0 || _bind$3 >= lines.len) {
    $panic();
  }
  const _bind$4 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13strip__prefix(lines.buf[_bind$3], "+++ ");
  let new_path;
  if (_bind$4 === undefined) {
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError13InvalidHeader(i + 1 | 0, "Expected '+++ <new_path>' header"));
  } else {
    const _Some = _bind$4;
    const _p = _Some;
    new_path = _M0FP322shenglinz635_2dnetizen9moonmerge5patch19clean__header__path(_p);
  }
  i = i + 1 | 0;
  const hunks = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch4HunkE([], 0);
  while (true) {
    if (i < n) {
      const _bind$5 = i;
      if (_bind$5 < 0 || _bind$5 >= lines.len) {
        $panic();
      }
      if (lines.buf[_bind$5].length === 0) {
        i = i + 1 | 0;
        continue;
      }
      const _bind$6 = i;
      if (_bind$6 < 0 || _bind$6 >= lines.len) {
        $panic();
      }
      const header_res = _M0FP322shenglinz635_2dnetizen9moonmerge5patch19parse__hunk__header(lines.buf[_bind$6], i + 1 | 0);
      let _bind$7;
      if (header_res.$tag === 1) {
        const _Ok = header_res;
        _bind$7 = _Ok._0;
      } else {
        const _Err = header_res;
        const _e = _Err._0;
        return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(_e);
      }
      const _old_start = _bind$7._0;
      const _old_count = _bind$7._1;
      const _new_start = _bind$7._2;
      const _new_count = _bind$7._3;
      const _section_header = _bind$7._4;
      i = i + 1 | 0;
      const hunk_lines = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch9PatchLineE([], 0);
      let seen_old = 0;
      let seen_new = 0;
      let old_no_newline = false;
      let new_no_newline = false;
      let last_kind = 0;
      while (true) {
        let _tmp;
        if (i < n) {
          const _bind$8 = i;
          if (_bind$8 < 0 || _bind$8 >= lines.len) {
            $panic();
          }
          _tmp = !_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(lines.buf[_bind$8], "@@ ");
        } else {
          _tmp = false;
        }
        if (_tmp) {
          const _bind$8 = i;
          if (_bind$8 < 0 || _bind$8 >= lines.len) {
            $panic();
          }
          const raw = lines.buf[_bind$8];
          if (_M0FP322shenglinz635_2dnetizen9moonmerge5patch12starts__with(raw, "\\ ")) {
            if (last_kind === 1) {
              old_no_newline = true;
              new_no_newline = true;
            } else {
              if (last_kind === 2) {
                old_no_newline = true;
              } else {
                if (last_kind === 3) {
                  new_no_newline = true;
                }
              }
            }
            i = i + 1 | 0;
            continue;
          }
          if (seen_old >= _old_count && (seen_new >= _new_count && raw.length === 0)) {
            i = i + 1 | 0;
            break;
          }
          const chars = _M0MPC16string6String9to__array(raw);
          if (chars.len === 0) {
            _M0MPC15array5Array4pushGUiiEE(hunk_lines, _M0FP322shenglinz635_2dnetizen9moonmerge5patch12parse__patchN6constrS3760);
            seen_old = seen_old + 1 | 0;
            seen_new = seen_new + 1 | 0;
            last_kind = 1;
          } else {
            if (0 >= chars.len) {
              $panic();
            }
            if (chars.buf[0] === 32) {
              _M0MPC15array5Array4pushGUiiEE(hunk_lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine7Context(_M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(chars, 1, chars.len)));
              seen_old = seen_old + 1 | 0;
              seen_new = seen_new + 1 | 0;
              last_kind = 1;
            } else {
              if (0 >= chars.len) {
                $panic();
              }
              if (chars.buf[0] === 45) {
                _M0MPC15array5Array4pushGUiiEE(hunk_lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine6Remove(_M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(chars, 1, chars.len)));
                seen_old = seen_old + 1 | 0;
                last_kind = 2;
              } else {
                if (0 >= chars.len) {
                  $panic();
                }
                if (chars.buf[0] === 43) {
                  _M0MPC15array5Array4pushGUiiEE(hunk_lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine3Add(_M0FP322shenglinz635_2dnetizen9moonmerge5patch13substr__chars(chars, 1, chars.len)));
                  seen_new = seen_new + 1 | 0;
                  last_kind = 3;
                } else {
                  return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError15InvalidHunkLine(i + 1 | 0, raw));
                }
              }
            }
          }
          i = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (seen_old !== _old_count || seen_new !== _new_count) {
        return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError18HunkLengthMismatch(hunks.len, _old_count, seen_old, _new_count, seen_new));
      }
      _M0MPC15array5Array4pushGUiiEE(hunks, new _M0TP322shenglinz635_2dnetizen9moonmerge5patch4Hunk(_old_start, _old_count, _new_start, _new_count, _section_header, hunk_lines, old_no_newline, new_no_newline));
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatchRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok(new _M0TP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatch(old_path, new_path, hunks));
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch13format__range(start, count) {
  return count === 1 ? _M0MPC13int3Int18to__string_2einner(start, 10) : `${_M0MPC13int3Int18to__string_2einner(start, 10)},${_M0MPC13int3Int18to__string_2einner(count, 10)}`;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch13format__patch(patch) {
  if (patch.hunks.len === 0) {
    return "";
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "--- ";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = patch.old_path;
  buf.val = `${buf.val}${_p$2}`;
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  const _p$3 = "+++ ";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = patch.new_path;
  buf.val = `${buf.val}${_p$4}`;
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  const _bind = patch.hunks;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const hunk = _bind$3[_];
      const _p$5 = "@@ -";
      buf.val = `${buf.val}${_p$5}`;
      const _p$6 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13format__range(hunk.old_start, hunk.old_count);
      buf.val = `${buf.val}${_p$6}`;
      const _p$7 = " +";
      buf.val = `${buf.val}${_p$7}`;
      const _p$8 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13format__range(hunk.new_start, hunk.new_count);
      buf.val = `${buf.val}${_p$8}`;
      const _p$9 = " @@";
      buf.val = `${buf.val}${_p$9}`;
      if (hunk.section_header.length > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
        const _p$10 = hunk.section_header;
        buf.val = `${buf.val}${_p$10}`;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      let last_old_idx = -1;
      let last_new_idx = -1;
      const _bind$4 = hunk.lines.len;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$4) {
          const _bind$5 = hunk.lines;
          if (i < 0 || i >= _bind$5.len) {
            $panic();
          }
          const _bind$6 = _bind$5.buf[i];
          switch (_bind$6.$tag) {
            case 0: {
              last_old_idx = i;
              last_new_idx = i;
              break;
            }
            case 1: {
              last_old_idx = i;
              break;
            }
            default: {
              last_new_idx = i;
            }
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$5 = hunk.lines.len;
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < _bind$5) {
          const _bind$6 = hunk.lines;
          if (i < 0 || i >= _bind$6.len) {
            $panic();
          }
          const _bind$7 = _bind$6.buf[i];
          switch (_bind$7.$tag) {
            case 0: {
              const _Context = _bind$7;
              const _s = _Context._0;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
              buf.val = `${buf.val}${_s}`;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
              break;
            }
            case 1: {
              const _Remove = _bind$7;
              const _s$2 = _Remove._0;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 45);
              buf.val = `${buf.val}${_s$2}`;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
              break;
            }
            default: {
              const _Add = _bind$7;
              const _s$3 = _Add._0;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 43);
              buf.val = `${buf.val}${_s$3}`;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
            }
          }
          if (i === last_old_idx && (i === last_new_idx && (hunk.old_no_newline && hunk.new_no_newline))) {
            const _p$10 = "\\ No newline at end of file\n";
            buf.val = `${buf.val}${_p$10}`;
          } else {
            if (i === last_old_idx && hunk.old_no_newline) {
              const _p$10 = "\\ No newline at end of file\n";
              buf.val = `${buf.val}${_p$10}`;
            }
            if (i === last_new_idx && hunk.new_no_newline) {
              const _p$10 = "\\ No newline at end of file\n";
              buf.val = `${buf.val}${_p$10}`;
            }
          }
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch21create__patch_2einner(old_text, new_text, options) {
  const old_doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(old_text);
  const new_doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(new_text);
  const ops = _M0FP322shenglinz635_2dnetizen9moonmerge4diff19diff__lines_2einner(old_doc.lines, new_doc.lines, options.algorithm);
  const ctx = options.context_lines < 0 ? 0 : options.context_lines;
  const change_indices = new _M0TPB5ArrayGiE([], 0);
  const _bind = ops.len;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind) {
      _L: {
        _L$2: {
          if (idx < 0 || idx >= ops.len) {
            $panic();
          }
          const _bind$2 = ops.buf[idx];
          switch (_bind$2.$tag) {
            case 0: {
              break;
            }
            case 1: {
              break _L$2;
            }
            default: {
              break _L$2;
            }
          }
          break _L;
        }
        _M0MPC15array5Array4pushGiE(change_indices, idx);
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let eof_newline_changed;
  if (old_doc.lines.len > 0) {
    let _tmp$2;
    if (new_doc.lines.len > 0) {
      const _p = old_doc.has_trailing_newline;
      const _p$2 = new_doc.has_trailing_newline;
      _tmp$2 = !(_p === _p$2);
    } else {
      _tmp$2 = false;
    }
    eof_newline_changed = _tmp$2;
  } else {
    eof_newline_changed = false;
  }
  if (change_indices.len === 0 && !eof_newline_changed) {
    return new _M0TP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatch(options.old_path, options.new_path, new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch4HunkE([], 0));
  }
  const old_pos = _M0MPC15array5Array4makeGiE(ops.len + 1 | 0, 0);
  const new_pos = _M0MPC15array5Array4makeGiE(ops.len + 1 | 0, 0);
  let o_cur = 0;
  let n_cur = 0;
  const _bind$2 = ops.len;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$2) {
      const _bind$3 = o_cur;
      if (i < 0 || i >= old_pos.len) {
        $panic();
      }
      old_pos.buf[i] = _bind$3;
      const _bind$4 = n_cur;
      if (i < 0 || i >= new_pos.len) {
        $panic();
      }
      new_pos.buf[i] = _bind$4;
      if (i < 0 || i >= ops.len) {
        $panic();
      }
      const _bind$5 = ops.buf[i];
      switch (_bind$5.$tag) {
        case 0: {
          o_cur = o_cur + 1 | 0;
          n_cur = n_cur + 1 | 0;
          break;
        }
        case 1: {
          o_cur = o_cur + 1 | 0;
          break;
        }
        default: {
          n_cur = n_cur + 1 | 0;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = ops.len;
  const _bind$4 = o_cur;
  if (_bind$3 < 0 || _bind$3 >= old_pos.len) {
    $panic();
  }
  old_pos.buf[_bind$3] = _bind$4;
  const _bind$5 = ops.len;
  const _bind$6 = n_cur;
  if (_bind$5 < 0 || _bind$5 >= new_pos.len) {
    $panic();
  }
  new_pos.buf[_bind$5] = _bind$6;
  const groups = new _M0TPB5ArrayGUiiEE([], 0);
  if (change_indices.len === 0) {
    const last_idx = ops.len - 1 | 0;
    const start = (last_idx - ctx | 0) > 0 ? last_idx - ctx | 0 : 0;
    _M0MPC15array5Array4pushGUiiEE(groups, { _0: start, _1: ops.len });
  } else {
    let g_start;
    if (0 >= change_indices.len) {
      $panic();
    }
    if ((change_indices.buf[0] - ctx | 0) > 0) {
      if (0 >= change_indices.len) {
        $panic();
      }
      g_start = change_indices.buf[0] - ctx | 0;
    } else {
      g_start = 0;
    }
    let g_end;
    if (0 >= change_indices.len) {
      $panic();
    }
    if (((change_indices.buf[0] + ctx | 0) + 1 | 0) < ops.len) {
      if (0 >= change_indices.len) {
        $panic();
      }
      g_end = (change_indices.buf[0] + ctx | 0) + 1 | 0;
    } else {
      g_end = ops.len;
    }
    const _bind$7 = change_indices.len;
    let _tmp$3 = 1;
    while (true) {
      const k = _tmp$3;
      if (k < _bind$7) {
        if (k < 0 || k >= change_indices.len) {
          $panic();
        }
        const c_idx = change_indices.buf[k];
        const next_start = (c_idx - ctx | 0) > 0 ? c_idx - ctx | 0 : 0;
        const next_end = ((c_idx + ctx | 0) + 1 | 0) < ops.len ? (c_idx + ctx | 0) + 1 | 0 : ops.len;
        if (next_start <= g_end) {
          if (next_end > g_end) {
            g_end = next_end;
          }
        } else {
          _M0MPC15array5Array4pushGUiiEE(groups, { _0: g_start, _1: g_end });
          g_start = next_start;
          g_end = next_end;
        }
        _tmp$3 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const eof_needs_anchor = eof_newline_changed || g_end === ops.len && (old_doc.lines.len > 0 && (new_doc.lines.len > 0 && (!old_doc.has_trailing_newline || !new_doc.has_trailing_newline)));
    if (eof_needs_anchor) {
      let last_old_op = ops.len - 1 | 0;
      while (true) {
        if (last_old_op > 0) {
          const _bind$8 = last_old_op;
          if (_bind$8 < 0 || _bind$8 >= ops.len) {
            $panic();
          }
          const _bind$9 = ops.buf[_bind$8];
          if (_bind$9.$tag === 2) {
            last_old_op = last_old_op - 1 | 0;
          } else {
            break;
          }
          continue;
        } else {
          break;
        }
      }
      let last_new_op = ops.len - 1 | 0;
      while (true) {
        if (last_new_op > 0) {
          const _bind$8 = last_new_op;
          if (_bind$8 < 0 || _bind$8 >= ops.len) {
            $panic();
          }
          const _bind$9 = ops.buf[_bind$8];
          if (_bind$9.$tag === 1) {
            last_new_op = last_new_op - 1 | 0;
          } else {
            break;
          }
          continue;
        } else {
          break;
        }
      }
      const need_start = last_old_op < last_new_op ? last_old_op : last_new_op;
      const eof_start = (need_start - ctx | 0) > 0 ? need_start - ctx | 0 : 0;
      if (g_end < ops.len) {
        if (eof_start <= g_end) {
          g_end = ops.len;
        } else {
          _M0MPC15array5Array4pushGUiiEE(groups, { _0: g_start, _1: g_end });
          g_start = eof_start;
          g_end = ops.len;
        }
      } else {
        if (need_start < g_start) {
          g_start = eof_start;
        }
      }
    }
    _M0MPC15array5Array4pushGUiiEE(groups, { _0: g_start, _1: g_end });
  }
  const hunks = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch4HunkE([], 0);
  const total_old = old_doc.lines.len;
  const total_new = new_doc.lines.len;
  const _bind$7 = groups.len;
  const _bind$8 = groups.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$7) {
      const group = _bind$8[_];
      const _start_op = group._0;
      const _end_op = group._1;
      const lines = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch9PatchLineE([], 0);
      let old_count = 0;
      let new_count = 0;
      let _tmp$4 = _start_op;
      while (true) {
        const idx = _tmp$4;
        if (idx < _end_op) {
          if (idx < 0 || idx >= ops.len) {
            $panic();
          }
          const _bind$9 = ops.buf[idx];
          switch (_bind$9.$tag) {
            case 0: {
              const _Equal = _bind$9;
              const _s = _Equal._0;
              let is_last_on_either;
              if (eof_newline_changed) {
                let _tmp$5;
                if (idx < 0 || idx >= old_pos.len) {
                  $panic();
                }
                if ((old_pos.buf[idx] + 1 | 0) === total_old) {
                  _tmp$5 = true;
                } else {
                  if (idx < 0 || idx >= new_pos.len) {
                    $panic();
                  }
                  _tmp$5 = (new_pos.buf[idx] + 1 | 0) === total_new;
                }
                is_last_on_either = _tmp$5;
              } else {
                is_last_on_either = false;
              }
              if (is_last_on_either) {
                _M0MPC15array5Array4pushGUiiEE(lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine6Remove(_s));
                _M0MPC15array5Array4pushGUiiEE(lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine3Add(_s));
              } else {
                _M0MPC15array5Array4pushGUiiEE(lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine7Context(_s));
              }
              old_count = old_count + 1 | 0;
              new_count = new_count + 1 | 0;
              break;
            }
            case 1: {
              const _Delete = _bind$9;
              const _s$2 = _Delete._0;
              _M0MPC15array5Array4pushGUiiEE(lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine6Remove(_s$2));
              old_count = old_count + 1 | 0;
              break;
            }
            default: {
              const _Insert = _bind$9;
              const _s$3 = _Insert._0;
              _M0MPC15array5Array4pushGUiiEE(lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine3Add(_s$3));
              new_count = new_count + 1 | 0;
            }
          }
          _tmp$4 = idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let old_start;
      if (old_count === 0) {
        if (_start_op < 0 || _start_op >= old_pos.len) {
          $panic();
        }
        old_start = old_pos.buf[_start_op];
      } else {
        if (_start_op < 0 || _start_op >= old_pos.len) {
          $panic();
        }
        old_start = old_pos.buf[_start_op] + 1 | 0;
      }
      let new_start;
      if (new_count === 0) {
        if (_start_op < 0 || _start_op >= new_pos.len) {
          $panic();
        }
        new_start = new_pos.buf[_start_op];
      } else {
        if (_start_op < 0 || _start_op >= new_pos.len) {
          $panic();
        }
        new_start = new_pos.buf[_start_op] + 1 | 0;
      }
      let touches_old_end;
      if (total_old > 0) {
        if (_end_op < 0 || _end_op >= old_pos.len) {
          $panic();
        }
        touches_old_end = old_pos.buf[_end_op] === total_old;
      } else {
        touches_old_end = false;
      }
      let touches_new_end;
      if (total_new > 0) {
        if (_end_op < 0 || _end_op >= new_pos.len) {
          $panic();
        }
        touches_new_end = new_pos.buf[_end_op] === total_new;
      } else {
        touches_new_end = false;
      }
      const old_no_newline = touches_old_end && !old_doc.has_trailing_newline;
      const new_no_newline = touches_new_end && !new_doc.has_trailing_newline;
      _M0MPC15array5Array4pushGUiiEE(hunks, new _M0TP322shenglinz635_2dnetizen9moonmerge5patch4Hunk(old_start, old_count, new_start, new_count, "", lines, old_no_newline, new_no_newline));
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP322shenglinz635_2dnetizen9moonmerge5patch12UnifiedPatch(options.old_path, options.new_path, hunks);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch21unified__diff_2einner(old_text, new_text, options) {
  return _M0FP322shenglinz635_2dnetizen9moonmerge5patch13format__patch(_M0FP322shenglinz635_2dnetizen9moonmerge5patch21create__patch_2einner(old_text, new_text, options));
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch13reverse__hunk(h) {
  const rev_lines = new _M0TPB5ArrayGRP322shenglinz635_2dnetizen9moonmerge5patch9PatchLineE([], 0);
  const _bind = h.lines;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pl = _bind$3[_];
      switch (pl.$tag) {
        case 0: {
          const _Context = pl;
          const _s = _Context._0;
          _M0MPC15array5Array4pushGUiiEE(rev_lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine7Context(_s));
          break;
        }
        case 1: {
          const _Remove = pl;
          const _s$2 = _Remove._0;
          _M0MPC15array5Array4pushGUiiEE(rev_lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine3Add(_s$2));
          break;
        }
        default: {
          const _Add = pl;
          const _s$3 = _Add._0;
          _M0MPC15array5Array4pushGUiiEE(rev_lines, new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch9PatchLine6Remove(_s$3));
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP322shenglinz635_2dnetizen9moonmerge5patch4Hunk(h.new_start, h.new_count, h.old_start, h.old_count, h.section_header, rev_lines, h.new_no_newline, h.old_no_newline);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch11matches__at(source, pos, expected) {
  if (pos < 0 || (pos + expected.len | 0) > source.len) {
    return false;
  }
  const _bind = expected.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const _bind$2 = pos + i | 0;
      if (_bind$2 < 0 || _bind$2 >= source.len) {
        $panic();
      }
      const _p = source.buf[_bind$2];
      if (i < 0 || i >= expected.len) {
        $panic();
      }
      const _p$2 = expected.buf[i];
      if (!(_p === _p$2)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch20find__hunk__position(source, target, min_pos, max_offset, expected) {
  if (expected.len === 0) {
    const clamped = target < min_pos ? min_pos : target > source.len ? source.len : target;
    return { _0: clamped, _1: clamped - target | 0 };
  }
  if (target >= min_pos && _M0FP322shenglinz635_2dnetizen9moonmerge5patch11matches__at(source, target, expected)) {
    return { _0: target, _1: 0 };
  }
  const limit = max_offset < 0 ? 0 : max_offset;
  let _tmp = 1;
  let _tmp$2 = 1 <= limit;
  while (true) {
    const delta = _tmp;
    const _more = _tmp$2;
    if (_more) {
      const pos_plus = target + delta | 0;
      if (pos_plus >= min_pos && _M0FP322shenglinz635_2dnetizen9moonmerge5patch11matches__at(source, pos_plus, expected)) {
        return { _0: pos_plus, _1: delta };
      }
      const pos_minus = target - delta | 0;
      if (pos_minus >= min_pos && _M0FP322shenglinz635_2dnetizen9moonmerge5patch11matches__at(source, pos_minus, expected)) {
        return { _0: pos_minus, _1: -delta | 0 };
      }
      _tmp = delta + 1 | 0;
      _tmp$2 = delta < limit;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch20apply__patch_2einner(source_text, patch, options) {
  if (patch.hunks.len === 0) {
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReportRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok(new _M0TP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReport(source_text, 0, new _M0TPB5ArrayGiE([], 0)));
  }
  const doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(source_text);
  const src = doc.lines;
  const out = new _M0TPB5ArrayGsE([], 0);
  const offsets = new _M0TPB5ArrayGiE([], 0);
  let cursor = 0;
  let running_delta = 0;
  let final_trailing_newline = doc.has_trailing_newline;
  const _bind = patch.hunks.len;
  let _tmp = 0;
  while (true) {
    const h_idx = _tmp;
    if (h_idx < _bind) {
      let hunk;
      if (options.reverse) {
        const _bind$2 = patch.hunks;
        if (h_idx < 0 || h_idx >= _bind$2.len) {
          $panic();
        }
        hunk = _M0FP322shenglinz635_2dnetizen9moonmerge5patch13reverse__hunk(_bind$2.buf[h_idx]);
      } else {
        const _bind$2 = patch.hunks;
        if (h_idx < 0 || h_idx >= _bind$2.len) {
          $panic();
        }
        hunk = _bind$2.buf[h_idx];
      }
      const expected = new _M0TPB5ArrayGsE([], 0);
      const replacement = new _M0TPB5ArrayGsE([], 0);
      const _bind$2 = hunk.lines;
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const pl = _bind$4[_];
          switch (pl.$tag) {
            case 0: {
              const _Context = pl;
              const _s = _Context._0;
              _M0MPC15array5Array4pushGUiiEE(expected, _s);
              _M0MPC15array5Array4pushGUiiEE(replacement, _s);
              break;
            }
            case 1: {
              const _Remove = pl;
              const _s$2 = _Remove._0;
              _M0MPC15array5Array4pushGUiiEE(expected, _s$2);
              break;
            }
            default: {
              const _Add = pl;
              const _s$3 = _Add._0;
              _M0MPC15array5Array4pushGUiiEE(replacement, _s$3);
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const base_idx = hunk.old_count === 0 ? hunk.old_start : hunk.old_start > 0 ? hunk.old_start - 1 | 0 : 0;
      const predicted_idx = base_idx + running_delta | 0;
      const _bind$5 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch20find__hunk__position(src, predicted_idx, cursor, options.max_offset, expected);
      if (_bind$5 === undefined) {
        return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReportRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(new _M0DTP322shenglinz635_2dnetizen9moonmerge5patch10PatchError15HunkApplyFailed(h_idx, base_idx + 1 | 0, "Hunk context/removed lines did not match target text"));
      } else {
        const _Some = _bind$5;
        const _x = _Some;
        const _match_pos = _x._0;
        const _local_offset = _x._1;
        while (true) {
          if (cursor < _match_pos) {
            const _bind$6 = cursor;
            if (_bind$6 < 0 || _bind$6 >= src.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUiiEE(out, src.buf[_bind$6]);
            cursor = cursor + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$6 = replacement.len;
        const _bind$7 = replacement.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$6) {
            const line = _bind$7[_];
            _M0MPC15array5Array4pushGUiiEE(out, line);
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        cursor = _match_pos + expected.len | 0;
        _M0MPC15array5Array4pushGiE(offsets, _match_pos - base_idx | 0);
        running_delta = running_delta + _local_offset | 0;
        if (cursor === src.len) {
          if (hunk.new_no_newline) {
            final_trailing_newline = false;
          } else {
            if (hunk.old_no_newline && !hunk.new_no_newline) {
              final_trailing_newline = true;
            } else {
              if (src.len === 0 && replacement.len > 0) {
                final_trailing_newline = !hunk.new_no_newline;
              }
            }
          }
        }
      }
      _tmp = h_idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (cursor < src.len) {
      const _bind$2 = cursor;
      if (_bind$2 < 0 || _bind$2 >= src.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUiiEE(out, src.buf[_bind$2]);
      cursor = cursor + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const result_doc = new _M0TP322shenglinz635_2dnetizen9moonmerge4diff9TextLines(out, out.len === 0 ? false : final_trailing_newline, doc.line_ending);
  return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReportRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE2Ok(new _M0TP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReport(_M0FP322shenglinz635_2dnetizen9moonmerge4diff11join__lines(result_doc), patch.hunks.len, offsets));
}
function _M0FP322shenglinz635_2dnetizen9moonmerge5patch28apply__unified__diff_2einner(source_text, patch_text, options) {
  const _bind = _M0FP322shenglinz635_2dnetizen9moonmerge5patch12parse__patch(patch_text);
  if (_bind.$tag === 0) {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPB6ResultGRP322shenglinz635_2dnetizen9moonmerge5patch11ApplyReportRP322shenglinz635_2dnetizen9moonmerge5patch10PatchErrorE3Err(_e);
  } else {
    const _Ok = _bind;
    const _p = _Ok._0;
    return _M0FP322shenglinz635_2dnetizen9moonmerge5patch20apply__patch_2einner(source_text, _p, options);
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api11parse__algo(name) {
  switch (name) {
    case "patience": {
      return 1;
    }
    case "histogram": {
      return 2;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api12parse__style(name) {
  switch (name) {
    case "standard": {
      return 0;
    }
    case "diff3": {
      return 1;
    }
    default: {
      return 2;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api13parse__policy(name) {
  switch (name) {
    case "ours": {
      return 1;
    }
    case "theirs": {
      return 2;
    }
    case "union": {
      return 3;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api19parse__json__policy(name) {
  switch (name) {
    case "theirs": {
      return 1;
    }
    case "base": {
      return 2;
    }
    default: {
      return 0;
    }
  }
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api16region__to__json(r) {
  const _bind = [];
  const obj = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api16region__to__jsonN6constrS4007);
  if (r.$tag === 0) {
    const _Clean = r;
    const _lines = _Clean._0;
    const _p = "clean";
    _M0MPB3Map3setGsRPC14json4JsonE(obj, "kind", new _M0DTPC14json4Json6String(_p));
    const arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _bind$2 = _lines.len;
    const _bind$3 = _lines.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const l = _bind$3[_];
        _M0MPC15array5Array4pushGUiiEE(arr, new _M0DTPC14json4Json6String(l));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPB3Map3setGsRPC14json4JsonE(obj, "lines", new _M0DTPC14json4Json5Array(arr));
  } else {
    const _Conflict = r;
    const _c = _Conflict._0;
    const _p = "conflict";
    _M0MPB3Map3setGsRPC14json4JsonE(obj, "kind", new _M0DTPC14json4Json6String(_p));
    const b = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _bind$2 = _c.base;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const l = _bind$4[_];
        _M0MPC15array5Array4pushGUiiEE(b, new _M0DTPC14json4Json6String(l));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const o = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _bind$5 = _c.ours;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const l = _bind$7[_];
        _M0MPC15array5Array4pushGUiiEE(o, new _M0DTPC14json4Json6String(l));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const t = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _bind$8 = _c.theirs;
    const _bind$9 = _bind$8.len;
    const _bind$10 = _bind$8.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$9) {
        const l = _bind$10[_];
        _M0MPC15array5Array4pushGUiiEE(t, new _M0DTPC14json4Json6String(l));
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPB3Map3setGsRPC14json4JsonE(obj, "base", new _M0DTPC14json4Json5Array(b));
    _M0MPB3Map3setGsRPC14json4JsonE(obj, "ours", new _M0DTPC14json4Json5Array(o));
    _M0MPB3Map3setGsRPC14json4JsonE(obj, "theirs", new _M0DTPC14json4Json5Array(t));
  }
  return new _M0DTPC14json4Json6Object(obj);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diff(old_text, new_text, algo, context_lines) {
  const algorithm = _M0FP322shenglinz635_2dnetizen9moonmerge8web__api11parse__algo(algo);
  const ops = _M0FP322shenglinz635_2dnetizen9moonmerge4diff18diff__text_2einner(old_text, new_text, algorithm);
  const stats = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11diff__statsGsE(ops);
  const unified = _M0FP322shenglinz635_2dnetizen9moonmerge5patch21unified__diff_2einner(old_text, new_text, new _M0TP322shenglinz635_2dnetizen9moonmerge5patch13FormatOptions("a/source.mbt", "b/source.mbt", context_lines, algorithm));
  const op_items = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  let i = 0;
  while (true) {
    if (i < ops.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= ops.len) {
        $panic();
      }
      const _bind$2 = ops.buf[_bind];
      switch (_bind$2.$tag) {
        case 0: {
          const _Equal = _bind$2;
          const _s = _Equal._0;
          const _bind$3 = [];
          const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4042);
          const _p = "equal";
          _M0MPB3Map3setGsRPC14json4JsonE(m, "kind", new _M0DTPC14json4Json6String(_p));
          _M0MPB3Map3setGsRPC14json4JsonE(m, "text", new _M0DTPC14json4Json6String(_s));
          _M0MPC15array5Array4pushGUiiEE(op_items, new _M0DTPC14json4Json6Object(m));
          i = i + 1 | 0;
          break;
        }
        case 1: {
          const _Delete = _bind$2;
          const _s$2 = _Delete._0;
          if ((i + 1 | 0) < ops.len) {
            const _bind$4 = i + 1 | 0;
            if (_bind$4 < 0 || _bind$4 >= ops.len) {
              $panic();
            }
            const _bind$5 = ops.buf[_bind$4];
            if (_bind$5.$tag === 2) {
              const _Insert = _bind$5;
              const _s2 = _Insert._0;
              const markup = _M0FP322shenglinz635_2dnetizen9moonmerge4diff22format__inline__markup(_M0FP322shenglinz635_2dnetizen9moonmerge4diff12diff__inline(_s$2, _s2));
              const _bind$6 = [];
              const m1 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$6, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4043);
              const _p$2 = "delete";
              _M0MPB3Map3setGsRPC14json4JsonE(m1, "kind", new _M0DTPC14json4Json6String(_p$2));
              _M0MPB3Map3setGsRPC14json4JsonE(m1, "text", new _M0DTPC14json4Json6String(_s$2));
              _M0MPB3Map3setGsRPC14json4JsonE(m1, "inline", new _M0DTPC14json4Json6String(markup));
              _M0MPC15array5Array4pushGUiiEE(op_items, new _M0DTPC14json4Json6Object(m1));
              const _bind$7 = [];
              const m2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$7, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4044);
              const _p$3 = "insert";
              _M0MPB3Map3setGsRPC14json4JsonE(m2, "kind", new _M0DTPC14json4Json6String(_p$3));
              _M0MPB3Map3setGsRPC14json4JsonE(m2, "text", new _M0DTPC14json4Json6String(_s2));
              _M0MPB3Map3setGsRPC14json4JsonE(m2, "inline", new _M0DTPC14json4Json6String(markup));
              _M0MPC15array5Array4pushGUiiEE(op_items, new _M0DTPC14json4Json6Object(m2));
              i = i + 2 | 0;
            } else {
              const _bind$6 = [];
              const m$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$6, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4045);
              const _p$2 = "delete";
              _M0MPB3Map3setGsRPC14json4JsonE(m$2, "kind", new _M0DTPC14json4Json6String(_p$2));
              _M0MPB3Map3setGsRPC14json4JsonE(m$2, "text", new _M0DTPC14json4Json6String(_s$2));
              _M0MPC15array5Array4pushGUiiEE(op_items, new _M0DTPC14json4Json6Object(m$2));
              i = i + 1 | 0;
            }
          } else {
            const _bind$4 = [];
            const m$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4046);
            const _p$2 = "delete";
            _M0MPB3Map3setGsRPC14json4JsonE(m$2, "kind", new _M0DTPC14json4Json6String(_p$2));
            _M0MPB3Map3setGsRPC14json4JsonE(m$2, "text", new _M0DTPC14json4Json6String(_s$2));
            _M0MPC15array5Array4pushGUiiEE(op_items, new _M0DTPC14json4Json6Object(m$2));
            i = i + 1 | 0;
          }
          break;
        }
        default: {
          const _Insert = _bind$2;
          const _s$3 = _Insert._0;
          const _bind$4 = [];
          const m$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4047);
          const _p$2 = "insert";
          _M0MPB3Map3setGsRPC14json4JsonE(m$2, "kind", new _M0DTPC14json4Json6String(_p$2));
          _M0MPB3Map3setGsRPC14json4JsonE(m$2, "text", new _M0DTPC14json4Json6String(_s$3));
          _M0MPC15array5Array4pushGUiiEE(op_items, new _M0DTPC14json4Json6Object(m$2));
          i = i + 1 | 0;
        }
      }
      continue;
    } else {
      break;
    }
  }
  const _bind = [];
  const st = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4048);
  const _p = stats.equal + 0;
  const _p$2 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(st, "equal", new _M0DTPC14json4Json6Number(_p, _p$2));
  const _p$3 = stats.deletions + 0;
  const _p$4 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(st, "deletions", new _M0DTPC14json4Json6Number(_p$3, _p$4));
  const _p$5 = stats.insertions + 0;
  const _p$6 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(st, "insertions", new _M0DTPC14json4Json6Number(_p$5, _p$6));
  const _bind$2 = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diffN6constrS4049);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "algorithm", new _M0DTPC14json4Json6String(algo));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "stats", new _M0DTPC14json4Json6Object(st));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "unified", new _M0DTPC14json4Json6String(unified));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "ops", new _M0DTPC14json4Json5Array(op_items));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__patch__apply(source_text, patch_text, max_offset, reverse) {
  const _bind = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__patch__applyN6constrS4090);
  const _bind$2 = _M0FP322shenglinz635_2dnetizen9moonmerge5patch28apply__unified__diff_2einner(source_text, patch_text, new _M0TP322shenglinz635_2dnetizen9moonmerge5patch12ApplyOptions(max_offset, reverse));
  if (_bind$2.$tag === 1) {
    const _Ok = _bind$2;
    const _rep = _Ok._0;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json4True__);
    const _p = _rep.content;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "content", new _M0DTPC14json4Json6String(_p));
    const _p$2 = _rep.hunks_applied + 0;
    const _p$3 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "hunks_applied", new _M0DTPC14json4Json6Number(_p$2, _p$3));
    const offs = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _bind$3 = _rep.hunk_offsets;
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$4) {
        const o = _bind$5[_];
        const _p$4 = o + 0;
        const _p$5 = undefined;
        _M0MPC15array5Array4pushGUiiEE(offs, new _M0DTPC14json4Json6Number(_p$4, _p$5));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPB3Map3setGsRPC14json4JsonE(root, "hunk_offsets", new _M0DTPC14json4Json5Array(offs));
  } else {
    const _Err = _bind$2;
    const _e = _Err._0;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json5False__);
    let msg;
    switch (_e.$tag) {
      case 0: {
        const _InvalidHeader = _e;
        const _line = _InvalidHeader._0;
        const _message = _InvalidHeader._1;
        msg = `Line ${_M0MPC13int3Int18to__string_2einner(_line, 10)}: ${_message}`;
        break;
      }
      case 1: {
        const _InvalidHunkHeader = _e;
        const _line$2 = _InvalidHunkHeader._0;
        const _raw = _InvalidHunkHeader._1;
        msg = `Line ${_M0MPC13int3Int18to__string_2einner(_line$2, 10)}: invalid hunk header '${_raw}'`;
        break;
      }
      case 2: {
        const _InvalidHunkLine = _e;
        const _line$3 = _InvalidHunkLine._0;
        const _raw$2 = _InvalidHunkLine._1;
        msg = `Line ${_M0MPC13int3Int18to__string_2einner(_line$3, 10)}: invalid hunk line '${_raw$2}'`;
        break;
      }
      case 3: {
        const _HunkLengthMismatch = _e;
        const _hunk_index = _HunkLengthMismatch._0;
        const _expected_old = _HunkLengthMismatch._1;
        const _actual_old = _HunkLengthMismatch._2;
        const _expected_new = _HunkLengthMismatch._3;
        const _actual_new = _HunkLengthMismatch._4;
        msg = `Hunk #${_M0MPC13int3Int18to__string_2einner(_hunk_index + 1 | 0, 10)} count mismatch: expected -${_M0MPC13int3Int18to__string_2einner(_expected_old, 10)}/+${_M0MPC13int3Int18to__string_2einner(_expected_new, 10)}, got -${_M0MPC13int3Int18to__string_2einner(_actual_old, 10)}/+${_M0MPC13int3Int18to__string_2einner(_actual_new, 10)}`;
        break;
      }
      default: {
        const _HunkApplyFailed = _e;
        const _hunk_index$2 = _HunkApplyFailed._0;
        const _expected_line = _HunkApplyFailed._1;
        const _message$2 = _HunkApplyFailed._2;
        msg = `Hunk #${_M0MPC13int3Int18to__string_2einner(_hunk_index$2 + 1 | 0, 10)} (line ${_M0MPC13int3Int18to__string_2einner(_expected_line, 10)}): ${_message$2}`;
      }
    }
    _M0MPB3Map3setGsRPC14json4JsonE(root, "error", new _M0DTPC14json4Json6String(msg));
  }
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api11api__merge3(base_text, ours_text, theirs_text, algo, style, policy, ours_label, base_label, theirs_label) {
  const res = _M0FP322shenglinz635_2dnetizen9moonmerge6merge314merge3_2einner(base_text, ours_text, theirs_text, new _M0TP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions(_M0FP322shenglinz635_2dnetizen9moonmerge8web__api11parse__algo(algo), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api12parse__style(style), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api13parse__policy(policy), ours_label, base_label, theirs_label, 7));
  const reg_json = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind = res.regions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const r = _bind$3[_];
      _M0MPC15array5Array4pushGUiiEE(reg_json, _M0FP322shenglinz635_2dnetizen9moonmerge8web__api16region__to__json(r));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api11api__merge3N6constrS4129);
  const _p = res.content;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "content", new _M0DTPC14json4Json6String(_p));
  const _p$2 = res.has_conflicts;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "has_conflicts", _p$2 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__);
  const _p$3 = res.conflict_count + 0;
  const _p$4 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "conflict_count", new _M0DTPC14json4Json6Number(_p$3, _p$4));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "regions", new _M0DTPC14json4Json5Array(reg_json));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api22api__resolve__conflict(merged_text, conflict_index, choice, style) {
  const _bind = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api22api__resolve__conflictN6constrS4149);
  const _bind$2 = _M0FP322shenglinz635_2dnetizen9moonmerge6merge332parse__conflict__markers_2einner(merged_text, 7);
  if (_bind$2.$tag === 0) {
    _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json5False__);
    const _p = "Failed to parse conflict markers";
    _M0MPB3Map3setGsRPC14json4JsonE(root, "error", new _M0DTPC14json4Json6String(_p));
  } else {
    const _Ok = _bind$2;
    const _regions = _Ok._0;
    let res_choice;
    switch (choice) {
      case "ours": {
        res_choice = _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepOurs__;
        break;
      }
      case "theirs": {
        res_choice = _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice10KeepTheirs__;
        break;
      }
      case "base": {
        res_choice = _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepBase__;
        break;
      }
      case "both": {
        res_choice = _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice17KeepBothOursFirst__;
        break;
      }
      default: {
        res_choice = _M0DTP322shenglinz635_2dnetizen9moonmerge6merge316ResolutionChoice8KeepOurs__;
      }
    }
    const updated = _M0FP322shenglinz635_2dnetizen9moonmerge6merge317resolve__conflict(_regions, conflict_index, res_choice);
    let remaining = 0;
    const reg_json = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _bind$3 = updated.len;
    const _bind$4 = updated.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const r = _bind$4[_];
        _M0MPC15array5Array4pushGUiiEE(reg_json, _M0FP322shenglinz635_2dnetizen9moonmerge8web__api16region__to__json(r));
        if (r.$tag === 1) {
          remaining = remaining + 1 | 0;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const rendered_lines = _M0FP322shenglinz635_2dnetizen9moonmerge6merge326render__regions__to__lines(updated, new _M0TP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions(_M0MP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions7defaultN6recordS3399.algorithm, _M0FP322shenglinz635_2dnetizen9moonmerge8web__api12parse__style(style), _M0MP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions7defaultN6recordS3399.policy, _M0MP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions7defaultN6recordS3399.ours_label, _M0MP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions7defaultN6recordS3399.base_label, _M0MP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions7defaultN6recordS3399.theirs_label, _M0MP322shenglinz635_2dnetizen9moonmerge6merge312MergeOptions7defaultN6recordS3399.marker_size));
    const doc = _M0FP322shenglinz635_2dnetizen9moonmerge4diff12split__lines(merged_text);
    const out = _M0FP322shenglinz635_2dnetizen9moonmerge4diff11join__lines(new _M0TP322shenglinz635_2dnetizen9moonmerge4diff9TextLines(rendered_lines, doc.has_trailing_newline, doc.line_ending));
    _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json4True__);
    _M0MPB3Map3setGsRPC14json4JsonE(root, "content", new _M0DTPC14json4Json6String(out));
    const _p = remaining + 0;
    const _p$2 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "remaining_conflicts", new _M0DTPC14json4Json6Number(_p, _p$2));
    _M0MPB3Map3setGsRPC14json4JsonE(root, "regions", new _M0DTPC14json4Json5Array(reg_json));
  }
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
function _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__json__merge3(base_str, ours_str, theirs_str, policy) {
  const _bind = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__json__merge3N6constrS4171);
  const _bind$2 = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge25merge3__json__str_2einner(base_str, ours_str, theirs_str, _M0FP322shenglinz635_2dnetizen9moonmerge8web__api19parse__json__policy(policy));
  if (_bind$2.$tag === 0) {
    const _Err = _bind$2;
    const _e = _Err._0;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json5False__);
    let msg;
    if (_e.$tag === 0) {
      const _InvalidJson = _e;
      msg = _InvalidJson._0;
    } else {
      msg = "JSON merge failed";
    }
    _M0MPB3Map3setGsRPC14json4JsonE(root, "error", new _M0DTPC14json4Json6String(msg));
  } else {
    const _Ok = _bind$2;
    const _res = _Ok._0;
    let base_val;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$3 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(base_str, 0, base_str.length), 128, false, false);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          base_val = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      base_val = _M0DTPC14json4Json4Null__;
    }
    const rfc_ops = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge10diff__json(base_val, _res.merged);
    const rfc_json = _M0FP322shenglinz635_2dnetizen9moonmerge9jsonmerge20patch__ops__to__json(rfc_ops);
    const c_arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _bind$3 = _res.conflicts;
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$4) {
        const c = _bind$5[_];
        const _bind$6 = [];
        const cm = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$6, 0, 0), _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__json__merge3N6constrS4172);
        const _p = c.path;
        _M0MPB3Map3setGsRPC14json4JsonE(cm, "path", new _M0DTPC14json4Json6String(_p));
        const _bind$7 = c.base;
        let _tmp$2;
        if (_bind$7 === undefined) {
          const _p$2 = "<absent>";
          _tmp$2 = new _M0DTPC14json4Json6String(_p$2);
        } else {
          const _Some = _bind$7;
          _tmp$2 = _Some;
        }
        _M0MPB3Map3setGsRPC14json4JsonE(cm, "base", _tmp$2);
        const _bind$8 = c.ours;
        let _tmp$3;
        if (_bind$8 === undefined) {
          const _p$2 = "<deleted>";
          _tmp$3 = new _M0DTPC14json4Json6String(_p$2);
        } else {
          const _Some = _bind$8;
          _tmp$3 = _Some;
        }
        _M0MPB3Map3setGsRPC14json4JsonE(cm, "ours", _tmp$3);
        const _bind$9 = c.theirs;
        let _tmp$4;
        if (_bind$9 === undefined) {
          const _p$2 = "<deleted>";
          _tmp$4 = new _M0DTPC14json4Json6String(_p$2);
        } else {
          const _Some = _bind$9;
          _tmp$4 = _Some;
        }
        _M0MPB3Map3setGsRPC14json4JsonE(cm, "theirs", _tmp$4);
        _M0MPC15array5Array4pushGUiiEE(c_arr, new _M0DTPC14json4Json6Object(cm));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json4True__);
    const _p = _M0MPC14json4Json17stringify_2einner(_res.merged, false, 2, undefined);
    _M0MPB3Map3setGsRPC14json4JsonE(root, "merged", new _M0DTPC14json4Json6String(_p));
    const _p$2 = _res.has_conflicts;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "has_conflicts", _p$2 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__);
    _M0MPB3Map3setGsRPC14json4JsonE(root, "conflicts", new _M0DTPC14json4Json5Array(c_arr));
    const _p$3 = _M0MPC14json4Json17stringify_2einner(rfc_json, false, 2, undefined);
    _M0MPB3Map3setGsRPC14json4JsonE(root, "rfc6902_patch", new _M0DTPC14json4Json6String(_p$3));
  }
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
export { _M0FP322shenglinz635_2dnetizen9moonmerge8web__api9api__diff as api_diff, _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__patch__apply as api_patch_apply, _M0FP322shenglinz635_2dnetizen9moonmerge8web__api11api__merge3 as api_merge3, _M0FP322shenglinz635_2dnetizen9moonmerge8web__api22api__resolve__conflict as api_resolve_conflict, _M0FP322shenglinz635_2dnetizen9moonmerge8web__api17api__json__merge3 as api_json_merge3 }
