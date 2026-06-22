import IconFacebook from "../images/icon-facebook.svg";
import IconInstegram from "../images/icon-instagram.svg";
import IconTwitter from "../images/icon-twitter.svg";
import IconYoutube from "../images/icon-youtube.svg";
import IconDown from "../images/icon-down.svg";
import IconUp from "../images/icon-up.svg";

export const ContextTitleObject = {
  MainTitle: "Social Media Dashboard",
  SubTitle: "Total Followers: 23,004",
  Mode: "Dark Mode",
  SecondMainTitle: "Overview - Today",
};

export const FirstContainerObject = [
  {
    SocialIcon: "Facebook",
    Image: IconFacebook,
    SocialLinks: "@nathanf",
    NumberFollower: "1987",
    Type: "Followers",
    Visit: "12 Today",
    Icon: IconUp,
    BorderColor: "border-(--color-facebook)",
  },
  {
    SocialIcon: "Twitter",
    Image: IconTwitter,
    SocialLinks: "@nathanf",
    NumberFollower: "1044",
    Type: "Followers",
    Visit: "99 Today",
    Icon: IconUp,
    BorderColor: "border-(--color-twitter)",
  },
  {
    SocialIcon: "Instagram",
    Image: IconInstegram,
    SocialLinks: "@realnathanf",
    NumberFollower: "11k",
    Type: "Followers",
    Visit: "1099 Today",
    Icon: IconUp,
  },
  {
    SocialIcon: "Youtube",
    Image: IconYoutube,
    SocialLinks: "Nathan F.",
    NumberFollower: "8239",
    Type: "Followers",
    Visit: "144 Today",
    Icon: IconDown,
    BorderColor: "border-(--color-youtube)",
  },
];

export const SecondContainerObject = [
  {
    Title: "Page Views",
    Image: IconFacebook,
    Number: "87",
    UpIcon: IconUp,
    Increase: "3%",
    Direction: "Up",
  },
  {
    Title: "Likes",
    Image: IconFacebook,
    Number: "52",
    UpIcon: IconDown,
    Increase: "2%",
    Direction: "down",
  },
  {
    Title: "Likes",
    Image: IconInstegram,
    Number: "5462",
    UpIcon: IconUp,
    Increase: "2257%",
    Direction: "Up",
  },
  {
    Title: "Profile Views",
    Image: IconInstegram,
    Number: "52k",
    UpIcon: IconUp,
    Increase: "1375%",
    Direction: "Up",
  },
  {
    Title: "Retweets",
    Image: IconTwitter,
    Number: "117",
    UpIcon: IconUp,
    Increase: "303%",
    Direction: "Up",
  },
  {
    Title: "Likes",
    Image: IconTwitter,
    Number: "507",
    UpIcon: IconUp,
    Increase: "553%",
    Direction: "Up",
  },
  {
    Title: "Likes",
    Image: IconYoutube,
    Number: "107",
    UpIcon: IconDown,
    Increase: "19%",
    Direction: "Down",
  },
  {
    Title: "Total Views",
    Image: IconYoutube,
    Number: "1407",
    UpIcon: IconDown,
    Increase: "12%",
    Direction: "Down",
  },
];
