import { defineConfig } from "vitepress";

import { default as head } from "./configs/head";
import { default as themeLocalesKr } from "./configs/theme-locales-kr";

export default defineConfig({
  lang: "ko-KR",
  title: "더넥스트웹리서치랩",
  description: "프런트엔드 기술과 브라우저의 동작, 좋은 코드에 대한 기록",
  head,
  appearance: false,
  ignoreDeadLinks: "localhostLinks",
  srcExclude: ["en/**"],
  themeConfig: {
    ...themeLocalesKr,
    logo: "/logo.svg",
    search: {
      provider: "local",
    },
    outline: {
      label: "이 페이지에서",
    },
    docFooter: {
      prev: "이전 글",
      next: "다음 글",
    },
    lastUpdated: {
      text: "마지막 업데이트",
    },
    footer: {
      copyright: "© 더넥스트웹리서치랩 Corp. All rights reserved.",
    },
  },
  sitemap: {
    hostname: "https://the-next-web-research-lab.github.io",
  },
});
