import countdown from "@/assets/projects/sleeps/countdown.png";
import countdowns from "@/assets/projects/sleeps/countdowns.png";
import icon from "@/assets/projects/sleeps/icon.png";

// Side projects. Each one gets a page at /projects/<slug>; there is no /projects index yet.
export const sleeps = {
  slug: "sleeps",
  name: "Sleeps",
  line: "Countdowns drawn as a hand-drawn caterpillar, one circle per sleep.",
  tagline: "An app that counts down the sleeps.",
  appStoreUrl: "https://apps.apple.com/app/sleeps-countdown/id6821360755",
  siteUrl: "https://countingthesleeps.com",
  siteLabel: "countingthesleeps.com",
  icon,
  screenshots: [
    {
      src: countdowns,
      alt: "The countdowns list: each countdown is a caterpillar with one circle filled per sleep",
    },
    { src: countdown, alt: "A single countdown, “Camping by the lake”, with 26 sleeps to go" },
  ],
} as const;
