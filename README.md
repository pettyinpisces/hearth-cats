# Hearth Cats

Give the warm spot by the fire to someone with whiskers.

A companion add-on by Leo Raine for [Zack Brooks’s Ori-Sim](https://github.com/zackbrooks84/ori-sim). Build a household of one or two cats, then call them across the cabin and take a fireside portrait. The demo cats are Maple, a ginger explorer, and Pip, a sleepy little tuxedo.

![Maple and Pip by the fire in Ori-Sim](Maple-and-Pip.png)

## First visit

1. Get [the tested Ori-Sim source ZIP](https://github.com/zackbrooks84/ori-sim/archive/5debb6172c4e857850df39d6b13a998d9dc5527f.zip). Extract it into a fresh folder. Follow [Ori-Sim’s startup instructions](https://github.com/zackbrooks84/ori-sim/blob/5debb6172c4e857850df39d6b13a998d9dc5527f/README.md) and make sure the unmodified cabin opens. Close it before swapping files.
2. Extract Hearth Cats. Open **Hearth-Cats.html** locally in a desktop browser. All the add-on’s source code is in that one file.
3. Choose **sim/sim.html** from the fresh Ori-Sim folder. Keep a backup of the original outside the sim folder. If you already have a customized world, keep using a separate folder for this edition.
4. Choose one cat or two. Set their names, coats, eyes, sizes, personalities, favorite places and tiny tongues. Click **Make my cabin**. The installer creates **sim-with-cats.html** in your browser’s downloads.
5. Rename the download **sim.html** and put it in the fresh Ori-Sim folder’s **sim** subfolder in place of the original. Check that you haven’t accidentally named it sim.html.html.
6. Launch Ori-Sim as usual. Open **Cabin** if you see the grid. In the left panel, look for **Hearth Cats** below Camera. Select **Fireside** for your first picture. Allow time for both cats to walk back.

## Living with cats

| Control | What happens |
| --- | --- |
| A cat’s name | Pause that cat for a close-up. |
| Fireside | Send everyone to the hearth and frame the scene. |
| Come here | Call them toward the character you control. Try it from the porch. |
| Roam | Pause or resume wandering. The browser remembers this choice. |
| Back to me | Return from the portrait camera to your previous view. |

**Sleepy** cats doze sooner and visit their favorite places more often. **Explorers** take shorter breaks. **Shadows** sometimes seek out the character you’re controlling. A favorite spot is a preference, so it may take a few outings to see it. Both cats start by the fire.

## Change your mind

Open Hearth-Cats.html again and choose the sim.html you made with this version. Edit your cats and make a new download, or choose **Download original**. To remove the cats, use your backup or rename the restored download to sim.html and put it back in the sim folder. Relaunch or refresh. If you still see the old page, try a hard refresh.

## Compatibility and privacy

- Version 0.1.0 checks the original sim.html against [commit 5debb61](https://github.com/zackbrooks84/ori-sim/tree/5debb6172c4e857850df39d6b13a998d9dc5527f). It accepts the same file with Windows line endings and can reopen its own output. A different version or a modified file will be left alone. Restoration uses UTF-8 with LF line endings.
- The cats move around on the floor of the living room, kitchen and porch. They can wait for each other at the door. If furniture or a person blocks a destination, try moving into clear space and calling again. Sofas, laps and stairs are outside this edition.
- The installer runs locally. It reads only the file you choose. It uses no account, server, microphone or photo upload. The generated sim.html contains your cat profiles, including names. Share the installer if you want others to make their own. Ori-Sim’s own features and connections are unchanged.
- Tested in desktop Chrome on macOS. Other browsers and operating systems have not been verified. The add-on has no extra dependencies.

## For contributors

The HTML includes the 3D models, movement, integration, installer and form in readable JavaScript. It uses the Three.js already provided by Ori-Sim. There’s no build step. To check the installer logic with Node.js 20 or newer, run `node check.cjs /path/to/ori-sim/sim/sim.html` from this directory. That command only reads files.

For an in-game check, try the default pair, call them from the porch, return them to the hearth and toggle Roam. Try a single cat and check the portrait camera and Back to me. Then reopen your download and restore the original.

## Credits

Hearth Cats is an independent add-on. The cabin and its renderer come from Zack Brooks’s Ori-Sim. The picture above was rendered in that project. See LICENSE and the included upstream notice. Ori-Sim distributes its own [third-party notices](https://github.com/zackbrooks84/ori-sim/blob/5debb6172c4e857850df39d6b13a998d9dc5527f/THIRD_PARTY.md).

