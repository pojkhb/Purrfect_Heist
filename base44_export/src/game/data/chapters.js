/* The five chapters in the order they are played. Each one opens when the one before it is cleared, and a
   chapter is cleared only once its three cat friends have been helped (data/npcs.js). The title screen's
   chapter map, the results' "next chapter" button and the fishbone all read this list. */
export const CHAPTER_ORDER = ["jiufen", "baihe", "market", "penghu", "fort"];

export const isChapter = (id) => CHAPTER_ORDER.includes(id);

// 1-based number on the chapter map (0 when it is not a chapter)
export const chapterNumber = (id) => CHAPTER_ORDER.indexOf(id) + 1;

export const nextChapter = (id) => {
  const i = CHAPTER_ORDER.indexOf(id);
  return i >= 0 && i < CHAPTER_ORDER.length - 1 ? CHAPTER_ORDER[i + 1] : null;
};

export const prevChapter = (id) => {
  const i = CHAPTER_ORDER.indexOf(id);
  return i > 0 ? CHAPTER_ORDER[i - 1] : null;
};
