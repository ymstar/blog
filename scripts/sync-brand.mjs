#!/usr/bin/env node
/**
 * 同步 @ymstar/brand 轻量化 Web 品牌资产与设计令牌到本地仓库。
 *
 * 注意：本仓库 ymstar/blog 为 PUBLIC 公开仓，而 @ymstar/brand (ymstar/ymstar-brand) 为 PRIVATE 私有仓。
 * 为确保 Vercel / 公开 CI 无 token 时也能正常构建，已同步的轻量化静态资产与 tokens.css 直接提交在仓库中；
 * 仅在本地需要升级品牌资产时手动运行 `npm run brand:sync`。
 *
 * 用法：
 *   npm run brand:sync
 *   npm run brand:sync -- --source /path/to/ymstar-brand
 *   YMSTAR_BRAND_DIR=/path/to/ymstar-brand npm run brand:sync
 *   npm run brand:sync -- --from-github [--ref v1.0.0]
 *   npm run brand:sync -- --dry-run
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_GITHUB_REPO = 'https://github.com/ymstar/ymstar-brand.git';
const DEFAULT_GITHUB_REF = 'v1.0.0';

function parseArgs(argv) {
  const opts = {
    source: process.env.YMSTAR_BRAND_DIR || null,
    fromGithub: false,
    repo: DEFAULT_GITHUB_REPO,
    ref: DEFAULT_GITHUB_REF,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      opts.help = true;
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--from-github') {
      opts.fromGithub = true;
    } else if (arg === '--source' || arg.startsWith('--source=')) {
      opts.source = arg.includes('=') ? arg.slice('--source='.length) : argv[++i];
    } else if (arg === '--repo' || arg.startsWith('--repo=')) {
      opts.repo = arg.includes('=') ? arg.slice('--repo='.length) : argv[++i];
    } else if (arg === '--ref' || arg.startsWith('--ref=')) {
      opts.ref = arg.includes('=') ? arg.slice('--ref='.length) : argv[++i];
    } else {
      throw new Error(`未知参数: ${arg}`);
    }
  }

  return opts;
}

function isValidBrandDir(dir) {
  if (!dir) return false;
  return (
    fs.existsSync(path.join(dir, 'bin/ymstar-brand-sync.mjs')) &&
    fs.existsSync(path.join(dir, 'dist/tokens.css'))
  );
}

function resolveLocalBrandDir(explicitSource) {
  const candidates = [
    explicitSource ? path.resolve(explicitSource) : null,
    path.resolve(REPO_ROOT, '../ymstar-brand'),
    path.resolve(REPO_ROOT, '../../projects/ymstar-brand'),
    path.resolve(REPO_ROOT, '../../../projects/ymstar-brand'),
    path.join(os.homedir(), 'orca/projects/ymstar-brand'),
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (isValidBrandDir(candidate)) {
      return candidate;
    }
  }
  return null;
}

function cloneFromGithub(repo, ref) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ymstar-brand-'));
  console.log(`[brand:sync] 正在拉取 ${repo} (${ref}) 到临时目录...`);
  execFileSync('git', ['clone', '--depth', '1', '--branch', ref, repo, tmpDir], {
    stdio: 'inherit',
  });
  if (!isValidBrandDir(tmpDir)) {
    fs.rmSync(tmpDir, { recursive: true, force: true });
    throw new Error('拉取到的 ymstar-brand 缺少 bin/ymstar-brand-sync.mjs 或 dist/tokens.css');
  }
  return tmpDir;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      [
        '用法: npm run brand:sync -- [options]',
        '',
        '选项:',
        '  --source <dir>   指定本机 ymstar-brand 仓库路径（也可通过 YMSTAR_BRAND_DIR 环境变量指定）',
        `  --from-github    从私有仓库拉取同步（默认 ${DEFAULT_GITHUB_REPO} @ ${DEFAULT_GITHUB_REF}，需本机已配置 GitHub 鉴权）`,
        '  --repo <url>     配合 --from-github 指定仓库地址',
        '  --ref <tag>      配合 --from-github 指定分支或标签',
        '  --dry-run        仅预览，不写入文件',
      ].join('\n'),
    );
    return;
  }

  let brandDir = opts.fromGithub ? null : resolveLocalBrandDir(opts.source);
  let shouldCleanup = false;

  if (!brandDir && opts.fromGithub) {
    brandDir = cloneFromGithub(opts.repo, opts.ref);
    shouldCleanup = true;
  }

  if (!brandDir) {
    console.error('[brand:sync] 未找到可用的 @ymstar/brand 仓库目录。');
    console.error('请通过以下任一方式指定来源：');
    console.error('  1) 本机路径: YMSTAR_BRAND_DIR=/path/to/ymstar-brand npm run brand:sync');
    console.error('  2) 显式参数: npm run brand:sync -- --source /path/to/ymstar-brand');
    console.error('  3) GitHub 私有仓: npm run brand:sync -- --from-github');
    process.exit(1);
  }

  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(brandDir, 'package.json'), 'utf8'));
    const syncCli = path.join(brandDir, 'bin/ymstar-brand-sync.mjs');
    const brandOutDir = path.join(REPO_ROOT, 'public/brand');

    const syncArgs = [syncCli, '--preset', 'web', '--out', brandOutDir, '--clean'];
    if (opts.dryRun) syncArgs.push('--dry-run');

    console.log(`[brand:sync] 来源: ${brandDir} (@ymstar/brand v${pkg.version})`);
    execFileSync(process.execPath, syncArgs, { stdio: 'inherit' });

    const tokensSrc = path.join(brandDir, 'dist/tokens.css');
    const tokensDest = path.join(REPO_ROOT, 'src/styles/brand-tokens.css');

    const rootIconCopies = [
      [path.join(brandDir, 'assets/web/icons/favicon.ico'), path.join(REPO_ROOT, 'public/favicon.ico')],
      [path.join(brandDir, 'assets/web/icons/icon-192.png'), path.join(REPO_ROOT, 'public/favicon.png')],
      [
        path.join(brandDir, 'assets/web/icons/apple-touch-icon.png'),
        path.join(REPO_ROOT, 'public/apple-touch-icon.png'),
      ],
    ];

    if (opts.dryRun) {
      console.log(`[brand:sync] DRY-RUN | 将复制 dist/tokens.css -> src/styles/brand-tokens.css`);
      for (const [, dest] of rootIconCopies) {
        console.log(`[brand:sync] DRY-RUN | 将同步根路径兼容图标 -> ${path.relative(REPO_ROOT, dest)}`);
      }
      return;
    }

    const tokensRaw = fs.readFileSync(tokensSrc, 'utf8');
    const banner = `/* Synced from @ymstar/brand v${pkg.version} via \`npm run brand:sync\`. Do not edit manually. */\n`;
    fs.mkdirSync(path.dirname(tokensDest), { recursive: true });
    fs.writeFileSync(tokensDest, `${banner}${tokensRaw}`, 'utf8');

    for (const [src, dest] of rootIconCopies) {
      fs.copyFileSync(src, dest);
    }

    console.log('[brand:sync] 已同步 src/styles/brand-tokens.css 及 public/ 根路径兼容图标。');
  } finally {
    if (shouldCleanup && brandDir) {
      fs.rmSync(brandDir, { recursive: true, force: true });
    }
  }
}

main();
