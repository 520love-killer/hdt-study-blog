/**
 * Agent 环境变量诊断脚本
 * 只检查本地配置，不向网络发送真实请求
 * 支持 DeepSeek、Moonshot/Kimi、GML/GLM legacy
 */

import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

const root = process.cwd();
const envLocalPath = resolve(root, ".env.local");

console.log("========================================");
console.log("Agent 环境变量诊断");
console.log("========================================\n");

let envContent = "";

if (existsSync(envLocalPath)) {
  envContent = readFileSync(envLocalPath, "utf-8");
  console.log("✅ .env.local 存在");
} else {
  console.log("❌ .env.local 不存在");
  console.log("   请复制 .env.example 为 .env.local 并填入配置：\n   cp .env.example .env.local\n");
}

function getEnv(key) {
  const val = process.env[key]?.trim() || "";
  if (val) return val;
  if (!envContent) return "";
  const match = envContent.match(new RegExp(`^${key}=(.*)$`, "m"));
  return match ? match[1].trim() : "";
}

function maskKey(key) {
  if (!key || key.length < 12) return "(空或无效)";
  return `${key.slice(0, 8)}...${key.slice(-4)}`;
}

// ---- 读取各 Provider 配置 ----
const deepseekKey = getEnv("DEEPSEEK_API_KEY");
const deepseekBase = getEnv("DEEPSEEK_BASE_URL");
const deepseekModel = getEnv("DEEPSEEK_MODEL");

const moonshotKey = getEnv("MOONSHOT_API_KEY");
const moonshotBase = getEnv("MOONSHOT_BASE_URL");
const moonshotModel = getEnv("MOONSHOT_MODEL");

const glmKey = getEnv("GML_API_KEY") || getEnv("GLM_API_KEY");
const glmBase = getEnv("GML_BASE_URL") || getEnv("GLM_BASE_URL");
const glmModel = getEnv("GML_MODEL") || getEnv("GLM_MODEL");

// ---- 确定活跃 Provider ----
let activeProvider = null;

if (deepseekKey) {
  activeProvider = "deepseek";
  console.log("\n📋 当前配置：DeepSeek\n");
  console.log(`  DEEPSEEK_API_KEY: ${maskKey(deepseekKey)}`);
  console.log(`  DEEPSEEK_BASE_URL: ${deepseekBase || "(默认 https://api.deepseek.com/v1)"}`);
  console.log(`  DEEPSEEK_MODEL: ${deepseekModel || "(默认 deepseek-chat)"}`);
} else if (moonshotKey) {
  activeProvider = "moonshot";
  console.log("\n📋 当前配置：Moonshot / Kimi\n");
  console.log(`  MOONSHOT_API_KEY: ${maskKey(moonshotKey)}`);
  console.log(`  MOONSHOT_BASE_URL: ${moonshotBase || "(默认 https://api.moonshot.cn/v1)"}`);
  console.log(`  MOONSHOT_MODEL: ${moonshotModel || "(默认 kimi-k2.6)"}`);
} else if (glmKey) {
  activeProvider = "legacy";
  console.log("\n📋 当前配置：Legacy GML / GLM\n");
  console.log(`  API_KEY: ${maskKey(glmKey)}`);
  console.log(`  BASE_URL: ${glmBase || "(未设置)"}`);
  console.log(`  MODEL: ${glmModel || "(未设置)"}`);
} else {
  console.log("\n📋 未配置任何 API Key — Agent 将以 Mock 模式运行");
}

// ---- 逐项检查 ----
console.log("\n🔍 配置检查\n");

// === DeepSeek 检查 ===
if (activeProvider === "deepseek") {
  const base = deepseekBase || "https://api.deepseek.com/v1";

  if (base.includes("api.kimi.com/coding")) {
    console.log("  ❌ DEEPSEEK_BASE_URL 误指向 Kimi Code 节点！请改为 https://api.deepseek.com/v1");
  } else if (base.includes("deepseek")) {
    console.log("  ✅ Base URL 指向 DeepSeek，格式正常");
  } else {
    console.log("  ⚠️ 警告：DEEPSEEK_BASE_URL 不像 DeepSeek 官方地址，当前：" + base);
  }

  if (deepseekKey.startsWith("sk-kimi-")) {
    console.log("  ⚠️ 警告：DEEPSEEK_API_KEY 以 sk-kimi- 开头，这是 Kimi Code Key，不是 DeepSeek Key！");
  } else if (deepseekKey.startsWith("sk-")) {
    console.log("  ✅ Key 前缀正常（sk-），应为 DeepSeek 开放平台 Key");
  }
}

// === Moonshot 检查（仅在启用时） ===
if (activeProvider === "moonshot" && moonshotKey) {
  const base = moonshotBase || "https://api.moonshot.cn/v1";

  if (base.includes("api.kimi.com/coding")) {
    console.log("  ❌ MOONSHOT_BASE_URL 错误！这是 Kimi Code / Claude Code 节点地址。");
    console.log("     网页 Agent 需要使用 Moonshot 普通开放平台 API：");
    console.log("       https://api.moonshot.cn/v1");
    console.log("     或国际站：");
    console.log("       https://api.moonshot.ai/v1");
  } else if (base.includes("moonshot") || base.includes("deepseek")) {
    console.log("  ✅ Base URL 格式正常");
  } else {
    console.log("  ⚠️ 警告：MOONSHOT_BASE_URL 不像 Moonshot 官方地址，当前：" + base);
  }

  if (moonshotKey.startsWith("sk-kimi-")) {
    console.log("  ⚠️ 警告：MOONSHOT_API_KEY 以 sk-kimi- 开头，这是 Kimi Code Key！");
    console.log("     Kimi Code Key 用于 Claude Code / CC Switch，不能用于 Moonshot 普通 API。");
    console.log("     请前往 https://platform.moonshot.cn/ 申请普通开放平台 API Key。");
  } else if (moonshotKey.startsWith("sk-")) {
    console.log("  ✅ Key 前缀正常（sk-），应为 Moonshot 开放平台 Key");
  }
}

// === 多 Key 同时配置警告 ===
if (deepseekKey && moonshotKey) {
  console.log("  ℹ️  同时检测到 DeepSeek 和 Moonshot Key，当前优先使用 DeepSeek");
}

console.log("\n📖 获取 API Key\n");
console.log("  DeepSeek 开放平台：  https://platform.deepseek.com/");
console.log("  Moonshot 国内站：    https://platform.moonshot.cn/");
console.log("  Moonshot 国际站：    https://platform.moonshot.ai/");
console.log("\n  注意：Kimi Code / Claude Code 的 Key（sk-kimi- 开头）不适用于网页 Agent。");
console.log("\n  修改 .env.local 后，必须重启开发服务器：npm run dev");
console.log("\n========================================");
