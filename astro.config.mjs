import { defineConfig } from 'astro/config';

export default defineConfig({
  // 部署到正式域名后，可将此处替换为你的站点地址，例如 'https://blog.example.com'
  site: 'https://example.com',
  output: 'static',
  trailingSlash: 'ignore',
});
