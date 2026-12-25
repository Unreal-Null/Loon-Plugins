/*
 * 航旅纵横去广告
 * - rpid=1000019 (sns.umetrip.com): 开屏广告（返回合法空 Protobuf 200，主动覆盖清空本地开屏缓存）
 * - rpid=1000002 (umehome/home.umetrip.com): 首页广告位
 * - rpid=1430155 (opactivity.umetrip.com): 首页央视频横幅广告
 */
const headers = $request.headers || {};
const rpid = String(headers.rpid || headers.Rpid || headers.RPID || "");

if (rpid === "1000019") {
  const ts = new Date().toISOString().replace("T", " ").slice(0, 19) + " +0000";
  const enc = (s) => Array.from(s, (c) => c.charCodeAt(0));
  const tsBytes = enc(ts);
  const rpidBytes = enc("1000019");
  const bytes = new Uint8Array([
    0x0a, 0x00,
    0x10, 0x01,
    0x1a, 0x00,
    0x22, tsBytes.length, ...tsBytes,
    0x2a, rpidBytes.length, ...rpidBytes,
    0x3a, 0x08, 0x0a, 0x02, 0x08, 0x00, 0x10, 0x00, 0x20, 0x00,
  ]);
  $done({
    response: {
      status: 200,
      headers: {
        "Content-Serialize": "pb",
        "Content-Type": "application/octet-stream",
      },
      bodyBytes: bytes,
    },
  });
} else if (rpid === "1000002" || rpid === "1430155") {
  $done({ response: { status: 404, headers: {}, body: "" } });
} else {
  $done({});
}
