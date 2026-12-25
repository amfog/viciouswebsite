// The three systems of The Vicious.
export const LINKS = { phygital: "https://phygital-ksa.vercel.app", os: "https://vicious-os.vercel.app" };

/** The "Home Ground" proposal: seen on previews and on a Mac, a 404 on the live site until SHOW_HOME_GROUND=1. */
export const showHomeGround = () => process.env.VERCEL_ENV !== "production" || process.env.SHOW_HOME_GROUND === "1";
