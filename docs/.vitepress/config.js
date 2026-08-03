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
        text: "Resources",
        link: "/resources",
        items: [
          { text: "Gaming", link: "/gaming" },
          { text: "General", link: "/general" },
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

    search: {
      provider: "local",
    },
  },
});
