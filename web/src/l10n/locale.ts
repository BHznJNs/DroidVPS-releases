import { configureLocalization, msg } from "@lit/localize";
export const { getLocale, setLocale } = configureLocalization({
  sourceLocale: "zh-CN",
  targetLocales: ["en"],
  loadLocale: () => import("./en"),
});
type Locale = "zh-CN" | "en";
const key = "droidvps-lang";
export async function changeLanguage(locale: Locale) {
  await setLocale(locale);
  document.documentElement.lang = getLocale();
  document.title = msg("DroidVPS 口袋服务器 · 让闲置手机派上用场", {
    id: "title",
  });
  try {
    localStorage.setItem(key, getLocale());
  } catch {
    /* Storage is optional. */
  }
}
export function preferredLanguage(): Locale {
  try {
    if (localStorage.getItem(key) === "en") return "en";
  } catch {
    /* Use the source language. */
  }
  return "zh-CN";
}
