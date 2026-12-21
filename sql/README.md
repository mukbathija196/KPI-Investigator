# Clean base SQL templates

Layer logic for the warehouse (`10_raw` … `50_cv`), written in Postgres SQL.
`inject.py` copies these into `data/worlds/<world>/sql/` and applies any planted view patches there.
