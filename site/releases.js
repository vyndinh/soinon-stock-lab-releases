const repositoryBase = "https://github.com/vyndinh/soinon-stock-lab-releases/";
const releaseBase = `${repositoryBase}releases/`;
const sha256Pattern = /^[a-f0-9]{64}$/;
const supportedProductIdentities = new Set([
  "Vietnam Stock Lab|vietnam-stock-lab",
  "Vietnam Stock Lab|soinon-stock-lab",
  "Soinon Stock Lab|soinon-stock-lab",
]);

function validateURLWithBase(value, field, base) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${field} is not a valid URL`);
  }

  if (parsed.protocol !== "https:" || !parsed.href.startsWith(base)) {
    throw new Error(`${field} must use the official HTTPS repository`);
  }
  return parsed.href;
}

export function validateRepositoryURL(value, field) {
  return validateURLWithBase(value, field, repositoryBase);
}

export function validatePublicURL(value, field) {
  return validateURLWithBase(value, field, releaseBase);
}

export function validateManifestURL(value, field) {
  if (value !== "./releases.json") {
    throw new Error(`${field} must use the official same-origin manifest`);
  }
  return value;
}

export function validateManifest(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("manifest must be an object");
  }
  if (input.schema_version !== 1) {
    throw new Error("unsupported manifest schema");
  }
  const productIdentity = `${input.product?.name}|${input.product?.slug}`;
  if (!supportedProductIdentities.has(productIdentity) ||
      input.product?.command !== "vnt") {
    throw new Error("unexpected product identity");
  }
  if (typeof input.version !== "string" || !input.version) {
    throw new Error("manifest version is missing");
  }
  if (typeof input.tag !== "string" || !input.tag.startsWith("v")) {
    throw new Error("manifest tag is invalid");
  }
  if (!['prerelease', 'stable'].includes(input.channel)) {
    throw new Error("manifest channel is invalid");
  }
  if (Number.isNaN(Date.parse(input.published_at))) {
    throw new Error("manifest publication time is invalid");
  }

  const releaseNotesURL = validatePublicURL(input.release_notes_url, "release_notes_url");
  const checksumsURL = validatePublicURL(input.checksums_url, "checksums_url");
  const tagPath = encodeURIComponent(input.tag);
  if (releaseNotesURL !== `${releaseBase}tag/${tagPath}`) {
    throw new Error("release_notes_url does not match the manifest tag");
  }
  const assetsBase = `${releaseBase}download/${tagPath}/`;
  if (checksumsURL !== `${assetsBase}checksums.txt`) {
    throw new Error("checksums_url does not match the manifest tag");
  }
  if (!Array.isArray(input.artifacts) || input.artifacts.length === 0) {
    throw new Error("manifest has no downloadable artifacts");
  }

  const artifacts = input.artifacts.map((artifact, index) => {
    if (!artifact || typeof artifact !== "object") {
      throw new Error(`artifact ${index + 1} is invalid`);
    }
    if (!['darwin', 'windows', 'linux'].includes(artifact.os)) {
      throw new Error(`artifact ${index + 1} has an unsupported OS`);
    }
    if (!['amd64', 'arm64'].includes(artifact.arch)) {
      throw new Error(`artifact ${index + 1} has an unsupported architecture`);
    }
    if (typeof artifact.filename !== "string" || !artifact.filename) {
      throw new Error(`artifact ${index + 1} has no filename`);
    }
    if (!Number.isSafeInteger(artifact.size_bytes) || artifact.size_bytes <= 0) {
      throw new Error(`artifact ${index + 1} has an invalid size`);
    }
    if (!sha256Pattern.test(artifact.sha256)) {
      throw new Error(`artifact ${index + 1} has an invalid SHA-256 value`);
    }

    const downloadURL = validatePublicURL(artifact.download_url, `artifact ${index + 1} download_url`);
    const sbomURL = validatePublicURL(artifact.sbom_url, `artifact ${index + 1} sbom_url`);
    const suffix = `_${artifact.os}_${artifact.arch}`;
    const stem = `${input.product.slug}_${input.version}${suffix}`;
    const extensions = artifact.os === "windows" ? [".zip"] : [".tar.xz", ".tar.gz"];
    if (!/^[a-zA-Z0-9][a-zA-Z0-9.-]*$/.test(input.version) || input.tag !== `v${input.version}` ||
        !extensions.some((ext) => artifact.filename === stem + ext)) {
      throw new Error(`artifact ${index + 1} filename does not match the platform and version`);
    }
    if (downloadURL !== assetsBase + artifact.filename || sbomURL !== downloadURL + ".spdx.json") {
      throw new Error(`artifact ${index + 1} URL does not match the manifest tag`);
    }

    return {
      ...artifact,
      download_url: downloadURL,
      sbom_url: sbomURL,
    };
  });

  return { ...input, release_notes_url: releaseNotesURL, checksums_url: checksumsURL, artifacts };
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes;
  let unit = "B";
  for (const candidate of units) {
    value /= 1024;
    unit = candidate;
    if (value < 1024) break;
  }
  return `${value.toFixed(value >= 10 ? 1 : 2)} ${unit}`;
}

export function platformLabel(os, arch) {
  const operatingSystems = { darwin: "macOS", windows: "Windows", linux: "Linux" };
  const architectures = { arm64: os === "darwin" ? "Apple Silicon / ARM64" : "ARM64", amd64: os === "darwin" ? "Intel / x64" : "x64 (AMD / Intel)" };
  return `${operatingSystems[os] ?? os} — ${architectures[arch] ?? arch}`;
}

export function firstLaunchCommands(artifact) {
  const archiveDirectory = artifact.filename.replace(/\.(?:tar\.gz|tar\.xz|zip)$/, "");
  if (!archiveDirectory || archiveDirectory === artifact.filename) {
    throw new Error("artifact filename has an unsupported archive format");
  }

  if (artifact.os === "windows") {
    return [
      'Set-Location "$HOME\\Downloads"',
      `Expand-Archive -LiteralPath ".\\${artifact.filename}" -DestinationPath "."`,
      `Set-Location ".\\${archiveDirectory}"`,
      ".\\vnt.exe version",
      ".\\vnt.exe doctor",
      ".\\vnt.exe tui",
    ].join("\n");
  }

  return [
    "cd ~/Downloads",
    `${artifact.filename.endsWith(".tar.xz") ? "tar -xJf" : "tar -xzf"} ${artifact.filename}`,
    `cd ${archiveDirectory}`,
    "chmod +x ./vnt",
    "./vnt version",
    "./vnt doctor",
    "./vnt tui",
  ].join("\n");
}

export function verifyChecksumCommand({ os, filename, sha256 }) {
  if (!sha256Pattern.test(sha256) || !/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(filename)) {
    throw new Error("Invalid checksum or archive name");
  }
  if (os === "windows") {
    return `if ((Get-FileHash -LiteralPath "$HOME\\Downloads\\${filename}" -Algorithm SHA256 -ErrorAction Stop).Hash -ne '${sha256}') { throw 'SHA-256 mismatch' } else { 'SHA-256 OK' }`;
  }
  const tool = os === "darwin" ? "shasum -a 256" : "sha256sum";
  return `(cd "$HOME/Downloads" && printf '%s  %s\\n' '${sha256}' '${filename}' | ${tool} -c -)`;
}

export function desktopOS({ userAgent = "", platform = "", maxTouchPoints = 0 }) {
  const device = `${userAgent} ${platform}`;
  if (/Android|iPad|iPhone|iPod|CrOS|Windows Phone/i.test(device) ||
      (/Mac/i.test(platform) && maxTouchPoints > 1)) return null;
  if (/Macintosh|MacIntel|MacPPC|Mac68K/i.test(device)) return "darwin";
  if (/Win32|Win64|Windows/i.test(device)) return "windows";
  if (/Linux/i.test(device)) return "linux";
  return null;
}

export function pickRecommendedArtifact(artifacts, os, platform = "") {
  // MacIntel is also reported on Apple Silicon. An OS match alone cannot identify the CPU.
  const arch = /arm64|aarch64/i.test(platform) ? "arm64"
    : /x86_64|amd64/i.test(platform) ? "amd64" : null;
  return artifacts.find((a) => a.os === os && a.arch === arch) ?? null;
}
