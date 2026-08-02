import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Awesome CORE Linux Club",
  description:
    "A repository to keep useful resources, links, and alternatives to programs for people swapping to Linux.",
  base: "/awesome-core-linux-club/",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [{ text: "Home", link: "/" }],

    sidebar: [
      {
        text: "Introduction",
        items: [{ text: "Getting Started", link: "/getting-started" }],
      },
      {
        text: "Resources",
        items: [
          { text: "Gaming", link: "/gaming" },
          { text: "Streaming", link: "/streaming" },
        ],
      },
    ],

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/NickDJM/awesome-core-linux-club",
      },
    ],
  },
});
