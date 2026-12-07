import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "隐私",
  updated: "最后更新：2026 年 12 月",
  intro: "Money Plan 是免费的。您使用 Google 账号登录。本页说明哪些内容会保存到您的账号、Gmail 访问权限的用途，以及如何删除全部内容。",

  device: {
    heading: "保存了什么，保存在哪里",
    body: "您的回答、计划、余额、交易记录和支出预算会保存在此浏览器和您的 Money Plan 账号中，在您登录的每台设备上都能看到。您的账号保存在我们的服务器（Cloudflare）上，并与您 Google 账号的姓名、邮箱地址和头像关联。",
  },

  server: {
    heading: "谁能看到",
    body: "只有登录了自己 Google 账号的您。我们不出售您的数据，不展示广告，也不与任何人分享。退出登录会从该设备上移除您的数据；在您删除账号之前，数据会一直保留在您的账号中。",
  },

  gmail: {
    heading: "Gmail 访问权限",
    body: "登录时，Google 还会请您允许 Money Plan 读取您的邮件（只读）。您可以取消勾选。如果您允许，您的手机会直接向 Gmail 获取银行提醒邮件，读取金额、日期以及是入账还是扣款。只有这些交易信息会添加到您的账号。邮件本身绝不会到达我们的服务器，也不会被保存。",
    token: "Google 登录密钥仅在应用打开期间保存在手机内存中，有效期约一小时。我们永远看不到您的 Google 密码。",
    limitedUse:
      "Money Plan 对从 Google API 获取的信息的使用和传输，遵守《Google API 服务用户数据政策》（Google API Services User Data Policy），包括其中的“有限使用”（Limited Use）要求。我们不会将您的 Gmail 数据用于广告，不会出售，也不会有任何人阅读。",
    revoke: "您可以随时通过“断开 Gmail”断开 Gmail，或在 Google 账号的“安全性”>“有权访问您账号的第三方应用”中移除 Money Plan 的访问权限。任何页面底部的“删除账号”会删除您的账号及其中保存的所有内容。",
  },

  contact: {
    heading: "问题",
    body: "请在本项目的公开 GitHub 页面上提交 issue。",
  },
};
