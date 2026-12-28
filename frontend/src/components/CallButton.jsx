import {VideoIcon} from "lucide-react";

function CallButton({handleVideoCall}) {
  return (
    <div className="absolute top-0 right-0 z-10 h-16 px-4 flex items-center">
      <button
        onClick={handleVideoCall}
        className="btn btn-primary btn-sm"
        aria-label="Start a video call">
        <VideoIcon className="size-5" />
      </button>
    </div>
  );
}

export default CallButton;
