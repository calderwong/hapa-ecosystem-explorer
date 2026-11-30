# Hapa Ecosystem Explorer

An interactive directory built from the published Hapa Node Map, selected public repository READMEs, and four already-public [Hapa flowcharts](https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md). The public source blob used to build the sample maps is fdb12ac479d44b228fa66bc5640c2a24b1adb5ab.

The browser can also open Flowcraft v6 JSON files you select. These files are parsed in memory on your device. They are not uploaded, cached, stored, or included in the deployment. The site has no backend, analytics, third-party assets, or network calls from its application. Reloading clears an imported chart.

The default public map displays 100 entries: 96 from the Hapa atlas and four public-only entries, and the directory shows one visible description per entry. The directory includes approved atlas summaries. Bundled arrows come from published references, not current service health. Private repo URLs, board records, and the full atlas connection graph are not published here. Zoom, pan, search, and click nodes for a short explanation and a verified public repository link wherever applicable. Local imports show their embedded notes and only use the same public link allowlist; they do not publish new node data.


## Hapa Node Deck

The default map uses one distinct GPT Image portrait for each inventory entry.
Select a node to see a portrait, a description of what it does, the visual cue,
and any existing source and relationship information. The gallery supports
search by name, purpose, or image cue. Open a portrait for a larger card.

The [card manifest](node-card-manifest.json) records the node ID, visual cue,
exact prompt, source image digest and derivative paths. Card art is mnemonic
illustration, not evidence of deployment, health, or new connectivity. Labels
and explanations remain accessible as text, not baked into the artwork.

The static site uses same-origin WebP artwork only. Local Flowcraft imports
still do not upload graph contents and do not resolve artwork from imported data.
`python3 build-node-visuals.py <reviewed-source-directory>` rebuilds the public
derivatives with Pillow from the reviewed source PNGs and receipts; the normal
build rejects incomplete coverage. Preview output is not a deployable deck.

## VerseUs Tarot

The [Loom’s Hapa Arcana gallery](tarot/index.html) teaches all 100 inventory
entries through two 78-card collections. Node details link to the Tarot cards
that teach that node, while each Tarot card links back to the flowchart.
These are learning links, not new runtime edges. See the [Arcana notes](tarot/README.md)
for the distinction between the 156 collectible definitions and the nine
column bindings, native bundle import, and the optional local VerseUs launcher.

## EMBER 🔥 Original Tarot — Rainbow & EMBER

The [independent EMBER collection](tarot/ember-original/index.html) has two complete 78-card Tarot art/design decks, each with traditional Major/Minor alignments and eight Hapa color Daos (no Pink). Their card IDs, mechanic proposals, and art are **not** derived from Loom's cards or node portraits. [Download 156 illustrated card faces](tarot/ember-original/EMBER_Original_Art_Web320.zip), review the [source cardbook](tarot/ember-original/cardbook.json), and read [mechanics and implementation boundaries](tarot/ember-original/ORIGINAL_MECHANICS.md).

The earlier `tarot/ember-rainbow*` Loom-derived bundles are preserved as superseded historical experiments, **not** the new EMBER Original edition; the original mechanics are **not yet executable** in Hapa Versus.
