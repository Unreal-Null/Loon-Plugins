/*
 * 车来了去广告（适配微信小程序 & 车来了 App）
 * - /api/adpub/*: 清空首页横幅(getWechatAppHomeBanner)、开屏全屏(WechatFulls)、线路站点广告(getWxJxAd)、引导广告(getGuideAds 等)
 * - /adpub/wxAdTask/info: 关闭微信广告任务与展示开关 (show=0, showAd=0, payed=1)
 * - /api/op-activity-api/mini-program/video-vip/query: 隐藏「闲暇看视频，享纯净版车来了」入口
 * - /api/bus-side/appToggle/getStatus: 关闭插屏、弹窗、开屏、搜索栏广告开关
 */
const url = $request.url || "";
let body = $response.body;

if (!body) {
  $done({});
} else {
  const hasWrapper = body.startsWith("**YGKJ") && body.endsWith("YGKJ##");
  const jsonText = hasWrapper ? body.slice(6, -6) : body;
  try {
    const obj = JSON.parse(jsonText);

    if (url.includes("/video-vip/query")) {
      if (obj.data && typeof obj.data === "object") {
        obj.data.taskExists = false;
        obj.data.claimedCount = obj.data.limit || 5;
      }
    } else if (url.includes("/adpub/wxAdTask/info")) {
      if (obj.jsonr && obj.jsonr.data) {
        obj.jsonr.data.show = 0;
        obj.jsonr.data.showAd = 0;
        obj.jsonr.data.redPoint = 0;
        obj.jsonr.data.payed = 1;
      }
    } else if (url.includes("/api/bus-side/appToggle/getStatus")) {
      if (obj.data) {
        const offKeys = [
          "needFetchInterstitialAd",
          "isAdPopExhibit",
          "showTopSearchAd",
          "searchAdPos",
          "searchPageAdType",
          "splashGray",
          "enableSplashGray",
          "adNeedAnimate",
          "preloadAds",
          "feedAdClickSlipRegionType",
          "feedAdClickSlipShowType",
          "nativeAdFetchType",
          "intersitialAdPre",
          "bdShowSplashDialog",
          "enableSplashLineInfo",
          "searchPageAdAnimation",
        ];
        for (const k of offKeys) {
          if (k in obj.data) obj.data[k] = 0;
        }
      }
    } else if (url.includes("/api/adpub/") || url.includes("/adpub/")) {
      if (obj.jsonr) {
        if (Array.isArray(obj.jsonr.data)) {
          obj.jsonr.data = [];
        } else if (obj.jsonr.data && typeof obj.jsonr.data === "object") {
          if (Array.isArray(obj.jsonr.data.ads)) obj.jsonr.data.ads = [];
          if (Array.isArray(obj.jsonr.data.fulls)) obj.jsonr.data.fulls = [];
          if ("ad" in obj.jsonr.data) obj.jsonr.data.ad = null;
          if ("singleAd" in obj.jsonr.data) obj.jsonr.data.singleAd = null;
          if ("banners" in obj.jsonr.data) obj.jsonr.data.banners = [];
        } else {
          obj.jsonr.data = {};
        }
      } else if (Array.isArray(obj.data)) {
        obj.data = [];
      } else if (obj.data && typeof obj.data === "object") {
        if (Array.isArray(obj.data.ads)) obj.data.ads = [];
        if (Array.isArray(obj.data.fulls)) obj.data.fulls = [];
      }
    }

    const out = JSON.stringify(obj);
    $done({ body: hasWrapper ? `**YGKJ${out}YGKJ##` : out });
  } catch (e) {
    $done({});
  }
}
