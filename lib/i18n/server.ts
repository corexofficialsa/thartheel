import "server-only";
import { cookies } from "next/headers";
import { LANG_COOKIE, toLang, type Lang } from "./lang";
import { SITE_COPY } from "./site-copy";

export async function getLang(): Promise<Lang> {
  return toLang((await cookies()).get(LANG_COOKIE)?.value);
}

export async function getCopy() {
  return SITE_COPY[await getLang()];
}
