export const THEME_STORAGE_KEY = "a1z:theme";
export type Theme = "dark" | "light";

/** Inlined as the first child of the .a1z root so a saved light theme applies before first paint. */
export const themeInitScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="light"||t==="dark"){document.currentScript.parentElement.setAttribute("data-theme",t)}}catch(e){}`;
