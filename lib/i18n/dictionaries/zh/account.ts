import type { Dictionary } from "../../types";

/** Account: Google sign-in, sync across devices, sign-out and deleting the account. */
export const account: Dictionary["account"] = {
  signIn: {
    title: "登录 Money Plan",
    body: "使用您的 Google 账号登录。您的计划、余额、交易记录和预算会保存到您的账号，在您登录的任何手机或电脑上都能看到。",
    gmail: "Google 还会请求读取您的邮件（只读），以便银行提醒自动更新您的余额。您可以取消勾选，其他功能照常使用。",
    button: "使用 Google 登录",
    working: "正在登录…",
    checking: "正在检查您的账号…",
    privacy: "隐私",
    about: "关于 Money Plan",
    error: {
      denied: "已取消 Google 登录。",
      popup: "您的浏览器拦截了 Google 登录窗口。请允许此网站的弹出窗口，然后重试。",
      load: "无法连接 Google。请检查网络连接后重试。",
      server: "已通过 Google 登录，但 Money Plan 无法开始您的会话。请一分钟后重试。",
      "not-configured": "此网站尚未设置 Google 登录。",
    },
  },
  panel: {
    title: "您的账号",
    signedInAs: "已登录：{email}",
    sync: {
      idle: "已保存到您的账号",
      saving: "正在保存…",
      offline: "离线：恢复联网后会保存更改",
      error: "暂时无法保存，我们会再试一次。",
    },
    signOut: "退出登录",
    signOutHint: "退出登录会从此设备上移除您的数据，数据仍保留在您的账号中。",
    delete: "删除账号",
    deleteTitle: "删除您的账号？",
    deleteBody: "这会在所有设备上删除您的账号及其中保存的所有内容，且无法撤销。",
    deleteConfirm: "删除我的账号",
    deleteFailed: "暂时无法删除账号，请重试。",
    cancel: "取消",
  },
};
