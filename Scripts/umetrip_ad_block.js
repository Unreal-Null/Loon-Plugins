/*
 * 航旅纵横去广告
 * - rpid=1000019 (sns.umetrip.com): 开屏广告与竞价
 * - rpid=1000002 (umehome/home.umetrip.com): 首页广告位
 * - rpid=1430155 (opactivity.umetrip.com): 首页央视频横幅广告
 */
const headers = $request.headers || {};
const rpid = String(headers.rpid || headers.Rpid || headers.RPID || "");

if (rpid === "1000019" || rpid === "1000002" || rpid === "1430155") {
  $done({ response: { status: 404, headers: {}, body: "" } });
} else {
  $done({});
}
