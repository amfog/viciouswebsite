// The three systems of The Vicious.
export const LINKS = { phygital: "https://phygital-ksa.vercel.app", os: "https://vicious-os.vercel.app" };

/** The "Home Ground" proposal opens by its link only: not in the menu, the sitemap or Google. SHOW_HOME_GROUND=0 closes it. */
export const showHomeGround = () => process.env.SHOW_HOME_GROUND !== "0";
