# Photo folder

Drop your photos here. All filenames are lowercase.

| File | Where it appears |
| --- | --- |
| `youtube.jpg` | The big "Tejas" banner in the Rohit Rides Tejas section. |
| `welcome.jpg` | Fallback for the round profile photo at the very top. |
| `linkedin.jpg` | Fallback for the profile photo in the LinkedIn section. |

## Profile photo (top of page)

The round photo at the top uses your **public GitHub avatar** by default
(`https://avatars.githubusercontent.com/u/45589764`). To use your LinkedIn
profile photo instead:

1. Open your LinkedIn profile.
2. Click your photo, then right-click the enlarged image → **Copy image address**.
3. Paste that URL into `profilePhotoUrl` inside `index.html` (search for `profilePhotoUrl`).

The site then tries, in order: your profile URL → `welcome.jpg` → `linkedin.jpg`.

## The Tejas / YouTube banner

Put a wide (landscape) photo of your ride in `youtube.jpg`. If the file is
missing, the site shows the original Tejas illustration instead — nothing breaks.

Tips:
- JPG, PNG, or WebP are all fine — keep the extension in the filename.
- If a photo is missing, the site shows a clean placeholder icon instead of breaking.
- To change a photo, replace the file with the same name — no code changes needed.
