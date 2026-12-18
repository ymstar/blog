/**
 * @ymstar/brand 轻量化 Web 资产路径与双 IP 静态元数据（零外部依赖，兼容公开仓库 CI 构建）。
 * 资产文件由本地 `npm run brand:sync` 从 @ymstar/brand 同步到 `public/brand/`。
 */

export const BRAND_BASE = '/brand';

export const BRAND_ICONS = {
  faviconIco: `${BRAND_BASE}/web/icons/favicon.ico`,
  favicon16: `${BRAND_BASE}/web/icons/favicon-16x16.png`,
  favicon32: `${BRAND_BASE}/web/icons/favicon-32x32.png`,
  appleTouchIcon: `${BRAND_BASE}/web/icons/apple-touch-icon.png`,
  icon192: `${BRAND_BASE}/web/icons/icon-192.png`,
  icon512: `${BRAND_BASE}/web/icons/icon-512.png`,
  ogBrandCard: `${BRAND_BASE}/web/icons/og-brand-card.png`,
} as const;

export const BRAND_WORDMARKS = {
  cornerLight: `${BRAND_BASE}/web/webp/wordmarks/adai-corner-light.webp`,
  cornerDark: `${BRAND_BASE}/web/webp/wordmarks/adai-corner-dark.webp`,
  brushBanner: `${BRAND_BASE}/web/webp/wordmarks/adai-brush-banner.webp`,
} as const;

export const BRAND_MASCOTS = {
  adai: {
    avatarMint: `${BRAND_BASE}/web/webp/mascots/adai/adai-3d-avatar-mint.webp`,
    avatarDark: `${BRAND_BASE}/web/webp/mascots/adai/adai-3d-avatar.webp`,
    thumbsUpBust: `${BRAND_BASE}/web/webp/mascots/adai/poses/thumbs-up-bust.webp`,
  },
  daimaoegg: {
    avatarMint: `${BRAND_BASE}/web/webp/mascots/daimaoegg/daimaoegg-avatar-mint.webp`,
    avatarDark: `${BRAND_BASE}/web/webp/mascots/daimaoegg/daimaoegg-avatar-dark.webp`,
    avatarAlpha: `${BRAND_BASE}/web/webp/mascots/daimaoegg/daimaoegg-avatar-alpha.webp`,
    peekBust: `${BRAND_BASE}/web/webp/mascots/daimaoegg/poses/peek-bust.webp`,
  },
} as const;

export const BRAND_DUAL_IP = [
  {
    id: 'adai',
    name: '3D 阿呆',
    role: '主 IP',
    avatar: BRAND_MASCOTS.adai.avatarMint,
    summary: '全平台主视觉与主头像，负责个人站、知识站、视频封面与片尾出镜，代表冷静务实的工程实战派。',
  },
  {
    id: 'daimaoegg',
    name: '呆毛蛋',
    role: '搭档 IP',
    avatar: BRAND_MASCOTS.daimaoegg.avatarMint,
    summary: '头顶一撮呆毛的圆手小搭档，在视频正片与页面边角探头观察、接梗互动，为硬核内容留一点轻巧的呼吸感。',
  },
] as const;
