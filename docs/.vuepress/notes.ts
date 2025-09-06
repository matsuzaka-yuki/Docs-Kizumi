/**
 * @see https://theme-plume.vuejs.press/guide/document/ 查看文档了解配置详情。
 *
 * Notes 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 *
 * 请注意，你应该先在这里配置好 Notes，然后再启动 vuepress，主题会在启动 vuepress 时，
 * 读取这里配置的 Notes，然后在与 Note 相关的 Markdown 文件中，自动生成 permalink。
 *
 * 如果你发现 侧边栏没有显示，那么请检查你的配置是否正确，以及 Markdown 文件中的 permalink
 * 是否是以对应的 note 配置的 link 的前缀开头。 是否展示侧边栏是根据 页面链接 的前缀 与 `note.link`
 * 的前缀是否匹配来决定。
 */

/**
 * 在受支持的 IDE 中会智能提示配置项。
 *
 * - `defineNoteConfig` 是用于定义单个 note 配置的帮助函数
 * - `defineNotesConfig` 是用于定义 notes 集合的帮助函数
 *
 * 通过 `defineNoteConfig` 定义的 note 配置，应该填入 `defineNotesConfig` 的 notes 数组中
 */
import { defineNoteConfig, defineNotesConfig } from 'vuepress-theme-plume'

const Note = defineNoteConfig({
  dir: 'notes',
  // `dir` 所指向的目录中的所有 markdown 文件，其 permalink 需要以 `link` 配置作为前缀
  // 如果 前缀不一致，则无法生成侧边栏。
  // 所以请确保  markdown 文件的 permalink 都以 `link` 开头
  link: '/',
  // 手动配置侧边栏结构
  sidebar: [
    {
      text: '入门指南',
      icon: 'ri:book-open-line',
      prefix: '/guide/', // 使用 prefix 拼接，可以简写 下面的 items 中的 link 为相对路径
      collapsed: false, // 是否默认折叠
      items: [
        { text: 'Kizumi 主题介绍', link: 'intro/', icon: 'ri:information-line' },
        { text: '快速开始指南', link: 'get-started/', icon: 'ri:rocket-line' },
        { text: '部署指南', link: 'deployment/', icon: 'ri:server-line' },
      ],
    },
    {
      text: '配置文档',
      icon: 'ri:settings-2-line',
      prefix: '/config/', // 使用 prefix 拼接，可以简写 下面的 items 中的 link 为相对路径
      collapsed: true, // 是否默认折叠
      items: [
        { text: '基础配置指南', link: '/config/basic-config/', icon: 'ri:settings-line' },
        { text: '侧边栏配置', link: '/config/sidebar-config/', icon: 'ri:layout-left-line' },
        { text: '主题基础设置', link: '/config/base-config/', icon: 'ri:palette-line' },
        { text: 'Banner横幅配置', link: '/config/banner-config/', icon: 'ri:image-line' },
        { text: 'SEO优化配置', link: '/config/seo-optimization/', icon: 'ri:search-line' },
        { text: '文章设置配置', link: '/config/article-settings/', icon: 'ri:article-line' },
        { text: '用户系统配置', link: '/config/user-system/', icon: 'ri:user-settings-line' },
        { text: '评论系统配置', link: '/config/comment-settings/', icon: 'ri:chat-3-line' },
        { text: '社交图标配置', link: '/config/social-icons/', icon: 'ri:share-line' },
        { text: '静态加速配置', link: '/config/static-acceleration/', icon: 'ri:speed-line' },
        { text: '通知配置', link: '/config/smtp-config/', icon: 'ri:mail-line' },
      ]
    },
    {
      text: '模板使用',
      icon: 'ri:layout-line',
      prefix: '/templates/', // 使用 prefix 拼接，可以简写 下面的 items 中的 link 为相对路径
      collapsed: true, // 是否默认折叠
      items: [
        { text: '日记页面模板', link: '/templates/diary-page/', icon: 'ri:book-2-line' },
        { text: '相册页面模板', link: '/templates/gallery-page/', icon: 'ri:gallery-line' },
        { text: '技能展示页面模板', link: '/templates/skills-page/', icon: 'ri:tools-line' },
        { text: '友情链接页面模板', link: '/templates/links-page/', icon: 'ri:links-line' },
      ]
    },
   
  ],
  // 根据文件结构自动生成侧边栏
  //sidebar: 'auto',
})

/**
 * 导出所有的 note
 * 每一个 note 都应该填入到 `notes.notes` 数组中
 * （Note 为参考示例，如果不需要它，请删除）
 */
export default defineNotesConfig({
  dir: 'notes',
  link: '/',
  notes: [Note],
})

