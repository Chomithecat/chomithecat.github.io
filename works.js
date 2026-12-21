// Display order follows this list. Cover paths are relative to assets/site material/.
// coverPosition uses horizontal and vertical percentages. 50% 50% centers the crop.
const works = [
  { page: "morphogenesis.html",
    detail: {
      duration: "3 min 45 sec",
      video: "https://www.youtube.com/embed/tbSkZXD4vD4",
      folder: "moving-image/animation/morphorgenesis/",
      poster: "pics/cover2.webp?v=3fc43b3a8323",
      description: [
        "Morphogenesis is a fictional mythology inspired by the evolving figure of Nüwa, the creator goddess in Chinese mythology. Taking her transformation from an independent creator to a secondary figure in patriarchal narratives as a starting point, the work explores how power shapes cultural memory and whose stories are remembered, rewritten, or forgotten.",
        "Set within an imagined realm inhabited by forgotten goddesses and the spirits of unborn daughters, the work reimagines mythology through motion capture, real-time technologies, and virtual embodiment. Drawing on the ritual language of Nuo dance, it explores how digital bodies can give presence to what has been erased and imagine alternative ways of being."
      ],
      // Optional per-image style: { width: "80%", justifySelf: "center" }.
      // For future cropping set aspectRatio, objectFit: "cover" and objectPosition.
      stills: [
        { file: "pics/still-01.webp?v=f6387a4623a8", width: 2560, height: 1433 },
        { file: "pics/still-02.webp?v=7286fd6ab265", width: 2560, height: 1431 },
        { file: "pics/still-03.jpg", width: 2900, height: 1634 }
      ],
      groups: [
        { columns: 3, ratio: "4 / 3", credit: "Motion capture performer: Beile Hu", images: [
          { file: "process/mocap/process-01.webp?v=5c27f34ad1da", width: 2998, height: 1690, crop: [202, 540, 1356] },
          { file: "process/mocap/process-02.webp?v=b56e0eb3bd48", width: 3016, height: 1692, crop: [794, 533, 1356] },
          { file: "process/mocap/process-03.webp?v=dbc1ee176c67", width: 2996, height: 1700, crop: [1026, 590, 1278] }
        ] },
        { columns: 1, credit: "Character texturing", images: [
          { file: "process/texture/process-04.jpg?v=38bdcede32ce", width: 2870, height: 1537 }
        ] },
        { columns: 2, credit: "Digital sculpting", images: [
          { file: "process/face mask/process-05.jpg?v=d13211266bd6", width: 2897, height: 1748, style: { aspectRatio: "5 / 3", objectFit: "cover", objectPosition: "50% 70%" } },
          { file: "process/face mask/process-06.jpg?v=f6f1392ee1c3", width: 2908, height: 1772, style: { aspectRatio: "5 / 3", objectFit: "cover", objectPosition: "50% 9%" } }
        ] }
      ]
    },
    title: "Morphogenesis", year: "2025", medium: "3D animation",
    coverPosition: "50% 50%", cover: "moving-image/animation/morphorgenesis/pics/cover2-works.webp?v=a6daf29fddfe" },
  { page: "erase-me.html",
    detail: {
      year: "2024–2025",
      duration: "3 min 31 sec",
      video: "https://www.youtube.com/embed/1fBrxqS6ih4",
      folder: "moving-image/experimental video/erase me/erase me_installation/",
      poster: "poster.jpg",
      description: [
        "Erase Me explores the desire to disappear and escape the visible markers that define identity. Created during a time of personal withdrawal, the work reflects a longing to exist beyond constant interpretation through gender, race, or emotion. It imagines a suspended state of being, flattened and formless, untouched by time, history, or narrative.",
        "Presented in two iterations, the work projects moving images onto sand and water. Through these shifting material surfaces, the image becomes unstable and vulnerable to physical disturbance, allowing disappearance to unfold as both a visual and embodied experience."
      ],
      installations: [
        [
          [{ file: "cover.webp?v=1d423d8c372b", width: 1920, height: 2560 },
           { file: "01-corrected.webp", width: 1536, height: 2048 }],
          [{ file: "unused.JPG", width: 1600, height: 900 }]
        ],
        [
          [{ file: "03.webp?v=068e365888be", width: 2560, height: 1920 }],
          [{ file: "04.webp?v=0100f50bc22b", width: 2560, height: 1920 },
           { file: "05.webp?v=7185916af0f0", width: 2560, height: 1920 }]
        ]
      ]
    },
    title: "Erase Me", year: "2024", medium: "Video installation",
    coverPosition: "50% 50%", cover: "moving-image/experimental video/erase me/erase me_installation/cover-works.webp?v=d51606fbb949" },
  { page: "reincarnation.html",
    detail: {
      folder: "game/",
      video: "https://www.youtube.com/embed/WhXqTA_M_8s",
      lead: { file: "pics/01-game-still.JPG", width: 2554, height: 1354 },
      description: [
        "Reincarnation is an experimental walking simulator inspired by the Buddhist Six Realms: God, Demigod, Human, Animal, Hungry Ghost, and Hell. The game follows a ghost as she journeys through these realms, witnessing her own cycle of reincarnation.",
        "While players can choose where to begin and freely navigate each realm, they cannot intervene in the unfolding stories, alter the course of events, or escape the cycle. By deliberately restricting player agency, the work questions the assumption that interactivity grants control. Rather than simply telling the story of a trapped ghost, the game invites players to inhabit her condition, experiencing the tension between freedom of movement and the inability to change their own fate.",
        "The installation brings together the playable game, simulated VTuber livestreams, and a physical reconstruction of an in-game environment."
      ],
      galleryRows: [
        { credit: "Game interface", images: [{ file: "pics/02-game-menu.jpg", width: 2873, height: 1796 }] },
        { credit: "Game still", images: [{ file: "pics/03-game-still.webp?v=67d29210294b", width: 2560, height: 1597 }] },
        { images: [{ file: "installation/04-installation.webp?v=7b95b414b9da", width: 2560, height: 1707 }],
          credit: "Installation view, 2025" },
        { credit: "Audience interaction", images: [{ file: "installation/05-audience.webp?v=ddad8e9dd4f6", width: 2560, height: 1707 }] },
        { images: [
          { file: "installation/06-installation.webp?v=23bd7c3d9adb", width: 2560, height: 1707 },
          { file: "installation/07-installation-detail.webp?v=8233f76fa814", width: 2560, height: 1707 }
        ], credit: "Installation details" }
      ]
    },
    title: "Reincarnation", year: "2025", medium: "Experimental game",
    coverPosition: "50% 50%", cover: "game/installation/cover3.webp?v=f80c2107382b" },
  { page: "the-wedding-banquet.html",
    detail: {
      folder: "moving-image/experimental video/the wedding banquet/",
      duration: "1 min 26 sec",
      video: "https://www.youtube.com/embed/D3xNFBL9-s8",
      lead: { file: "cover.webp?v=36bb467139ce", width: 2560, height: 1707 },
      poster: "05-production.webp?v=2cf91de3e4be",
      description: [
        "The Wedding Banquet reimagines the womb as a living, intelligent entity through a thorn-covered creature resembling a neural network. Combining live-action footage and 3D animation, the work examines how women's reproductive bodies are regulated through social expectations and medical authority. Drawing on the concept of biopower, it questions the reduction of the body to its reproductive and productive functions."
      ],
      installations: [
        [[{ file: "01-video-still.webp?v=e70e3540c114", width: 2560, height: 1457 },
          { file: "02-video-still.webp?v=6602e2e62dcb", width: 2560, height: 1436 }]],
        [[{ file: "03-model.jpg", width: 3107, height: 1748 }],
         [{ file: "04-model-detail.webp?v=b86f78370c2d", width: 2560, height: 1440 }]]
      ]
    },
    title: "The Wedding Banquet", year: "2024", medium: "Experimental video",
    coverPosition: "50% 50%", cover: "moving-image/experimental video/the wedding banquet/cover-works.webp?v=f88e8506d566" },
  { page: "the-unfinished-body.html",
    detail: {
      folder: "installation/the unfinished body/",
      lead: { file: "spine/cover2.webp?v=574f814015e5", width: 3200, height: 2133 },
      description: [
        "The Unfinished Body imagines a digital being in the process of growing flesh. Its body remains unstable, caught between formation and dissolution, as growth and decay occur simultaneously.",
        "Through digital sculpting and 3D printing, the work explores the transition from a virtual existence to a physical body, imagining embodiment not as a completed state but as an ongoing process of becoming."
      ],
      galleryRows: [
        { images: [{ file: "crying human/01-body-full.webp?v=7c0eadab1411", width: 1671, height: 941 }] },
        { images: [
          { file: "crying human/02-body-detail.webp?v=ee2a8fa64a7c", width: 2048, height: 1365 },
          { file: "crying human/03-body-face.webp?v=88b8be449d8d", width: 2048, height: 1365 }
        ] },
        { images: [
          { file: "spine/04-spine-front-edited.webp?v=c04c5004769e", width: 2133, height: 3200 },
          { file: "spine/05-spine-side.webp?v=85484a81d7c5", width: 2133, height: 3200 }
        ] },
        { layout: "vase-pair", images: [
          { file: "vase/07-vase-detail.webp?v=0f5f663af42c", width: 2133, height: 3200 },
          { file: "vase/06-vase-full.webp?v=d9f4d686c079", width: 2133, height: 3200 }
        ] }
      ],
      groups: [
        { columns: 3, ratio: "2 / 3", credit: "3D sculpting in ZBrush", images: [
          { file: "MODELING PROCESS/08-process-body.jpg", width: 3840, height: 2160, crop: [1240, 0, 1440] },
          { file: "MODELING PROCESS/09-process-spine.jpg", width: 3840, height: 2160, crop: [1014, 0, 1440] },
          { file: "MODELING PROCESS/10-process-vase.jpg", width: 3840, height: 2160, crop: [1040, 0, 1440] }
        ] }
      ]
    },
    title: "The Unfinished Body", year: "2025", medium: "Installation",
    coverPosition: "50% 50%", cover: "installation/the unfinished body/spine/cover2-works.webp?v=3fe2cb74c148" },
  { page: "the-floating-gravestones.html",
    detail: {
      folder: "moving-image/animation/THE_FLOATING_GRAVESTONES_PIC/",
      duration: "3 min 51 sec",
      video: "https://www.youtube.com/embed/-1wxvq3YDjU",
      poster: "cover.webp?v=26b37fdf7ffc",
      description: [
        "The Floating Gravestones explores the experience of dissociation through fragmented landscapes and recurring digital bodies.",
        "One day, I could no longer sustain my existence and dissolved into an echo in the air."
      ],
      installations: [[
        [{ file: "01-dissociation.JPG", width: 1920, height: 1080 }],
        [{ file: "04-cake.JPG", width: 1920, height: 1080 },
         { file: "05-gravestones.JPG", width: 1920, height: 1080 }],
        [{ file: "02-room.jpg", width: 1920, height: 1080 }],
        [{ file: "06-floating.webp?v=8857a81c073e", width: 2560, height: 1436 }]
      ]]
    },
    title: "The Floating Gravestones", year: "2024", medium: "3D animation",
    coverPosition: "50% 50%", cover: "moving-image/animation/THE_FLOATING_GRAVESTONES_PIC/cover-works.webp?v=edebce6ca0c2" },
  { page: "a-manifesto.html",
    detail: {
      folder: "moving-image/animation/a manifesto/",
      editions: [
        "2023 · 3D animation and text · 1 min 58 sec",
        "2024 · 3D animation · 10 sec"
      ],
      videoTitle: "A Manifesto II",
      video: "https://www.youtube.com/embed/PA7B648AZlo",
      poster: "video-cover.webp?v=bded69982f14",
      description: [
        "A Manifesto is set in a fictional world where “I” embody the will of the universe, traveling back in time as a witch, a scholar, and an artist in an attempt to change the world. Yet every attempt ends in failure: “I” am killed by mobs and dictators or perish in an inevitable war.",
        "The manifesto is written after “I” die in a nuclear war. As the nuclear winter comes to an end, “I” prepare to be reborn and begin the revolutionary journey once again.",
        "A Manifesto II is a short animation study that revisits the original work."
      ],
      installations: [[
        [{ file: "01-avatars.webp?v=e99bc38f021f", width: 2560, height: 1433 }],
        [{ file: "02-billboard.webp?v=ca1781c7cdd3", width: 2560, height: 1440 }]
      ]]
    },
    title: "A Manifesto", year: "2023–2024", medium: "3D animation, text",
    coverPosition: "50% 50%", cover: "moving-image/animation/a manifesto/cover2.webp?v=5f7c0b3b987c" },
  { page: "landing.html",
    detail: {
      folder: "moving-image/experimental video/landing/",
      duration: "1 min 23 sec",
      lead: { file: "cover.jpg?v=a9768c648dd7", width: 5472, height: 3072 },
      video: "https://www.youtube.com/embed/9XmXIDn2sA4",
      poster: "04-video-cover.webp?v=e8037780f11a",
      description: [
        "Landing delves into the body as a sentient being, exploring its biological essence beyond mere flesh. The performer uses a microscope to scan her body, entering a meditative state on life forms. The accompanying soundscape is composed of notes derived from the electric currents emitted by the body itself."
      ],
      installations: [
        [[{ file: "02-still.webp?v=80724780f664", width: 2421, height: 1362 },
          { file: "03-still.webp?v=f3e7824823a2", width: 2560, height: 1435 }]]
      ]
    },
    title: "Landing", year: "2023", medium: "Experimental video",
    coverPosition: "50% 50%", cover: "moving-image/experimental video/landing/cover.jpg?v=a9768c648dd7" },
  { page: "phantom.html",
    detail: {
      folder: "moving-image/experimental video/phantom/",
      duration: "1 min 46 sec",
      lead: { file: "cover.webp?v=3ba790365151", width: 2560, height: 1433 },
      description: [
        "Phantom is a mixed-media monument, an ode to lost witches and goddesses. They were hunted, weaponized, and erased. Their spirits have long awaited a calling.",
        "And this is it."
      ],
      installations: [
        [[{ file: "04-still.webp?v=c3437d0ea5e2", width: 2560, height: 1442 }],
         [{ file: "02-still.webp?v=26e59a654163", width: 2560, height: 1428 },
          { file: "03-still.webp?v=cb9990d73c3b", width: 2560, height: 1434 }]],
        [[{ file: "phantom_installation/05-installation.jpeg", width: 1650, height: 928 },
          { file: "phantom_installation/06-installation.jpeg", width: 1060, height: 1590 }]]
      ]
    },
    title: "Phantom", year: "2023", medium: "Video Installation",
    coverPosition: "50% 50%", cover: "moving-image/experimental video/phantom/cover-works.webp?v=5cb6e58b65b3" },
  { page: "the-funeral.html",
    detail: {
      folder: "installation/the funeral/",
      lead: { file: "cover2.webp?v=a0b464d32128", width: 2048, height: 1367 },
      description: [
        "The Funeral responds to reports of pets being killed as part of disinfection measures under China's zero-COVID policy.",
        "Through photographs, pet toys, personal belongings, and candles, I created a funeral to mourn these animals and commemorate their lives."
      ],
      installations: [
        [[{ file: "02-installation.webp?v=1b651dfe48d6", width: 1206, height: 1698 }],
         [{ file: "03-detail.webp?v=e880e9d1d7d2", width: 2560, height: 1649 },
          { file: "04-detail.webp?v=aefc185fe480", width: 3200, height: 2133 }]],
        [[{ file: "05-detail.webp?v=4ad53a21eb67", width: 2560, height: 1438 }]]
      ]
    },
    title: "The Funeral", year: "2023", medium: "Installation",
    coverPosition: "50% 50%", cover: "installation/the funeral/cover2-works.webp?v=0db6031384bf" },
];

const gallery = document.querySelector(".gallery");
if (gallery) for (const work of works) {
  if (!work.cover) continue;

  const figure = document.createElement("figure");
  const image = new Image();
  image.alt = "";
  image.style.objectPosition = work.coverPosition || "center";
  if (gallery.childElementCount >= 2) image.loading = "lazy";
  image.src = "assets/site material/" + work.cover;

  const caption = document.createElement("figcaption");
  caption.textContent = work.title;
  const details = [work.medium, work.year].filter(Boolean).join(", ");
  if (details) {
    const metadata = document.createElement("small");
    metadata.textContent = details;
    caption.append(metadata);
  }
  figure.append(image, caption);
  if (work.page) {
    const link = document.createElement("a");
    link.href = work.page;
    link.append(figure);
    gallery.append(link);
  } else {
    gallery.append(figure);
  }
}
