import mediaData from "@/data/media.json";

/** Videos with a real YouTube id. Entries still holding the placeholder stay hidden. */
export const videos = mediaData.video.filter(
  (video) => video.youtubeId !== "REPLACE_WITH_YOUTUBE_ID",
);
