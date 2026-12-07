import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "隐私",
  updated: "最后更新：2026 年 12 月",
  intro: "Taka Plan 免费使用，没有用户账户。本页说明哪些数据留在您的手机上、哪些会到达我们的服务器，以及 Gmail 登录如何运作。",

  device: {
    heading: "留在您手机上的数据",
    body: "您的回答、计划、余额、收支记录和消费预算只保存在这台设备的这个浏览器中。在浏览器中清除本网站数据即会删除它们。我们看不到，也无法恢复。",
  },

  server: {
    heading: "到达我们服务器的数据",
    body: "我们的服务器只发送应用本身、费率表和各国数据，不保留任何关于您的回答、资金或邮件的记录。",
  },

  gmail: {
    heading: "Gmail 登录",
    body: "如果您选择“使用 Google 登录”，Google 会请您允许 Taka Plan 读取您的邮件（只读）。之后您的手机直接向 Gmail 获取银行提醒邮件，读取金额、日期以及是入账还是扣款，并添加到这台设备上的收支记录中。邮件本身不会被保存，也不会有任何内容发送到我们的服务器或其他任何人。",
    token: "Google 登录密钥仅在应用打开期间保存在手机内存中，有效期约一小时。我们永远看不到您的 Google 密码。",
    limitedUse:
      "Taka Plan 对从 Google API 获取的信息的使用和传输，遵守《Google API 服务用户数据政策》（Google API Services User Data Policy），包括其中的“有限使用”（Limited Use）要求。我们不会将您的 Gmail 数据用于广告，不会出售，也不会有任何人阅读。",
    revoke: "您可以随时通过“断开 Gmail”断开连接，或在 Google 账号的“安全性”>“有权访问您账号的第三方应用”中移除 Taka Plan 的访问权限。",
  },

  contact: {
    heading: "问题",
    body: "请在本项目的公开 GitHub 页面上提交 issue。",
  },
};
