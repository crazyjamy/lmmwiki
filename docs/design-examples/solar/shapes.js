// scripts/star-shapes.mjs로 추출한 Lv.5 원화
window.starShapes = [
  {
    "id": "soot",
    "name": "움브라",
    "shape": "fluff",
    "inset": 0,
    "body": "<defs>\n <linearGradient id=\"dust-glow-1\" x1=\"14%\" y1=\"5%\" x2=\"82%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"rgb(214, 206, 197)\"/><stop offset=\"0.47\" stop-color=\"rgb(123, 128, 129)\"/><stop offset=\"0.76\" stop-color=\"rgb(149, 138, 185)\"/><stop offset=\"1\" stop-color=\"rgb(188, 168, 203)\"/></linearGradient>\n <radialGradient id=\"dust-reflection-1\" cx=\"24%\" cy=\"17%\" r=\"58%\">\n <stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".72\"/><stop offset=\".38\" stop-color=\"#f6fcff\" stop-opacity=\".27\"/><stop offset=\"1\" stop-color=\"#f6fcff\" stop-opacity=\"0\"/>\n </radialGradient>\n </defs>\n <defs><clipPath id=\"dust-pattern-1\"><path d=\"M25 28C24 13 42 10 50 22C62 8 80 16 77 30C93 27 98 45 85 51C98 62 87 79 74 74C77 89 59 93 50 81C41 93 23 89 26 74C11 80 3 64 15 52C3 41 12 25 25 28Z\"/></clipPath></defs>\n <g transform=\"translate(50 50) scale(1) translate(-50 -50)\"><g class=\"dust-body\"><path d=\"M25 28C24 13 42 10 50 22C62 8 80 16 77 30C93 27 98 45 85 51C98 62 87 79 74 74C77 89 59 93 50 81C41 93 23 89 26 74C11 80 3 64 15 52C3 41 12 25 25 28Z\" fill=\"url(#dust-glow-1)\"/>\n <path d=\"M25 28C24 13 42 10 50 22C62 8 80 16 77 30C93 27 98 45 85 51C98 62 87 79 74 74C77 89 59 93 50 81C41 93 23 89 26 74C11 80 3 64 15 52C3 41 12 25 25 28Z\" fill=\"url(#dust-reflection-1)\" stroke=\"#fff4\" stroke-width=\".75\" stroke-linejoin=\"round\"/>\n <g class=\"star-pattern\" clip-path=\"url(#dust-pattern-1)\" fill=\"currentColor\" color=\"#352743\" opacity=\".24\"><path d=\"M38 26l2 4 4 2-4 2-2 4-2-4-4-2 4-2ZM64 65l2 3 3 2-3 1-2 4-1-4-4-1 4-2Z\"/></g></g></g>"
  },
  {
    "id": "pink",
    "name": "로제타",
    "shape": "square",
    "inset": 0,
    "body": "<defs>\n <linearGradient id=\"dust-glow-1\" x1=\"14%\" y1=\"5%\" x2=\"82%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"rgb(251, 219, 222)\"/><stop offset=\"0.47\" stop-color=\"rgb(244, 168, 209)\"/><stop offset=\"0.76\" stop-color=\"rgb(216, 160, 229)\"/><stop offset=\"1\" stop-color=\"rgb(233, 183, 233)\"/></linearGradient>\n <radialGradient id=\"dust-reflection-1\" cx=\"24%\" cy=\"17%\" r=\"58%\">\n <stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".72\"/><stop offset=\".38\" stop-color=\"#f6fcff\" stop-opacity=\".27\"/><stop offset=\"1\" stop-color=\"#f6fcff\" stop-opacity=\"0\"/>\n </radialGradient>\n </defs>\n <defs><clipPath id=\"dust-pattern-1\"><path d=\"M32 17H68Q84 17 84 34V68Q84 84 68 84H32Q16 84 16 68V34Q16 17 32 17Z\"/></clipPath></defs>\n <g transform=\"translate(50 50) scale(1) translate(-50 -50)\"><g class=\"dust-body\"><path d=\"M32 17H68Q84 17 84 34V68Q84 84 68 84H32Q16 84 16 68V34Q16 17 32 17Z\" fill=\"url(#dust-glow-1)\"/>\n <path d=\"M32 17H68Q84 17 84 34V68Q84 84 68 84H32Q16 84 16 68V34Q16 17 32 17Z\" fill=\"url(#dust-reflection-1)\" stroke=\"#fff4\" stroke-width=\".75\" stroke-linejoin=\"round\"/>\n <g class=\"star-pattern\" clip-path=\"url(#dust-pattern-1)\" fill=\"currentColor\" color=\"#352743\" opacity=\".24\"><circle cx=\"35\" cy=\"30\" r=\"3\"/><circle cx=\"46\" cy=\"26\" r=\"2\"/><circle cx=\"30\" cy=\"39\" r=\"1.6\"/></g></g></g>"
  },
  {
    "id": "mint",
    "name": "루나",
    "shape": "diamond",
    "expression": "wink",
    "inset": 0,
    "body": "<defs>\n <linearGradient id=\"dust-glow-1\" x1=\"14%\" y1=\"5%\" x2=\"82%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"rgb(234, 237, 223)\"/><stop offset=\"0.47\" stop-color=\"rgb(189, 225, 214)\"/><stop offset=\"0.76\" stop-color=\"rgb(185, 192, 232)\"/><stop offset=\"1\" stop-color=\"rgb(213, 204, 234)\"/></linearGradient>\n <radialGradient id=\"dust-reflection-1\" cx=\"24%\" cy=\"17%\" r=\"58%\">\n <stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".72\"/><stop offset=\".38\" stop-color=\"#f6fcff\" stop-opacity=\".27\"/><stop offset=\"1\" stop-color=\"#f6fcff\" stop-opacity=\"0\"/>\n </radialGradient>\n </defs>\n <defs><clipPath id=\"dust-pattern-1\"><path d=\"M43 16Q50 9 57 16L84 43Q91 50 84 57L57 84Q50 91 43 84L16 57Q9 50 16 43Z\"/></clipPath></defs>\n <g transform=\"translate(50 50) scale(1) translate(-50 -50)\"><g class=\"dust-body\"><path d=\"M43 16Q50 9 57 16L84 43Q91 50 84 57L57 84Q50 91 43 84L16 57Q9 50 16 43Z\" fill=\"url(#dust-glow-1)\"/>\n <path d=\"M43 16Q50 9 57 16L84 43Q91 50 84 57L57 84Q50 91 43 84L16 57Q9 50 16 43Z\" fill=\"url(#dust-reflection-1)\" stroke=\"#fff4\" stroke-width=\".75\" stroke-linejoin=\"round\"/>\n <g class=\"star-pattern\" clip-path=\"url(#dust-pattern-1)\" fill=\"currentColor\" color=\"#352743\" opacity=\".24\"><path d=\"M34 23h29l9 12-16-4ZM27 63l14 6 9 12Z\"/></g></g></g>"
  },
  {
    "id": "night",
    "name": "해왕성",
    "shape": "moon",
    "expression": "sleepy",
    "inset": 9,
    "body": "<defs>\n <linearGradient id=\"dust-glow-1\" x1=\"14%\" y1=\"5%\" x2=\"82%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"rgb(224, 216, 211)\"/><stop offset=\"0.47\" stop-color=\"rgb(157, 158, 176)\"/><stop offset=\"0.76\" stop-color=\"rgb(167, 155, 211)\"/><stop offset=\"1\" stop-color=\"rgb(201, 179, 220)\"/></linearGradient>\n <radialGradient id=\"dust-reflection-1\" cx=\"24%\" cy=\"17%\" r=\"58%\">\n <stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".72\"/><stop offset=\".38\" stop-color=\"#f6fcff\" stop-opacity=\".27\"/><stop offset=\"1\" stop-color=\"#f6fcff\" stop-opacity=\"0\"/>\n </radialGradient>\n </defs>\n <defs><clipPath id=\"dust-pattern-1\"><path d=\"M63 15C41 8 20 24 17 48C14 73 32 88 54 87C67 86 78 77 83 66C69 76 56 71 54 60C60 57 65 47 62 41C53 31 58 21 63 15Z\"/></clipPath></defs>\n <g transform=\"translate(50 50) scale(1) translate(-50 -50)\"><g class=\"dust-body\"><path d=\"M63 15C41 8 20 24 17 48C14 73 32 88 54 87C67 86 78 77 83 66C69 76 56 71 54 60C60 57 65 47 62 41C53 31 58 21 63 15Z\" fill=\"url(#dust-glow-1)\"/>\n <path d=\"M63 15C41 8 20 24 17 48C14 73 32 88 54 87C67 86 78 77 83 66C69 76 56 71 54 60C60 57 65 47 62 41C53 31 58 21 63 15Z\" fill=\"url(#dust-reflection-1)\" stroke=\"#fff4\" stroke-width=\".75\" stroke-linejoin=\"round\"/>\n <g class=\"star-pattern\" clip-path=\"url(#dust-pattern-1)\" fill=\"currentColor\" color=\"#352743\" opacity=\".24\"><circle cx=\"35\" cy=\"30\" r=\"3\"/><circle cx=\"46\" cy=\"26\" r=\"2\"/><circle cx=\"30\" cy=\"39\" r=\"1.6\"/></g></g></g>"
  },
  {
    "id": "dew",
    "name": "셀레네",
    "shape": "drop",
    "expression": "surprised",
    "inset": 0,
    "body": "<defs>\n <linearGradient id=\"dust-glow-1\" x1=\"14%\" y1=\"5%\" x2=\"82%\" y2=\"100%\"><stop offset=\"0\" stop-color=\"rgb(233, 235, 229)\"/><stop offset=\"0.47\" stop-color=\"rgb(186, 219, 231)\"/><stop offset=\"0.76\" stop-color=\"rgb(184, 188, 241)\"/><stop offset=\"1\" stop-color=\"rgb(212, 202, 241)\"/></linearGradient>\n <radialGradient id=\"dust-reflection-1\" cx=\"24%\" cy=\"17%\" r=\"58%\">\n <stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".72\"/><stop offset=\".38\" stop-color=\"#f6fcff\" stop-opacity=\".27\"/><stop offset=\"1\" stop-color=\"#f6fcff\" stop-opacity=\"0\"/>\n </radialGradient>\n </defs>\n <defs><clipPath id=\"dust-pattern-1\"><path d=\"M44 16Q50 7 56 16C66 31 83 47 83 62C83 80 68 89 50 89C32 89 17 80 17 62C17 47 34 31 44 16Z\"/></clipPath></defs>\n <g transform=\"translate(50 50) scale(1) translate(-50 -50)\"><g class=\"dust-body\"><path d=\"M44 16Q50 7 56 16C66 31 83 47 83 62C83 80 68 89 50 89C32 89 17 80 17 62C17 47 34 31 44 16Z\" fill=\"url(#dust-glow-1)\"/>\n <path d=\"M44 16Q50 7 56 16C66 31 83 47 83 62C83 80 68 89 50 89C32 89 17 80 17 62C17 47 34 31 44 16Z\" fill=\"url(#dust-reflection-1)\" stroke=\"#fff4\" stroke-width=\".75\" stroke-linejoin=\"round\"/>\n <g class=\"star-pattern\" clip-path=\"url(#dust-pattern-1)\" fill=\"currentColor\" color=\"#352743\" opacity=\".24\"><path d=\"M24 36Q37 29 51 31M50 72Q66 74 77 64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\"/></g></g></g>"
  }
];
