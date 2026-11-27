## 99 — 修 bug 範本（照這個格式寫，最有效）

````
Bug: [what happens], when [exact steps], in [level / place].
Expected: [what should happen].
Find out why and fix it, then tell me what was wrong. Only change [the system involved]. Don't change controls, camera, art style or any other level. Test it in the preview and report PASS/FAIL.
````

範例：
````
Bug: holding D moves Miru toward the left of the screen, in every level, right after leaving the start box.
Expected: D moves Miru to the right side of the screen and A to the left; W moves away from the camera.
Find out why and fix it, then tell me what was wrong. Only change the movement input code. Don't change the camera, art style or levels. Test it in the preview and report PASS/FAIL.
````

## 改外觀範本

````
Keep the layout and gameplay exactly as they are and only change the styling of [the thing]: [exact change, for example "Miru's eyes should be about 35% of the face height with a big white highlight, like the attached miru-front.png"].
````
