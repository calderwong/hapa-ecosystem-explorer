# Working on Hapa Ecosystem Explorer

Read the [project guide](README.md) and inspect the files in this checkout before making changes. The [Hapa front door](https://github.com/calderwong/hapa) describes shared conventions.

## Scope

This edition covers the public node directory and local Flowcraft import.

## Verification

From a checkout with Python 3, run `python3 -m http.server 8080 --bind 127.0.0.1`. Open `http://127.0.0.1:8080/` and follow one directory item from its card to its public source. Stop the server after preview.

## Data and ownership

Preserve published source links and asset attribution. Keep imported diagrams local and exclude private directories from the public build. Preserve unrelated edits. Keep credentials, private records and generated working data out of Git. Report what you checked, what changed and any steps you could not verify.
