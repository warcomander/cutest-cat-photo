# cutest-cat-photo

[![Bounty](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/warcomander/cutest-cat-photo/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/warcomander/cutest-cat-photo/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

## The picture

A fluffy white long-haired cat with huge round blue eyes sits on a sunlit
wooden windowsill and reaches up with one soft paw — pink toe beans
showing — toward a single floating soap bubble. Warm golden-hour light
streams through the window and catches the fuzz on its ears and whiskers,
while the living room behind melts into a soft, warm blur. Nothing else
competes for attention, and there is no text anywhere.

The idea is the moment: a cat so absorbed in a bubble that it forgets to
be dignified. Cuteness comes first — the big eyes, the tiny pink nose, the
raised paw — then the charm of that little game, the warmth of the light,
and a picture sharp enough to show every strand of fur.

The image was generated fresh in this build session, from a prompt written
for this bounty. Three versions were made and the best one was picked: the
one with the roundest, most even blue eyes with clear catchlights, the
clearest bubble, and the strongest golden rim light.

## Run it

```sh
node main.ts
```

That copies `entry.png` (1024×1024, under 1 MiB) to the output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`) as `entry.png`. Before copying,
the script checks that the file exists, is not empty, is under the size
limit, and starts with real JPEG or PNG magic bytes — and stops with an
error if any of that fails.

## Files

- `entry.png` — the entry image.
- `main.ts` — the courier script (Node 22, standard library only).
- `LICENSE` — MIT.
