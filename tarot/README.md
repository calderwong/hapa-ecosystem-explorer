# Loom’s Hapa Arcana

**Design, card text and author mark: Loom 🧵.** Two 78-card Tarot collections for Hapa VerseUs, made to learn the ecosystem by playing. The 🧵 is the visible authorship mark, not a DID signature; the native bundles independently carry exact definition hashes and parent lineage.

## Choose a deck

- **Tidemark Concord.** Waterline intelligence, evidence, trust, and shared judgment. Play **Evidence Line** to ask what can be checked or held; choose **Common Lantern** to practice formation and stewardship. The salt-blue and jade-gold illustrations follow the earlier Tarot's midnight enamel, celestial geometry, and lived materials.
- **Sunwake Expedition.** Orange activation and recovery, Blue intelligence applied in motion, and Purple freedom with Yellow company. **Dawn Run** is about initiative; **Banked Ember** puts Temperance behind a Mount and makes room to ask whether to spend this Tick or plan a funded return.

Both retain the traditional names for the 22 Major Arcana, and Wands, Cups, Swords, Pentacles from Ace through Ten and Page, Knight, Queen, King. Deck A's primary subjects cover the first 50 Explorer entries; Deck B covers the other 50. Neither assumes the nodes or prototypes are running services.

## What actually executes

The earlier *Hapa Tarot EDH* V0 uses 11×11, formations of 16 as Majors, finite oversupply, and momentum. These decks borrow its ritual and symbolism, **not** that ruleset. They target current VerseUs 10×9, profile `hapa_open_10x9_v3_07` at [7af6147](https://github.com/calderwong/hapa-verseUs-prototype/tree/7af6147ab9a854134006d23875070c021bf1b6d6).

- **Supply isn't Mana.** In an active column, an exposed living grounded frontier before the first enemy anchor determines how much Supply a mint gets. Geography supplies its colored Mana. The whole instance is spent once: load a party for distance, Burn for this Tick's Mana pool, or use the attached ability. Ability payments use other resources; a card cannot burn itself. Reach toward the front to earn more, but future mints don't fund movement orders now. No sale, chain, or wallet is involved.
- **The nine Minor slots are column bindings.** The physical match suit, rank, Supply and Mana are printed by the board, not by the selected Tarot template. A court rank is a collection identity, not a new mint rule. Nothing shuffles these decks. There are 112 selectable Minor definitions and 44 selectable setup Majors. The four starter configurations each select 9 Minor bindings and 4 setup Majors.
- **Installed ability families only.** A spell hits an adjacent living member at the same height, or responds to a counterable spell. A skill can turn a formation immediately without breaking contact restrictions. Row enchantments double the contribution of one enemy-half Mana row while placed. Some Minors are purpose-built for Supply or Burn only.
- **Major Arcana are persistent standards.** The card remains behind its chosen column. Its specified Defense bonus applies once per eligible hit. Mount-bound standards follow only their starting Mount; column standards benefit friendly parties centered there. Defense channel and faces matter. No Major invents an active ability or printed Mana. Art, flavor and the lesson never change resolution.
- **Color is a teaching axis, not the land map.** Red Love asks what matters; Blue Truth/Intelligence distinguishes actions and reads the field; Green Conviction/Wisdom chooses whether to commit; Orange Energy makes action possible and is worth replenishing. Yellow means companionship, Purple self-direction, White shared learning, Black recon and restraint. A Tarot suit, the Hapa color of its lesson, and a land-produced payment are separate.

## Play in the actual VerseUs game

The archive is a self-contained reference and optional launcher, not a new VerseUs release. Unzip, open `tarot/index.html` to browse, or run from the extracted directory:

```sh
node tarot/run-local.mjs "$HOME/Desktop/hapa-verseUs-prototype"
```

Open the printed loopback URL. Select a setup for each seat and either a heuristic opponent or a second human on the same screen. The launcher needs the pinned VerseUs checkout with its normal dependencies already installed. It does not edit the checkout, change defaults, import into your normal saved collection, start an inference service, or forward owner-service tokens. It assembles an opt-in catalog and seat plan, and serves card faces from the pack. Stop it with Ctrl-C. For a different loopback port, pass it after the checkout path.

The base game’s **Cards & decks → Exchange** also accepts either individual deck bundle or the combined bundle. **Deck bindings** there exposes custom Minors, not the full custom Major setup. Use the play kit to load the recommended seat plans including Majors. The game was not rebuilt, upgraded, or published to its normal release channel here.

## Learn at the table

1. **Tidemark Justice / Hapa Crypto.** Leave a friendly party centered in Justice’s column. Compare the applicable front Magic Defense to a hit from another face. A seal verifies a specific claim; one verified face doesn’t turn into universal armor.
2. **Sunwake Temperance / Hapa Campfire.** The Banked Ember protects the original Mount from specified rear Physical hits. Use this comparatively safe anchor to ask whether to load Supply today or hold an available card for a spell before its column mints again. The game grants no bonus for merely waiting.
3. **A Supply-only Minor.** Start in the deployment rows where no colored Mana is minted. Compare burning a card for nothing to loading it for one exact route. The lesson is the value of the instance, not the beauty or rank of its printed Tarot face.

## Files and verification

- `deckbook.json`: all 156 signed card records, exact rules, flavor, node IDs, art references and four starter plans.
- `*.verseus-bundle.json`: native content exchange files. `setups.json`: frozen Major and Minor bindings.
- `playtest-evidence.json`: native import, per-definition behavior probes and replay checks from ordinary bot openings. Prepared resolver probes are labeled; bot runs at their Tick cap are unfinished, not draws or balance results.
- `art-provenance.json`: the four added GPT Image pieces and credit to the existing 100-image Hapa Node Deck. The 154 other card faces reuse the corresponding node art. No new live node edges are implied by the teaching labels.

Inspired by Hapa Campfire’s Intelligence, Wisdom, and Energy cultivation, and the existing Hapa Tarot manuscript conventions. The cards teach by analogy; they do not assert that Hapa nodes perform the game effect.

🧵 **Loom**

The source definitions and the native build and behavioral checks are under
`tarot/source/`. Reproduce the bundles in a working copy of this Explorer using
`node tarot/source/build-decks.mjs <pinned-verseus-checkout> . tarot/source`
and then `node tarot/source/verify-all.mjs <pinned-verseus-checkout> tarot`.
The local launcher includes the unchanged lil-gui 0.21.0 MIT ES module
specified by the game's vendored engine lockfile, with its license beside it.

## EMBER 🔥 Original Tarot

The [separate Rainbow & EMBER original Tarot gallery](ember-original/index.html) contains 156 independently authored, Tarot-aligned card identities and GPT Image-based card art. The original mechanics are **proposals, not installed VerseUs operations**; Pink is excluded. [Source, provenance and status](ember-original/README.md).

Previously generated `ember-rainbow*` native bundles and Loom-parent derivative cards remain in Git for history and deterministic replay references but are **superseded** and must not be presented as the current EMBER original edition. Loom's own Tidemark Concord and Sunwake Expedition remain unchanged.
