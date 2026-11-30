window.PUBLIC_MAPS = [
  {
    "title": "Ecosystem overview",
    "description": "From the published Hapa Flowcharts. Arrows show documented relationships, not verified live routes.",
    "nodes": [
      {
        "id": "master",
        "label": "hapa master repo",
        "type": "normal",
        "x": 0.0,
        "y": 0,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Front door",
          "description": "The main Hapa repository introduces the ecosystem and points to its projects and operating docs.",
          "context": "Start here to choose the right owner. It is a directory and orientation surface, not the owner of every record or service.",
          "repo": "hapa",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "wiki",
        "label": "Worldbuilding Wiki",
        "type": "data",
        "x": -205.0,
        "y": 130,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Canon and knowledge",
          "description": "The Worldbuilding Wiki organizes lore, names, systems, Cards, and their source material.",
          "context": "It gives applications and readers a common reference while keeping approved canon distinct from drafts and runtime state.",
          "repo": "hapa-worldbuilding-wiki",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "overwatch",
        "label": ".Overwatch",
        "type": "ops",
        "x": 0.0,
        "y": 130,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Operations",
          "description": "Overwatch is the operating knowledgebase for inventory, status, runbooks, and task coordination.",
          "context": "Use it to find the owner and the evidence for a task; the owning repo still holds implementation and tests.",
          "repo": "overwatch",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "app",
        "label": "hapa-dev-proto",
        "type": "normal",
        "x": 205.0,
        "y": 130,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Operator application",
          "description": "Dev Proto brings the Card library, chat, and workspaces into one operator-facing app.",
          "context": "The map shows it calling specialized nodes rather than making Dev Proto the source of truth for all media, identities, or world state.",
          "repo": "hapa-dev-proto",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "canon",
        "label": "Canon",
        "type": "data",
        "x": -512.5,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Wiki collection",
          "description": "Canon is the set of accepted worldbuilding facts, stories, and decisions.",
          "context": "It anchors later writing and design; raw evidence and drafts can inform it without becoming canon automatically.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "names",
        "label": "Names",
        "type": "data",
        "x": -307.5,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Wiki collection",
          "description": "Names connect reusable identities to their definitions, relationships, and source references.",
          "context": "A consistent name lets different parts of Hapa refer to the same entity without depending on a particular interface.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "systems",
        "label": "Systems",
        "type": "data",
        "x": -102.5,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Wiki collection",
          "description": "Systems describe the rules, mechanics, and protocols that make Hapa's worlds and workflows understandable.",
          "context": "They explain intended behavior; a documented rule is distinct from a tested implementation.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "cards",
        "label": "Cards",
        "type": "data",
        "x": 102.5,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Wiki collection",
          "description": "Cards package knowledge, methods, or entities into reusable structured artifacts.",
          "context": "They can move through forge and review into other apps, while the owning source and provenance stay explicit.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "raw",
        "label": "Raw provenance",
        "type": "data",
        "x": 307.5,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Evidence collection",
          "description": "Raw provenance records what a claim or artifact came from.",
          "context": "It lets a reviewer distinguish original material from later synthesis and avoid treating derived views as originals.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "media",
        "label": "hapa-mlx-station",
        "type": "media",
        "x": -512.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Media service",
          "description": "MLX Station runs and coordinates local media-generation work.",
          "context": "Creative surfaces can ask it for outputs; its role in the map does not imply that every model or downstream integration is available.",
          "repo": "hapa-mlx-station",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "llm",
        "label": "hapa-llada-node",
        "type": "normal",
        "x": -307.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Model service",
          "description": "The LLaDA node is Hapa's integration surface for the LLaDA language model.",
          "context": "It separates the app asking for inference from the model runtime that performs it.",
          "repo": "hapa-llada-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "search",
        "label": "hapa-lance-node",
        "type": "data",
        "x": -102.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Retrieval service",
          "description": "Lance provides searchable projections of Cards, wiki material, embeddings, and other indexed evidence.",
          "context": "Dev Proto can retrieve relevant material through this layer. A search index remains distinct from the original records.",
          "repo": "hapa-lance-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "tasks",
        "label": "hapa-open-tasks-node",
        "type": "ops",
        "x": 102.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Task discovery",
          "description": "Open Tasks provides a surface for finding and routing available work.",
          "context": "It helps an operator choose a task; finding a task does not confer permission to execute it.",
          "repo": "hapa-open-tasks-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "telemetry",
        "label": "hapa-telemetry-node",
        "type": "ops",
        "x": 307.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Operational signals",
          "description": "Telemetry records and exposes discovery, health, and operational metrics.",
          "context": "It helps an operator see what is available. A healthy service is not proof that a whole workflow succeeds.",
          "repo": "hapa-telemetry-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "keys",
        "label": "hapa-keys-node",
        "type": "ops",
        "x": 512.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Key custody",
          "description": "The Keys node is the local custody surface for credentials used by Hapa nodes and providers.",
          "context": "It separates key custody from application behavior. The map never exposes credentials or secret values.",
          "repo": "hapa-keys-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "agents",
        "label": "hapa-agent-registry-node",
        "type": "ops",
        "x": -512.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Identity registry",
          "description": "The Agent Registry provides identities and discovery for Hapa agents.",
          "context": "Workflows can attribute tasks and actions to a stable identity; authority still comes from the owner and the applicable rules.",
          "repo": "hapa-agent-registry-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "crypto",
        "label": "hapa-crypto-node",
        "type": "ops",
        "x": -307.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Trust primitives",
          "description": "The Crypto node provides cryptographic primitives such as signatures, encryption, and identity proof.",
          "context": "It supplies building blocks to other nodes; picking a primitive does not by itself establish an end-to-end trust guarantee.",
          "repo": "hapa-crypto-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "world",
        "label": "hapa-janus-world-node",
        "type": "normal",
        "x": -102.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "World state",
          "description": "Janus World models world events and derived snapshots.",
          "context": "It distinguishes the record of what happened from the desktop or other experience that displays the result.",
          "repo": "hapa-janus-world-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "avatar",
        "label": "hapa-avatar-node",
        "type": "media",
        "x": 307.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Creative node",
          "description": "The Avatar node is a generation surface for reusable character and avatar outputs.",
          "context": "This map places it downstream of media work. It is distinct from the separate Avatar Builder authoring application.",
          "repo": "hapa-avatar-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "songs",
        "label": "hapa-song-registry",
        "type": "media",
        "x": 512.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Source registry",
          "description": "The Song Registry tracks imported songs, lyrics, prompts, timing, and related music metadata.",
          "context": "It gives other media workflows a reference for the song or version they are working with.",
          "repo": "hapa-song-registry",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "comic",
        "label": "hapa-living-comic",
        "type": "media",
        "x": -102.5,
        "y": 650,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Creative application",
          "description": "Living Comic is a comic and visual storytelling work surface.",
          "context": "It can use media assets in a narrative, which is distinct from the generation work that made them.",
          "repo": "hapa-living-comic",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "cymatica",
        "label": "Cymatica / LuminaStem",
        "type": "media",
        "x": 102.5,
        "y": 650,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Music and visuals",
          "description": "This branch groups music visualization work around Cymatica and the LuminaStem station.",
          "context": "It shows where music and media assets can enter a visual workflow. The link is to the public LuminaStem repository.",
          "repo": "hapa-luminastem-station",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "forge",
        "label": "hapa-anvil-node",
        "type": "normal",
        "x": 512.5,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Card processing",
          "description": "Anvil is the Card evaluation, standardization, and forging step.",
          "context": "Its output can return to an app for use or review. A forged draft does not automatically become accepted canon.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      },
      {
        "id": "spaceship",
        "label": "Janus spaceship desktop",
        "type": "normal",
        "x": 102.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "World interface",
          "description": "The spaceship prototype explores a desktop interface organized as a navigable world.",
          "context": "It is an operator experience connected to the Janus world-state idea, not a replacement for the underlying world record.",
          "repo": "hapa-spaceship-desktop-hijack",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#ecosystem-overview"
        }
      }
    ],
    "edges": [
      {
        "from": "master",
        "to": "wiki",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "master",
        "to": "overwatch",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "master",
        "to": "app",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "wiki",
        "to": "canon",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "wiki",
        "to": "names",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "wiki",
        "to": "systems",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "wiki",
        "to": "cards",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "wiki",
        "to": "raw",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "media",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "llm",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "search",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "tasks",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "telemetry",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "keys",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "agents",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "crypto",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "world",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "media",
        "to": "avatar",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "media",
        "to": "songs",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "media",
        "to": "comic",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "media",
        "to": "cymatica",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "cards",
        "to": "forge",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "forge",
        "to": "app",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "search",
        "to": "app",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "world",
        "to": "spaceship",
        "label": "Published relationship",
        "dashed": true
      }
    ]
  },
  {
    "title": "Onboarding path",
    "description": "From the published Hapa Flowcharts. Arrows show documented relationships, not verified live routes.",
    "nodes": [
      {
        "id": "start",
        "label": "New reader",
        "type": "normal",
        "x": 0.0,
        "y": 0,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Entry point",
          "description": "A person or agent arrives without a detailed map of Hapa.",
          "context": "Begin from the shared front door before choosing an app or modifying a project.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "readme",
        "label": "Read master README",
        "type": "normal",
        "x": 0.0,
        "y": 130,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Documentation",
          "description": "The main README gives the first orientation to Hapa and its repositories.",
          "context": "Use it to choose the human or agent path, not as proof that every listed runtime is online.",
          "repo": "hapa",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "human",
        "label": "Human or AI?",
        "type": "normal",
        "x": 0.0,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Decision",
          "description": "Choose the route that matches the reader: a person learning the world, or an agent looking for operating rules.",
          "context": "Both paths eventually converge on a specific owner and a bounded piece of work.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "intro",
        "label": "Canon/Introduction for Humans",
        "type": "normal",
        "x": -102.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Human orientation",
          "description": "The human route starts with an introduction to Hapa's world and terms.",
          "context": "Move from the intro into the wiki and canon rather than assuming a tool or protocol from its name.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "ai",
        "label": "Canon/Introduction for AIs + Overwatch protocols",
        "type": "normal",
        "x": 102.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Agent orientation",
          "description": "The agent route adds operating rules and source-ownership guidance to the initial overview.",
          "context": "Read Overwatch and the relevant repository instructions before acting.",
          "repo": "overwatch",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "wiki",
        "label": "World Bible + Living Canon Map",
        "type": "data",
        "x": -102.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Canon index",
          "description": "The World Bible and Living Canon Map organize the project's human-readable canon.",
          "context": "Use them to locate the appropriate subject and separate current canon from interpretation.",
          "repo": "hapa-worldbuilding-wiki",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "ops",
        "label": ".Overwatch + target node README",
        "type": "normal",
        "x": 102.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Owner instructions",
          "description": "Overwatch and the target project's README describe the work, its boundary, and how to verify it.",
          "context": "The map points you toward the owner; project-specific rules and accepted evidence still control the decision.",
          "repo": "overwatch",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "nodepick",
        "label": "Pick node or wiki area",
        "type": "normal",
        "x": 0.0,
        "y": 650,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Decision",
          "description": "Pick the project or wiki area that actually owns the change.",
          "context": "Choosing the right owner keeps edits and evidence out of unrelated nodes.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "work",
        "label": "Work in owning repo/wiki area",
        "type": "normal",
        "x": 0.0,
        "y": 780,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Implementation",
          "description": "Do the bounded work in the owning repository or wiki area.",
          "context": "Keep the source, tests, and review evidence near the owner rather than treating a diagram as an implementation surface.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "verify",
        "label": "Verify",
        "type": "ops",
        "x": 0.0,
        "y": 910,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Evidence gate",
          "description": "Run the smallest meaningful check and record what did and did not pass.",
          "context": "Verification is a separate step from producing a change or closing a card.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      },
      {
        "id": "update",
        "label": "Update README/wiki/Overwatch if map changed",
        "type": "normal",
        "x": 0.0,
        "y": 1040,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Writeback",
          "description": "Update the relevant README, wiki material, or operations record when the work changes the map.",
          "context": "The update keeps subsequent readers from relying on a stale route or status.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#onboarding-path"
        }
      }
    ],
    "edges": [
      {
        "from": "start",
        "to": "readme",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "readme",
        "to": "human",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "human",
        "to": "intro",
        "label": "Human",
        "dashed": true
      },
      {
        "from": "human",
        "to": "ai",
        "label": "AI agent",
        "dashed": true
      },
      {
        "from": "intro",
        "to": "wiki",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "ai",
        "to": "ops",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "wiki",
        "to": "nodepick",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "ops",
        "to": "nodepick",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "nodepick",
        "to": "work",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "work",
        "to": "verify",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "verify",
        "to": "update",
        "label": "Published relationship",
        "dashed": true
      }
    ]
  },
  {
    "title": "Card/media loop",
    "description": "From the published Hapa Flowcharts. Arrows show documented relationships, not verified live routes.",
    "nodes": [
      {
        "id": "source",
        "label": "Raw source / conversation / song / image / idea",
        "type": "normal",
        "x": 0.0,
        "y": 0,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Input",
          "description": "A note, conversation, song, image, or idea can start the creative cycle.",
          "context": "Treat it as input to analyze, not as an already approved Card or canon fact.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "provenance",
        "label": "Raw + Artifact provenance pages",
        "type": "normal",
        "x": 0.0,
        "y": 130,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Evidence",
          "description": "Record where the artifact came from and the relationship between source and derivative.",
          "context": "A reviewer should be able to tell what was observed versus synthesized.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "synthesis",
        "label": "Wiki synthesis / draft article",
        "type": "normal",
        "x": 0.0,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Authoring",
          "description": "Combine source evidence into a usable article or draft explanation.",
          "context": "The draft can support a Card proposal while leaving original material intact.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "card",
        "label": "Hapa Card draft",
        "type": "normal",
        "x": 0.0,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Candidate artifact",
          "description": "A draft Card turns the idea into a reusable structured unit.",
          "context": "It is still a proposal; forge, media, and review serve different purposes.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "anvil",
        "label": "hapa-anvil-node evaluates/forges",
        "type": "normal",
        "x": -102.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Card processing",
          "description": "Anvil evaluates or standardizes the proposed Card and can turn it into a forge result.",
          "context": "A forge result is not the same as review approval or publication.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "media",
        "label": "hapa-mlx-station generates media",
        "type": "media",
        "x": 102.5,
        "y": 520,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Media production",
          "description": "MLX Station generates image, video, or audio assets for the proposed work.",
          "context": "Keep media runs and outputs separate from Card acceptance, with a source reference for the assets.",
          "repo": "hapa-mlx-station",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "assets",
        "label": "Image/video/audio assets + sidecars",
        "type": "media",
        "x": 102.5,
        "y": 650,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Derivative output",
          "description": "These are the generated files and their companion metadata.",
          "context": "The metadata helps a later consumer choose the exact output and trace its generation without treating bytes as a canon decision.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "registry",
        "label": "Registry/projection entry",
        "type": "data",
        "x": -102.5,
        "y": 650,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Projection",
          "description": "The registry records a discoverable entry for the artifact or Card output.",
          "context": "A projection enables lookup by the app without claiming ownership of the source media or decisions.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "app",
        "label": "hapa-dev-proto card library",
        "type": "normal",
        "x": 0.0,
        "y": 780,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Consumption",
          "description": "The Dev Proto Card library is a place to browse or use Cards from the workflow.",
          "context": "Its listing can surface reviewable work; the library view is not itself proof of publication or provenance.",
          "repo": "hapa-dev-proto",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "feedback",
        "label": "Human/agent review",
        "type": "normal",
        "x": 0.0,
        "y": 910,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Review gate",
          "description": "A person or agent examines the result against its intended use and evidence.",
          "context": "Feedback goes back into the wiki as a correction, decision, or open question rather than overwriting source evidence.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      },
      {
        "id": "wiki",
        "label": "Wiki updates + open questions",
        "type": "data",
        "x": 0.0,
        "y": 1040,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Knowledge writeback",
          "description": "The wiki captures accepted changes and remaining questions from review.",
          "context": "Those answers feed future synthesis, creating a traceable loop instead of a one-time generation step.",
          "repo": "hapa-worldbuilding-wiki",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#cardmedia-loop"
        }
      }
    ],
    "edges": [
      {
        "from": "source",
        "to": "provenance",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "provenance",
        "to": "synthesis",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "synthesis",
        "to": "card",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "card",
        "to": "anvil",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "card",
        "to": "media",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "media",
        "to": "assets",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "anvil",
        "to": "registry",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "assets",
        "to": "registry",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "registry",
        "to": "app",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "app",
        "to": "feedback",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "feedback",
        "to": "wiki",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "wiki",
        "to": "synthesis",
        "label": "Published relationship",
        "dashed": true
      }
    ]
  },
  {
    "title": "Operations loop",
    "description": "From the published Hapa Flowcharts. Arrows show documented relationships, not verified live routes.",
    "nodes": [
      {
        "id": "status",
        "label": "Node status / gap / bug",
        "type": "normal",
        "x": -102.5,
        "y": 0,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Trigger",
          "description": "A status change, bug, or gap creates a reason to investigate.",
          "context": "Start with the observed symptom and keep it separate from a proposed fix.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#operations-loop"
        }
      },
      {
        "id": "overwatch",
        "label": ".Overwatch inventory/report",
        "type": "ops",
        "x": 102.5,
        "y": 0,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Operational record",
          "description": "Overwatch puts the observation into inventory or a coordination record.",
          "context": "It preserves a common task/evidence view without replacing the repo that owns the implementation.",
          "repo": "overwatch",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#operations-loop"
        }
      },
      {
        "id": "tasks",
        "label": "hapa-open-tasks-node",
        "type": "ops",
        "x": -102.5,
        "y": 130,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Triage",
          "description": "Open Tasks exposes and routes the scoped follow-up.",
          "context": "Discoverability makes the work easier to pick up; it does not grant action authority.",
          "repo": "hapa-open-tasks-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#operations-loop"
        }
      },
      {
        "id": "agent",
        "label": "hapa-agent-registry-node / human agent",
        "type": "ops",
        "x": 102.5,
        "y": 130,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Assigned actor",
          "description": "A human or a registered agent takes responsibility for the scoped task.",
          "context": "The registry provides a stable attribution identity; the project still sets authorization and acceptance rules.",
          "repo": "hapa-agent-registry-node",
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#operations-loop"
        }
      },
      {
        "id": "repo",
        "label": "Owning repo",
        "type": "normal",
        "x": -102.5,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Implementation owner",
          "description": "Open the repository that actually owns the affected behavior.",
          "context": "Read that repo's instructions and check existing evidence before changing it.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#operations-loop"
        }
      },
      {
        "id": "verify",
        "label": "Local verification",
        "type": "ops",
        "x": 102.5,
        "y": 260,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Evidence gate",
          "description": "Verify the change against the actual entry point or relevant test.",
          "context": "A pass has a scope: report what was verified and what remains untested.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#operations-loop"
        }
      },
      {
        "id": "commit",
        "label": "Commit in owning repo",
        "type": "ops",
        "x": -102.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Durable result",
          "description": "Record the approved source change in the owning repository.",
          "context": "A commit identifies exact bytes. It does not automatically prove deployment or user acceptance.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#operations-loop"
        }
      },
      {
        "id": "report",
        "label": "Update README / wiki / Overwatch",
        "type": "ops",
        "x": 102.5,
        "y": 390,
        "w": 177,
        "h": 60,
        "info": {
          "kind": "Writeback",
          "description": "Point the README, wiki, or Overwatch record at the verified result and remaining gaps.",
          "context": "This closes the coordination loop without duplicating the source repository as a second implementation owner.",
          "repo": null,
          "source": "https://github.com/calderwong/hapa/blob/main/docs/FLOWCHART.md#operations-loop"
        }
      }
    ],
    "edges": [
      {
        "from": "status",
        "to": "overwatch",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "overwatch",
        "to": "tasks",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "tasks",
        "to": "agent",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "agent",
        "to": "repo",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "repo",
        "to": "verify",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "verify",
        "to": "commit",
        "label": "Published relationship",
        "dashed": true
      },
      {
        "from": "commit",
        "to": "report",
        "label": "Published relationship",
        "dashed": true
      }
    ]
  }
];
window.PUBLIC_REPOS = {"hapa": "hapa", "hapa-agent-registry-node": "hapa-agent-registry-node", "hapa-avatar-builder": "hapa-avatar-builder", "hapa-avatar-node": "hapa-avatar-node", "hapa-awesome": "hapa-awesome", "hapa-catalog-node": "hapa-catalog-node", "hapa-crypto-node": "hapa-crypto-node", "hapa-dev-proto": "hapa-dev-proto", "hapa-janus-world-node": "hapa-janus-world-node", "hapa-keys-node": "hapa-keys-node", "hapa-lance-node": "hapa-lance-node", "hapa-language": "hapa-language", "hapa-living-comic": "hapa-living-comic", "hapa-llada-node": "hapa-llada-node", "hapa-luminastem-station": "hapa-luminastem-station", "hapa-mlx-station": "hapa-mlx-station", "hapa-node-space": "hapa", "hapa-open-tasks-node": "hapa-open-tasks-node", "hapa-overwatch-kanban": "hapa-overwatch-kanban", "hapa-overwind-node": "hapa-overwind-node", "hapa-quest-keeper": "hapa-quest-keeper", "hapa-second-brain": "hapa-second-brain", "hapa-song-registry": "hapa-song-registry", "hapa-spaceship-desktop-hijack": "hapa-spaceship-desktop-hijack", "hapa-telemetry-node": "hapa-telemetry-node", "hapa-verseUs-prototype": "hapa-verseUs-prototype", "hapa-versus": "hapa-verseUs-prototype", "hapa-wiki-viewer": "hapa-wiki-viewer", "hapa-worldbuilding-wiki": "hapa-worldbuilding-wiki", "overwatch": "overwatch", "overwatch-kanban": "hapa-overwatch-kanban", "quest-keeper": "hapa-quest-keeper", "worldbuilding-wiki": "hapa-worldbuilding-wiki"};
