const fishPhotos = [
  {
    date: "Apr. 2026",
    photos: [
      {
        src: "assets/fish/apr18_26.webp", width: 1280, height: 1707,
        crop: { ratio: 5/4, position: "50% 17%" },
        caption: "the one and only of '26.",
        alt: "Holding a trout and a landing net in a sunlit river."
      },
      {
        src: "assets/fish/2apr18_26.webp", width: 1280, height: 720,
        caption: "somewhat satisfied the urge.",
        alt: "A trout held out over the net in clear green water."
      },
    ]
  },
  {
    date: "Dec. 2025",
    photos: [
      {
        src: "assets/fish/trout.webp", width: 1000, height: 800,
        caption: "the perfect fly day, end of an era.",
        alt: "A spotted trout at the surface beside an angler in a blue beanie."
      },
    ]
  },
  {
    date: "Nov. 2025",
    photos: [
      {
        src: "assets/fish/bfscoho.webp", width: 1000, height: 800,
        caption: "coho rodeo 3.",
        alt: "An angler holding a coho on a sunny river."
      },
      {
        src: "assets/fish/rodeo3.webp", width: 1280, height: 1024,
        caption: "gettin bent.",
        alt: "A rod bent in a deep arc as the crew gets the net ready."
      },
    ]
  },
  {
    date: "Sept. 2025",
    photos: [
      {
        src: "assets/fish/king.webp", width: 1000, height: 800,
        caption: "filled the freezer, best fight of '25.",
        alt: "A large king salmon held up in front of misty hills."
      },
      {
        src: "assets/fish/freeze2.webp", width: 1280, height: 1024,
        caption: "double ups what we do.",
        alt: "A silver salmon on the boat in pouring rain."
      },
      {
        src: "assets/fish/freeze3.webp", width: 1280, height: 798,
        caption: "might be a pr.",
        alt: "A broad silver salmon held up across the boat."
      },
      {
        src: "assets/fish/freeze4.webp", width: 1008, height: 756,
        caption: "def a pr.",
        alt: "Holding a big salmon at the boat ramp."
      },
    ]
  },
  {
    date: "Jul. 2025",
    photos: [
      {
        src: "assets/fish/brown.webp", width: 1000, height: 800,
        caption: "exotic pattern pic, first ever brown trout.",
        alt: "Close-up of a golden brown trout with dark spots."
      },
      {
        src: "assets/fish/b2.webp", width: 1280, height: 1024,
        caption: "ferocious.",
        alt: "A brown trout twisting in the angler’s hands."
      },
    ]
  },
  {
    date: "Jul. 2025",
    photos: [
      {
        src: "assets/fish/fallqua.webp", width: 1000, height: 800,
        caption: "chromer w/ the brotisserie, super gud eats.",
        alt: "Two anglers showing their catch with a bridge behind them."
      },
    ]
  },
  {
    date: "Jun. 2025",
    photos: [
      {
        src: "assets/fish/jun20_25.webp", width: 1111, height: 828,
        caption: "three day float on the qua: seal took a nibble.",
        alt: "Holding a silver fish with a bite missing near its tail."
      },
    ]
  },
  {
    date: "Dec. 2024",
    photos: [
      {
        src: "assets/fish/bull.webp", width: 1000, height: 800,
        caption: "snowy alpine bull.",
        alt: "An angler holding a bull trout below a snowy slope."
      },
      {
        src: "assets/fish/bull2.webp", width: 1280, height: 1024,
        caption: "glacier temp waters.",
        alt: "An underwater view of a bull trout just below the surface."
      },
      {
        src: "assets/fish/bull3.webp", width: 1280, height: 720,
        caption: "little late to the king run.",
        alt: "A salmon held close to the water with droplets on the lens."
      },
    ]
  },
  {
    date: "Nov. 2024",
    photos: [
      {
        src: "assets/fish/twitch.webp", width: 1000, height: 800,
        caption: "full kipe twitcher bite, colored up river hound.",
        alt: "Close-up of a fish with a purple jig in its mouth."
      },
    ]
  },
  {
    date: "Nov. 2024",
    photos: [
      {
        src: "assets/fish/nov10_24.webp", width: 1236, height: 989,
        caption: "dime bright chromer.",
        alt: "A bright silver fish cradled in the shallows."
      },
      {
        src: "assets/fish/2nov10_24.webp", width: 1280, height: 1024,
        caption: "brotisserie tailed em and I dropped it before getting a pic ;(",
        alt: "An angler in waders looking down at a pink-sided fish."
      },
      {
        src: "assets/fish/3nov10_24.webp", width: 1280, height: 1024,
        caption: "dark matter iridescent camo.",
        alt: "Blue and violet reflections on a fish in the river."
      },
      {
        src: "assets/fish/4nov10_24.webp", width: 1280, height: 1024,
        caption: "first ever firetruck.",
        alt: "A dark red salmon held above the current."
      },
      {
        src: "assets/fish/5nov10_24.webp", width: 1021, height: 817,
        caption: "couldn't believe what I had on the end of my line.",
        alt: "A fish leaping clear of the water beyond the rod tip."
      },
    ]
  },
  {
    date: "Oct. 2024",
    photos: [
      {
        src: "assets/fish/quasilvers.webp", width: 923, height: 738,
        caption: "coho rodeo 2: doubled up on silvers.",
        alt: "Two anglers holding up their coho side by side."
      },
    ]
  },
  {
    date: "Oct. 2024",
    photos: [
      {
        src: "assets/fish/chrome.webp", width: 1000, height: 800,
        caption: "let this dimer grow, pulled out of someone's backyard.",
        alt: "An angler in an orange jacket holding a silver fish in a stream."
      },
      {
        src: "assets/fish/dimer2.webp", width: 1280, height: 1024,
        caption: "mesmerizing chrome.",
        alt: "Looking over the angler’s shoulder at silver scales in the sunlight."
      },
    ]
  },
  {
    date: "Sept. 2024",
    photos: [
      {
        src: "assets/fish/sept9_24.webp", width: 1035, height: 828,
        caption: "gramma's creek held beauties.",
        alt: "A spotted trout held over a blue-rimmed net."
      },
      {
        src: "assets/fish/2sept9_24.webp", width: 1280, height: 1024,
        caption: "lost in the spots.",
        alt: "Close-up of the spots along a trout’s side in shallow water."
      },
    ]
  },
  {
    date: "Jun. 2024",
    photos: [
      {
        src: "assets/fish/shad.webp", width: 1000, height: 800,
        caption: "the pnw's mini tarpon.",
        alt: "A shad held just above the water."
      },
    ]
  },
  {
    date: "Apr. 2024",
    photos: [
      {
        src: "assets/fish/apr26_24.webp", width: 1280, height: 1024,
        caption: "got soaked for some summer steel.",
        alt: "An angler in yellow rain gear holding a steelhead."
      },
    ]
  },
  {
    date: "Feb. 2024",
    photos: [
      {
        src: "assets/fish/steel.webp", width: 788, height: 630,
        caption: "steel prophecy, an eternal memory.",
        alt: "A steelhead held across a smiling angler’s chest."
      },
    ]
  },
  {
    date: "Oct. 2023",
    photos: [
      {
        src: "assets/fish/coho.webp", width: 1000, height: 800,
        caption: "reignited: coho rodeo, one of many.",
        alt: "A coho held beside the boat by an angler in orange."
      },
    ]
  },
  {
    date: "Aug. 2023",
    photos: [
      {
        src: "assets/fish/2aug24_23.webp", width: 1280, height: 1024,
        caption: "three dudes ready to cook up some king.",
        alt: "Three friends on a boat with a king salmon."
      },
      {
        src: "assets/fish/3aug24_23.webp", width: 1280, height: 1024,
        caption: "can you tell who go skunked.",
        alt: "Two anglers on the boat, one holding a salmon and one holding a rod."
      },
      {
        src: "assets/fish/1aug24_23.webp", width: 1280, height: 1024,
        caption: "showed em off to gramma.",
        alt: "Two anglers showing their catch outside a cabin with a dog."
      },
    ]
  },
  {
    date: "NULL",
    photos: [
      {
        src: "assets/fish/origin.webp", width: 715, height: 572,
        caption: "the conception: rare one-of-one golden koi.",
        alt: "Two children holding a golden koi beside a pond."
      },
    ]
  },
];
