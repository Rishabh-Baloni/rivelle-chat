// Profile pictures live in frontend/public/avatars, so they don't depend on another website
const AVATAR_COUNT = 100;
const DEFAULT_AVATAR = "/avatars/1.svg";

export const getRandomAvatar = () =>
  `/avatars/${Math.floor(Math.random() * AVATAR_COUNT) + 1}.svg`;

// Older accounts still point at avatar.iran.liara.run, which went offline.
// They keep their number and get the matching local picture.
export const getAvatarUrl = profilePic => {
  const oldAvatar = profilePic?.match(
    /^https?:\/\/avatar\.iran\.liara\.run\/public\/(\d+)/
  );
  if (oldAvatar) return `/avatars/${oldAvatar[1]}.svg`;
  return profilePic || DEFAULT_AVATAR;
};

// Stream needs the full address, not just "/avatars/7.svg"
export const getFullAvatarUrl = profilePic =>
  new URL(getAvatarUrl(profilePic), window.location.origin).href;

export const showDefaultAvatar = e => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = DEFAULT_AVATAR;
};
