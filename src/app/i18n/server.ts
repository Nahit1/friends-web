import { cookies } from "next/headers";
import { dictionaries, LANG_COOKIE, type Lang } from "./dictionary";

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return value === "en" ? "en" : "tr";
}

export async function getDictionary() {
  const lang = await getLang();
  return { lang, t: dictionaries[lang] };
}
