import { defineConfig } from "vitepress";

import { default as head } from "./configs/head";
import { default as themeLocalesEn } from "./configs/theme-locales-en";
import { default as themeLocalesKr } from "./configs/theme-locales-kr";

export default defineConfig({
  lang: "ko-KR",
  head,
  appearance: false,
  ignoreDeadLinks: "localhostLinks",
  themeConfig: {
    logo: "/logo.svg",
    search: {
      provider: "local",
    },
    outline: {
      label: "이 페이지에서",
    },
    docFooter: {
      prev: "이전 노트",
      next: "다음 노트",
    },
    lastUpdated: {
      text: "마지막 업데이트",
    },
  },
  sitemap: {
    hostname: "https://the-next-web-research-lab.github.io",
  },
  locales: {
    root: {
      label: "한국어",
      lang: "ko",
      title: "더넥스트웹리서치랩",
      description: "프런트엔드 기술과 브라우저의 동작, 좋은 코드에 대한 기록",
      themeConfig: {
        ...themeLocalesKr,
        footer: {
          copyright: "© 더넥스트웹리서치랩 Corp. All rights reserved.",
        },
      },
    },
    en: {
      label: "English",
      lang: "en",
      title: "The Next Web Research Lab",
      description: "A front-end technology blog",
      themeConfig: {
        ...themeLocalesEn,
        footer: {
          copyright: "© The Next Web Research Lab Corp. All rights reserved.",
        },
      },
    },
  },
});
