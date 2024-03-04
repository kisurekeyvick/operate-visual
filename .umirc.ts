import { defineConfig } from "umi";

export default defineConfig({
  routes: [
    { path: "/", redirect: "/fas/fasChart" },
    { path: "/fas", redirect: "/fas/fasChart" },
    {
      path: "/fas", 
      component: "@/pages/admin/index",
      routes: [
        { 
            path: '/fas/fireLinkage',
            label: 'DataV',
            component: '@/pages/admin/fireLinkage',
        },
        {
          path: '/fas/fasChart',
          label: 'FasChart',
          component: '@/pages/admin/fasChart',
        },
      ]
    },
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
  favicons: ['/favicon.ico'],
  title: 'fas系统',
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
    '/fas-api': {
      'target': 'http://dev.unint32.com:8079',
      'changeOrigin': true,
      'pathRewrite': { '^/fas-api' : '/fas-api' },
    },
  }
});
