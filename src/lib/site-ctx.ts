import { LAUNCH, facts } from "@/data/facts";
import type { Ctx } from "@/lib/rich";

/** The live facts and launch state, for a language. Tests pass their own Ctx to resolve(). */
export const siteCtx = (locale: Ctx["locale"]): Ctx => ({ facts, launch: LAUNCH, locale });
