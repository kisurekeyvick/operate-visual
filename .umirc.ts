import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { path: "/", component: "@/pages/login" },
    { path: "/dataV", component: "@/pages/dataV" },
    { path: "/*", component: "404" },
  ],
  history: {
    type: 'hash'
  },
  npmClient: 'pnpm',
  devtool: 'source-map',
  links: [
    // { rel: 'stylesheet', href: 'https://fastly.jsdelivr.net/npm/qweather-icons@1.1.1/font/qweather-icons.css' }
  ],
  scripts: [
    { src: 'https://api.map.baidu.com/api?type=webgl&v=1.0&ak=E3OBr5OxScMJviE8AOVkRVg5tpNzkMrk' },
    { src: '/src/assets/js/echarts-map-china.js' }
  ],
  favicons: ['/favicon.ico'],
  title: '智慧城市数字中心',
  publicPath: '/',
  proxy: {
    '/geoapi': {
      'target': 'https://geoapi.qweather.com',
      'changeOrigin': true,
      'pathRewrite': { '^/geoapi' : '' },
    },
    '/devapi': {
      'target': 'https://devapi.qweather.com',
      'changeOrigin': true,
      'pathRewrite': { '^/devapi' : '' },
    },
    // http://dev.unint32.com/prod-api/flexmonitor/panel/listAllPanelsPage
    '/prod-api': {
      'target': 'https://sc2.microspicy.com:8077/prod-api',
      'changeOrigin': true,
      'pathRewrite': { '^/prod-api' : '' },
    },
  }
});
