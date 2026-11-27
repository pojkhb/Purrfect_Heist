/* The team's own recorded music, uploaded to Base44.
   FILES: the public URL of each uploaded MP3 (stored publicly, so the game can stream it).
   PLAYS: which file each moment plays (several moments may share one file).
   A moment whose file has no URL (or fails to load) plays the music the game composes live in code instead. */
const P = "https://base44.app/api/apps/6afff1628288c2c55c484324/files/mp/public/6afff1628288c2c55c484324/";
export const FILES = {
  four_silent_feet: P + "fc8b7a62424dc0ba228bf6e66f42e7fd_bgm_four_silent_feet.mp3", // bgm_four_silent_feet.mp3
  kitchen: P + "274383f1c12380ac9861c7ebc8e2061e_bgm_l1_kitchen.mp3", // bgm_l1_kitchen.mp3
  laundry: P + "78ef192e2a3b15e3671f5c51ffc51b59_bgm_l2_laundry.mp3", // bgm_l2_laundry.mp3
  museum: P + "5f0c205e99758eee9e3693290e6da6eb_bgm_l3_museum.mp3", // bgm_l3_museum.mp3
  market: P + "0dfdb156ee70fcaf0c487e084a301936_bgm_l4_market.mp3", // bgm_l4_market.mp3
  boss: P + "70ba5eed9dc597de0b3a6ea8cfec4e33_boss_forbidden_can_of_stars.mp3", // boss_forbidden_can_of_stars.mp3
};

export const PLAYS = {
  title: "four_silent_feet", // the title, the story, the chapter cards and the results
  jiufen: "four_silent_feet", // Jiufen, calm
  baihe: "laundry", // Baihe, calm
  fort: "market", // the Golden Fort, calm
  market: "market", // Free Roam: Night Market
  chase: "kitchen", // a dog is chasing Miru (anywhere)
  miniboss: "museum", // Ashou in Jiufen, Paopao in Baihe
  boss: "boss", // Governor Wondel
};