// electron-builder afterPack hook: ad-hoc signs the macOS app (no Apple certificate).
// Without a valid signature, macOS on Apple Silicon reports the renamed Electron app as "damaged".
// Deutsche Fassung: on a Mac the built-in `codesign` is used; on Linux, rcodesign as before.
const { execFileSync } = require("node:child_process");
const path = require("node:path");

exports.default = async function adhocSign(context) {
  if (context.electronPlatformName !== "darwin") return;
  // Universal build: electron-builder first packs an x64 and an arm64 app in temporary folders and
  // then merges them. Those intermediate apps must stay unsigned, otherwise their signature files
  // differ and the merge fails; only the merged universal app gets signed.
  if (/-temp$/.test(path.basename(context.appOutDir))) return;
  const app = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.app`);
  try {
    if (process.platform === "darwin" && !process.env.RCODESIGN) {
      execFileSync("codesign", ["--force", "--deep", "--sign", "-", app], { stdio: "inherit" });
    } else {
      execFileSync(process.env.RCODESIGN || "rcodesign", ["sign", app], { stdio: "inherit" });
    }
  } catch (error) {
    throw new Error(
      `ad-hoc signing of ${app} failed (${error.message}). On Linux install rcodesign or set RCODESIGN; ` +
        "without a valid signature macOS on Apple Silicon reports the app as damaged.",
    );
  }
};
