import type { NextConfig } from 'next';

/*
 * 정적 내보내기.
 *
 * 이 앱이 서버에서 하던 일은 '오늘' 을 최신으로 유지하는 것 하나뿐이었고,
 * 그 하나 때문에 화면을 여는 모든 요청이 Worker 를 깨웠다. 지금은 '오늘' 을
 * 브라우저가 정하므로(src/lib/use-today.ts) HTML 에 날짜가 들어가지 않고,
 * 전부 미리 구워 out/ 으로 내보낸다. wrangler 는 그 폴더를 정적 파일로만
 * 올린다 — Worker 가 없다 (wrangler.jsonc 참고).
 */
const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  /*
   * Workers 에는 Next 의 이미지 최적화 서버가 없다.
   * 이 앱이 next/image 로 다루는 것은 base map SVG 한 장뿐이라
   * 최적화해서 얻을 것이 없다. 원본을 그대로 내보낸다.
   */
  images: { unoptimized: true },
};

export default nextConfig;
