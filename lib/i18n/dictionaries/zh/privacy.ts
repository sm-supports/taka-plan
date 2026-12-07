import type { Dictionary } from "../../types";

/** Privacy policy, including the Google API Limited Use disclosure needed for Gmail sign-in. */
export const privacy: Dictionary["privacy"] = {
  title: "隐私",
  updated: "最后更新：2026 年 12 月 8 日",
  intro: "Money Plan 是免费的。您使用 Google 账号登录。本页说明哪些内容会保存到您的账号、Gmail 访问权限的用途、谁能看到您的数据、数据如何受到保护，以及如何删除全部内容。",

  device: {
    heading: "保存了什么，保存在哪里",
    body: "您的回答、计划、余额、交易记录和支出预算会保存在此浏览器和您的 Money Plan 账号中，在您登录的每台设备上都能看到。您的账号保存在我们的服务器（Cloudflare）上，并与您 Google 账号的 ID、姓名、邮箱地址和头像关联。",
  },

  server: {
    heading: "谁能看到",
    body: "只有登录了自己 Google 账号的您。我们不出售您的数据，不展示广告，也不与任何人分享。退出登录会从该设备上移除您的数据；在您删除账号之前，数据会一直保留在您的账号中。",
  },

  gmail: {
    heading: "Gmail 访问权限",
    body: "登录时，Google 还会请您允许 Money Plan 读取您的邮件（只读）。您可以取消勾选。如果您允许，您的浏览器会直接向 Gmail 获取银行提醒邮件：来自您银行提醒发件人的邮件、来自您添加的发件人的邮件，或主题中含有“credited”（入账）或“debited”（扣款）等字样的邮件。应用会在您的浏览器中逐封读取这些邮件，找出金额、日期、是入账还是扣款，以及邮件中显示的余额。",
    stored: "每封提醒邮件中只有以下信息会保存到您的账号：金额、日期、入账或扣款、余额，以及一段简短描述（商户名称；如果没有，则为邮件主题）。如果应用发现某封提醒邮件无法读取，它会保存发件人、主题和最多 300 个字符的简短摘录（此类提醒最多 50 封），以便您查看并手动添加；您可以随时忽略它们。您邮件中的其他任何内容都不会被保存，其他邮件也绝不会被读取。",
    token: "Google 登录密钥仅在应用打开期间保存在您浏览器的内存中，有效期约一小时。它绝不会发送到我们的服务器。我们永远看不到您的 Google 密码。",
    limitedUse:
      "Money Plan 对从 Google API 获取的信息的使用和传输，遵守《Google API 服务用户数据政策》（Google API Services User Data Policy），包括其中的“有限使用”（Limited Use）要求。Gmail 数据仅用于让您自己的余额和交易记录保持最新。它不会用于广告，不会被出售，不会有任何人阅读，不会用于开发、改进或训练人工智能或机器学习模型，也不会发送给任何人工智能服务。",
    revoke: "您可以随时通过“断开 Gmail”断开 Gmail，或在 Google 账号的“安全性”>“有权访问您账号的第三方应用”中移除 Money Plan 的访问权限。任何页面底部的“删除账号”会删除您的账号及其中保存的所有内容。",
  },

  transfer: {
    heading: "我们与谁分享数据",
    body: "您的账号数据存储在我们的托管服务提供商 Cloudflare 处，仅用于让服务正常运行。我们不会与其他任何人分享、传输或出售您的数据（包括来自 Gmail 的数据）：不会给广告商、数据经纪商、放贷机构，也不会给人工智能公司。只有在法律要求时，我们才会披露数据。",
  },

  protection: {
    heading: "您的数据如何受到保护",
    body: "与 Money Plan 之间的所有通信都使用 HTTPS。您的账号存储在 Cloudflare 的数据库中，该数据库会对静态数据进行加密。您的账号只能通过您自己的已登录会话读取；会话 Cookie 无法被脚本读取，我们的服务器只保存它的哈希值（hash）。Gmail 登录密钥绝不会离开您的浏览器。",
  },

  retention: {
    heading: "我们保留多久，以及如何删除",
    body: "只要您拥有账号，您的数据就会一直保留。“断开 Gmail”会立即停止应用读取您的邮件。“删除账号”会立即从我们的数据库中删除您的账号、您的所有会话以及其中保存的所有内容。我们托管服务提供商的数据库备份可能会保留一份副本，最长 30 天，之后将被永久删除。",
  },

  contact: {
    heading: "问题",
    body: "请发送邮件至 info@moneyplan.tech。",
  },
};
