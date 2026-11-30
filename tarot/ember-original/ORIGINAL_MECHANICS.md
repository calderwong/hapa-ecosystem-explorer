# EMBER Original Mechanics — Proposals, not Loom derivations

Every card in this set has its own new `ember-original` ID and **no parent card definition**. Existing Loom effects, Major defense standards, and node portrait sources are neither copied nor used as card authority.

These are **not executable in the current Hapa Versus engine**. The current native game import validates only installed operations. Deliberately do not label this set a compatible VerseUs native bundle until the resolver has been implemented and validated.

## Eight original primitive families

### Red — Love · `vow_intercept`

**Intent:** Bonded Rescue.

**Proposed deterministic result:** Redirect one upcoming eligible hit to a willing bonded defender; leave them Exposed for one Tick.

**Verification:** legal target, event time, side, ruleset version, replay trace, counterplay, and all resource debits must be included in canonical match state.

### Blue — Intelligence · `hypothesis_mark`

**Intent:** Declare a Hypothesis.

**Proposed deterministic result:** Name one public action class; after resolution score one Insight only if the claim matches the trace.

**Verification:** legal target, event time, side, ruleset version, replay trace, counterplay, and all resource debits must be included in canonical match state.

### Green — Wisdom · `rooted_choice`

**Intent:** Rooted Choice.

**Proposed deterministic result:** Commit a unit to hold position; at next mint, if unchanged gain a temporary Defense growth token.

**Verification:** legal target, event time, side, ruleset version, replay trace, counterplay, and all resource debits must be included in canonical match state.

### Orange — Energy · `bank_heat`

**Intent:** Bank the Ember.

**Proposed deterministic result:** Delay a portion of current generated Mana into next Tick, losing one to decay if held too long.

**Verification:** legal target, event time, side, ruleset version, replay trace, counterplay, and all resource debits must be included in canonical match state.

### Yellow — Fellowship · `mentor_link`

**Intent:** Mentor Link.

**Proposed deterministic result:** Bond two adjacent willing units: one may echo one non-damaging Skill; break on separation.

**Verification:** legal target, event time, side, ruleset version, replay trace, counterplay, and all resource debits must be included in canonical match state.

### Purple — Sovereignty · `charter_boundary`

**Intent:** Charter the Boundary.

**Proposed deterministic result:** Declare one controlled column as a charter; gain a positional option while accepting an upkeep duty.

**Verification:** legal target, event time, side, ruleset version, replay trace, counterplay, and all resource debits must be included in canonical match state.

### Black — Shadow · `sealed_intent`

**Intent:** Sealed Intent.

**Proposed deterministic result:** Commit a hidden action hash and disclose its salt on resolution; an invalid reveal forfeits the effect.

**Verification:** legal target, event time, side, ruleset version, replay trace, counterplay, and all resource debits must be included in canonical match state.

### White — Continuity · `legacy_transfer`

**Intent:** Carry Forward.

**Proposed deterministic result:** When a qualified ally is eliminated, leave one bounded Legacy token for a named successor.

**Verification:** legal target, event time, side, ruleset version, replay trace, counterplay, and all resource debits must be included in canonical match state.

## Tarot constraints

Major Arcana have an archetype-specific `ember_major_*` persistent trial; no copied +1 face-defense standards. Minor Arcana use the eight primitive families with suit- and rank-specific modifiers; supply/mana identities remain separate from the card's Dao color until a format rule explicitly permits payment.

Candidate V0 acceptance should be **one card per Dao** wired to reproducible replay and mirrored-match counterplay before widening the playable set. Treat all 156 definitions as **design proposals**. No fabricated game-test or balance results.