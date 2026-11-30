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
        "h": 60
      },
      {
        "id": "wiki",
        "label": "Worldbuilding Wiki",
        "type": "data",
        "x": -205.0,
        "y": 130,
        "w": 177,
        "h": 60
      },
      {
        "id": "overwatch",
        "label": ".Overwatch",
        "type": "ops",
        "x": 0.0,
        "y": 130,
        "w": 177,
        "h": 60
      },
      {
        "id": "app",
        "label": "hapa-dev-proto",
        "type": "normal",
        "x": 205.0,
        "y": 130,
        "w": 177,
        "h": 60
      },
      {
        "id": "canon",
        "label": "Canon",
        "type": "data",
        "x": -512.5,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "names",
        "label": "Names",
        "type": "data",
        "x": -307.5,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "systems",
        "label": "Systems",
        "type": "data",
        "x": -102.5,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "cards",
        "label": "Cards",
        "type": "data",
        "x": 102.5,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "raw",
        "label": "Raw provenance",
        "type": "data",
        "x": 307.5,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "media",
        "label": "hapa-mlx-station",
        "type": "media",
        "x": -512.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "llm",
        "label": "hapa-llada-node",
        "type": "normal",
        "x": -307.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "search",
        "label": "hapa-lance-node",
        "type": "data",
        "x": -102.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "tasks",
        "label": "hapa-open-tasks-node",
        "type": "ops",
        "x": 102.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "telemetry",
        "label": "hapa-telemetry-node",
        "type": "ops",
        "x": 307.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "keys",
        "label": "hapa-keys-node",
        "type": "ops",
        "x": 512.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "agents",
        "label": "hapa-agent-registry-node",
        "type": "ops",
        "x": -512.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "crypto",
        "label": "hapa-crypto-node",
        "type": "ops",
        "x": -307.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "world",
        "label": "hapa-janus-world-node",
        "type": "normal",
        "x": -102.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "avatar",
        "label": "hapa-avatar-node",
        "type": "media",
        "x": 307.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "songs",
        "label": "hapa-song-registry",
        "type": "media",
        "x": 512.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "comic",
        "label": "hapa-living-comic",
        "type": "media",
        "x": -102.5,
        "y": 650,
        "w": 177,
        "h": 60
      },
      {
        "id": "cymatica",
        "label": "Cymatica / LuminaStem",
        "type": "media",
        "x": 102.5,
        "y": 650,
        "w": 177,
        "h": 60
      },
      {
        "id": "forge",
        "label": "hapa-anvil-node",
        "type": "normal",
        "x": 512.5,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "spaceship",
        "label": "Janus spaceship desktop",
        "type": "normal",
        "x": 102.5,
        "y": 520,
        "w": 177,
        "h": 60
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
        "h": 60
      },
      {
        "id": "readme",
        "label": "Read master README",
        "type": "normal",
        "x": 0.0,
        "y": 130,
        "w": 177,
        "h": 60
      },
      {
        "id": "human",
        "label": "Human or AI?",
        "type": "normal",
        "x": 0.0,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "intro",
        "label": "Canon/Introduction for Humans",
        "type": "normal",
        "x": -102.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "ai",
        "label": "Canon/Introduction for AIs + Overwatch protocols",
        "type": "normal",
        "x": 102.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "wiki",
        "label": "World Bible + Living Canon Map",
        "type": "data",
        "x": -102.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "ops",
        "label": ".Overwatch + target node README",
        "type": "normal",
        "x": 102.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "nodepick",
        "label": "Pick node or wiki area",
        "type": "normal",
        "x": 0.0,
        "y": 650,
        "w": 177,
        "h": 60
      },
      {
        "id": "work",
        "label": "Work in owning repo/wiki area",
        "type": "normal",
        "x": 0.0,
        "y": 780,
        "w": 177,
        "h": 60
      },
      {
        "id": "verify",
        "label": "Verify",
        "type": "ops",
        "x": 0.0,
        "y": 910,
        "w": 177,
        "h": 60
      },
      {
        "id": "update",
        "label": "Update README/wiki/Overwatch if map changed",
        "type": "normal",
        "x": 0.0,
        "y": 1040,
        "w": 177,
        "h": 60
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
        "h": 60
      },
      {
        "id": "provenance",
        "label": "Raw + Artifact provenance pages",
        "type": "normal",
        "x": 0.0,
        "y": 130,
        "w": 177,
        "h": 60
      },
      {
        "id": "synthesis",
        "label": "Wiki synthesis / draft article",
        "type": "normal",
        "x": 0.0,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "card",
        "label": "Hapa Card draft",
        "type": "normal",
        "x": 0.0,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "anvil",
        "label": "hapa-anvil-node evaluates/forges",
        "type": "normal",
        "x": -102.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "media",
        "label": "hapa-mlx-station generates media",
        "type": "media",
        "x": 102.5,
        "y": 520,
        "w": 177,
        "h": 60
      },
      {
        "id": "assets",
        "label": "Image/video/audio assets + sidecars",
        "type": "media",
        "x": 102.5,
        "y": 650,
        "w": 177,
        "h": 60
      },
      {
        "id": "registry",
        "label": "Registry/projection entry",
        "type": "data",
        "x": -102.5,
        "y": 650,
        "w": 177,
        "h": 60
      },
      {
        "id": "app",
        "label": "hapa-dev-proto card library",
        "type": "normal",
        "x": 0.0,
        "y": 780,
        "w": 177,
        "h": 60
      },
      {
        "id": "feedback",
        "label": "Human/agent review",
        "type": "normal",
        "x": 0.0,
        "y": 910,
        "w": 177,
        "h": 60
      },
      {
        "id": "wiki",
        "label": "Wiki updates + open questions",
        "type": "data",
        "x": 0.0,
        "y": 1040,
        "w": 177,
        "h": 60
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
        "h": 60
      },
      {
        "id": "overwatch",
        "label": ".Overwatch inventory/report",
        "type": "ops",
        "x": 102.5,
        "y": 0,
        "w": 177,
        "h": 60
      },
      {
        "id": "tasks",
        "label": "hapa-open-tasks-node",
        "type": "ops",
        "x": -102.5,
        "y": 130,
        "w": 177,
        "h": 60
      },
      {
        "id": "agent",
        "label": "hapa-agent-registry-node / human agent",
        "type": "ops",
        "x": 102.5,
        "y": 130,
        "w": 177,
        "h": 60
      },
      {
        "id": "repo",
        "label": "Owning repo",
        "type": "normal",
        "x": -102.5,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "verify",
        "label": "Local verification",
        "type": "ops",
        "x": 102.5,
        "y": 260,
        "w": 177,
        "h": 60
      },
      {
        "id": "commit",
        "label": "Commit in owning repo",
        "type": "ops",
        "x": -102.5,
        "y": 390,
        "w": 177,
        "h": 60
      },
      {
        "id": "report",
        "label": "Update README / wiki / Overwatch",
        "type": "ops",
        "x": 102.5,
        "y": 390,
        "w": 177,
        "h": 60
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
