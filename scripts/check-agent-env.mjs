/**
 * Agent 环境变量诊断脚本
 * 只检查本地配置，不向网络发送真实请求
 */

import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

const root = process.cwd();
const envLocalPath = resolve(root, ".env.local");
const envExamplePath = resolve(root, ".env.example");

console.log("========================================");
console.log("Agent 环境变量诊断");
console.log("========================================\n");

let envContent = "";
let hasEnvLocal = false;

if (existsSync(envLocalPath)) {
  hasEnvLocal = true;
  envContent = readFileSync(envLocalPath, "utf-8");
  console.log("✅ .env.local 存在");
} else {
  console.log("❌ .env.local 不存在");
  console.log(`   请复制 .env.example 为 .env.local 并填入配置：\n   cp .env.example .env.local\n`);
}

function getEnv(key) {
  // 优先读取 process.env（如果 .env.local 已被加载）
  const val = process.env[key]?.trim() || "";
  if (val) return val;

  // 否则手动解析 .env.local 文件内容
  if (!envContent) return "";
  const match = envContent.match(new RegExp(`^${key}=(.*)$`, "m"));
  return match ? match[1].trim() : "";
}

function maskKey(key) {
  if (!key || key.length < 12) return "(空或无效)";
  return `${key.slice(0, 6)}...${key.slice(-4)}`;
}

const moonshotKey = getEnv("MOONSHOT_API_KEY");
const moonshotBase = getEnv("MOONSHOT_BASE_URL");
const moonshotModel = getEnv("MOONSHOT_MODEL");

const gmlKey = getEnv("GML_API_KEY");
const glmKey = getEnv("GLM_API_KEY");

console.log("\n📋 当前配置\n");

if (moonshotKey) {
  console.log(`  MOONSHOT_API_KEY: ${maskKey(moonshotKey)}`);
  console.log(`  MOONSHOT_BASE_URL: ${moonshotBase || "(未设置，默认 https://api.moonshot.cn/v1)"}`);
  console.log(`  MOONSHOT_MODEL: ${moonshotModel || "(未设置，默认 kimi-k2.6)"}`);
} else if (gmlKey || glmKey) {
  const key = gmlKey || glmKey;
  const base = getEnv("GML_BASE_URL") || getEnv("GLM_BASE_URL");
  const model = getEnv("GML_MODEL") || getEnv("GLM_MODEL");
  console.log(`  使用兼容变量 (GML/GLM)`);
  console.log(`  API_KEY: ${maskKey(key)}`);
  console.log(`  BASE_URL: ${base || "(未设置)"}`);
  console.log(`  MODEL: ${model || "(未设置)"}`);
} else {
  console.log("  ❌ 未配置任何 API Key");
  console.log("     Agent 将以 Mock 模式运行");
}

const effectiveBase = moonshotBase || getEnv("GML_BASE_URL") || getEnv("GLM_BASE_URL") || "";

console.log("\n🔍 配置检查\n");

if (effectiveBase.includes("api.kimi.com/coding")) {
  console.log("  ❌ 严重：检测到 Base URL 是 Kimi Code / Claude Code 节点！");
  console.log("     地址：", effectiveBase);
  console.log("     这是 Claude Code 的 Kimi Code 地址，不适合网页 Agent。");
  console.log("     网页 Agent 需要使用 Moonshot 普通开放平台 API：");
  console.log("       https://api.moonshot.cn/v1");
  console.log("     或国际站：");
  console.log("       https://api.moonshot.ai/v1");
} else if (effectiveBase && !effectiveBase.includes("moonshot")) {
  console.log("  ⚠️ 警告：Base URL 看起来不像是 Moonshot 官方地址");
  console.log("     当前：", effectiveBase);
  console.log("     如果是 Moonshot，建议设置为 https://api.moonshot.cn/v1");
} else if (effectiveBase) {
  console.log("  ✅ Base URL 格式正常");
}

if (moonshotKey && moonshotKey.startsWith("sk-kimi-")) {
  console.log("  ⚠️ 警告：MOONSHOT_API_KEY 以 sk-kimi- 开头，这可能是 Kimi Code Key");
  console.log("     Kimi Code Key 用于 Claude Code / CC Switch，不能用于 Moonshot 普通 API。");
  console.log("     请前往 https://platform.moonshot.cn/ 申请普通开放平台 API Key。");
}

console.log("\n📖 参考\n");
console.log("  网页 Agent 使用 Moonshot 普通开放平台 API：");
console.log("    https://platform.moonshot.cn/  （国内站）");
console.log("    https://platform.moonshot.ai/  （国际站）");
console.log("\n  Claude Code / Kimi Code 配置与此无关：");
console.log("    https://api.kimi.com/coding/");
console.log("\n  修改 .env.local 后，必须重启开发服务器：");
console.log("    npm run dev");
console.log("\n========================================");
