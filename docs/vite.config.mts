import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { fileViewerRenderers } from '@file-viewer/vite-plugin'
import VueMacros from 'unplugin-vue-macros/vite'
import vike from 'vike/plugin'
import { AliasOptions, UserConfig, defineConfig, loadEnv } from 'vite'
import { appRoot, srcRoot } from './path.config'
import path from 'path'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Components from 'unplugin-vue-components/vite'
// import vueDevTools from 'vite-plugin-vue-devtools'
import { workRoot } from '@lib-env/path'
import { fixPath } from '@lib-env/build-utils'
import { createMarkdownPlugin } from '@vunk/shared/vite/markdown'
import unocss from 'unocss/vite'

const alias: AliasOptions = [
  {
    find: '#s',
    replacement: srcRoot,
  },
  {
    find: '#r',
    replacement: path.resolve(appRoot, './renderer'),
  },
  {
    find: '#p',
    replacement: path.resolve(appRoot, './pages'),
  },
  {
    find: '#e',
    replacement: path.resolve(appRoot, './examples'),
  },
  {
    find: '#',
    replacement: path.resolve(appRoot),
  },

    // 'element-plus/es': path.resolve(__dirname, 'node_modules/element-plus/es'),
  {
    find: 'element-plus/es',
    replacement: path.resolve(workRoot, 'node_modules/element-plus/es'),
  },

]

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd()) as unknown as ImportMetaEnv
  const base = `${env.VITE_BASE_URL}/`

  const config: UserConfig = {

    base,
    resolve: {
      alias,
    },
    server: {
      port: 9995,

      proxy: {
        '/api': {
          // target: 'http://192.168.111.245:9091',
          target: 'https://llm.geosophon.com',
          changeOrigin: true,
          rewrite: path => path.replace(env.VITE_BASE_PATH, '/'),
        },
      },
    },
    ssr: {
      noExternal: [
        '@vuesri-core/**',
        '@arcgis/core/**',
        '@vunk/skzz/**',
        'esri/**',
        // '@vunk/gsap/**' 只能匹配子路径，包本身仍被 external，
        // 于是 prerender 阶段由 Node 直接 import 它，撞上 esm 里的目录导入
        '@vunk/gsap',
        '@vunk/gsap/**',
      ],

    },
    build: {
      target: ['esnext'],
      // unocss 某条规则会产出 `gap:var(--vk-tables-v1-gap,)` 这种缺 fallback 的
      // 非法 CSS，lightningcss 和 esbuild 都会在 minify 阶段直接报错中断，
      // 先关掉 CSS 压缩绕开；待定位并修掉那条规则后再打开
      cssMinify: false,
    },

    plugins: [
      // vueDevTools(),

      vike(),

      fileViewerRenderers({
        copyAssets: true,
      }),

      VueMacros({
        // Vue 3.5 原生支持 defineProps<Type>()，无需 better-define 宏
        //（其依赖 TypeScript compiler API，TS7 下无法解析泛型类型）
        betterDefine: false,
        plugins: {
          vue: vue({
            include: [/\.vue$/, /\.md$/],
          }),
          vueJsx: vueJsx({}),
        },
      }),

      unocss(),

      await createMarkdownPlugin({
        base,
        demoContainerPluginSettings: {
          root: path.resolve(appRoot, './examples'),
          codeSourceTransform: fixPath,
        },
        sourceContainerPluginSettings: {
          root: path.resolve(workRoot, 'packages'),
        },
        propsContainerPluginSettings: {
          root: path.resolve(workRoot, 'packages/components'),
        },
      }),

      Components({
        resolvers: [
          IconsResolver(),
        ],
      }),

      Icons()
      
    ],
    // We manually add a list of dependencies to be pre-bundled, in order to avoid a page reload at dev start which breaks vike's CI
    optimizeDeps: {
      esbuildOptions: {
        target: 'esnext',
        define: {
          global: 'globalThis',
        },
        supported: {
          bigint: true,
        },
      },

    },
  }
  return config
})
