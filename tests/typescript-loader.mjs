import { access } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const TYPESCRIPT_EXTENSIONS = [".ts", ".tsx"];

export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (error) {
    const isRelative = specifier.startsWith("./") || specifier.startsWith("../");
    const isMissingModule = error?.code === "ERR_MODULE_NOT_FOUND";

    if (!isRelative || !isMissingModule || !context.parentURL) throw error;

    for (const extension of TYPESCRIPT_EXTENSIONS) {
      const candidate = new URL(`${specifier}${extension}`, context.parentURL);

      try {
        await access(fileURLToPath(candidate));
        return nextResolve(candidate.href, context);
      } catch {
        // Se încearcă următoarea extensie acceptată.
      }
    }

    throw error;
  }
}
