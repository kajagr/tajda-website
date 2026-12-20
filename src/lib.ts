// Builds a link that works both locally and on GitHub Pages (where the site lives under /repo-name/).
export const url = (path = "") => import.meta.env.BASE_URL.replace(/\/?$/, "/") + path.replace(/^\//, "");
