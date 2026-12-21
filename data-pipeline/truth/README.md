# Answer keys (sealed)

`inject.py` writes one `world_<x>.json` file here per world: what was planted, where, and when.

Only the evaluation scorer may read these files. The app and the agents must never read them
(a Vitest test in the app enforces this).
