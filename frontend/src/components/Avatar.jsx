import {getAvatarUrl, showDefaultAvatar} from "../lib/avatar";

const Avatar = ({src, name, className = ""}) => (
  <img
    src={getAvatarUrl(src)}
    alt={name || "User Avatar"}
    onError={showDefaultAvatar}
    className={`rounded-full object-cover shrink-0 ${className}`}
  />
);

export default Avatar;
