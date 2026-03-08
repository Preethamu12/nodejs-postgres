import { prisma, connectDB, disconnectDB } from "../src/config/db.js"; // Adjust path to your db file
let user_id = "d06de2a6-1fc5-4f53-ba0e-26c5756023ab";

const moviesToSeed = [
  {
    title: "Inception",
    overview:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    releaseYear: 2010,
    genres: ["Action", "Science Fiction", "Adventure"],
    runtime: 148,
    posterUrl: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
    createdBy: user_id,
  },
  {
    title: "The Matrix",
    overview:
      "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
    releaseYear: 1999,
    genres: ["Action", "Science Fiction"],
    runtime: 136,
    posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GvwJwB02E.jpg",
    createdBy: user_id,
  },
  {
    title: "Interstellar",
    overview:
      "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    releaseYear: 2014,
    genres: ["Adventure", "Drama", "Science Fiction"],
    runtime: 169,
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    createdBy: user_id,
  },
  {
    title: "The Dark Knight",
    overview:
      "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets.",
    releaseYear: 2008,
    genres: ["Drama", "Action", "Crime", "Thriller"],
    runtime: 152,
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    createdBy: user_id,
  },
  {
    title: "Pulp Fiction",
    overview:
      "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this sprawling, comedic crime caper. Their adventures unfurl in three stories that ingeniously trip back and forth in time.",
    releaseYear: 1994,
    genres: ["Thriller", "Crime"],
    runtime: 154,
    posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPbOYKQNrx.jpg",
    createdBy: user_id,
  },
  {
    title: "Fight Club",
    overview:
      "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground 'fight clubs' forming in every town.",
    releaseYear: 1999,
    genres: ["Drama"],
    runtime: 139,
    posterUrl: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    createdBy: user_id,
  },
  {
    title: "Forrest Gump",
    overview:
      "A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. Yet despite all he has achieved, his one true love eludes him.",
    releaseYear: 1994,
    genres: ["Comedy", "Drama", "Romance"],
    runtime: 142,
    posterUrl: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    createdBy: user_id,
  },
  {
    title: "The Shawshank Redemption",
    overview:
      "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden.",
    releaseYear: 1994,
    genres: ["Drama", "Crime"],
    runtime: 142,
    posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    createdBy: user_id,
  },
  {
    title: "The Godfather",
    overview:
      "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in.",
    releaseYear: 1972,
    genres: ["Drama", "Crime"],
    runtime: 175,
    posterUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    createdBy: user_id,
  },
  {
    title: "Avatar",
    overview:
      "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following orders and protecting an alien civilization.",
    releaseYear: 2009,
    genres: ["Action", "Adventure", "Fantasy", "Science Fiction"],
    runtime: 162,
    posterUrl: "https://image.tmdb.org/t/p/w500/jRXYjXNqcgvZq1K1l2c462wLOnP.jpg",
    createdBy: user_id,
  },
  {
    title: "The Lord of the Rings: The Fellowship of the Ring",
    overview:
      "Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator.",
    releaseYear: 2001,
    genres: ["Adventure", "Fantasy", "Action"],
    runtime: 178,
    posterUrl: "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    createdBy: user_id,
  },
  {
    title: "Spider-Man: Into the Spider-Verse",
    overview:
      "Miles Morales is juggling his life between being a high school student and being a spider-man. When Wilson 'Kingpin' Fisk uses a super collider, others from across the Spider-Verse are transported to this dimension.",
    releaseYear: 2018,
    genres: ["Action", "Adventure", "Animation", "Science Fiction"],
    runtime: 117,
    posterUrl: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    createdBy: user_id,
  },
  {
    title: "Spirited Away",
    overview:
      "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
    releaseYear: 2001,
    genres: ["Animation", "Family", "Fantasy"],
    runtime: 125,
    posterUrl: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkBg8lWOb.jpg",
    createdBy: user_id,
  },
  {
    title: "Parasite",
    overview:
      "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    releaseYear: 2019,
    genres: ["Comedy", "Thriller", "Drama"],
    runtime: 132,
    posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    createdBy: user_id,
  },
  {
    title: "Gladiator",
    overview:
      "In the year 180, the death of emperor Marcus Aurelius throws the Roman Empire into chaos. Maximus is one of the Roman army's most capable and trusted generals and a key advisor to the emperor.",
    releaseYear: 2000,
    genres: ["Action", "Drama", "Adventure"],
    runtime: 155,
    posterUrl: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    createdBy: user_id,
  },
  {
    title: "Back to the Future",
    overview:
      "Eighteen-year-old Marty McFly is accidentally sent back in time from 1985 to 1955 in a time machine built by his eccentric scientist friend Doc Brown.",
    releaseYear: 1985,
    genres: ["Adventure", "Comedy", "Science Fiction"],
    runtime: 116,
    posterUrl: "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOS9i31VHD.jpg",
    createdBy: user_id,
  },
  {
    title: "Jurassic Park",
    overview:
      "A wealthy entrepreneur secretly creates a theme park featuring living dinosaurs drawn from prehistoric DNA. Before opening day, he invites a team of experts and his two eager grandchildren to experience the park.",
    releaseYear: 1993,
    genres: ["Adventure", "Science Fiction"],
    runtime: 127,
    posterUrl: "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VRcfxSqa4zQ.jpg",
    createdBy: user_id,
  },
  {
    title: "The Silence of the Lambs",
    overview:
      "Clarice Starling is a top student at the FBI's training academy. Jack Crawford wants Clarice to interview Dr. Hannibal Lecter, a brilliant psychiatrist who is also a violent psychopath.",
    releaseYear: 1991,
    genres: ["Crime", "Drama", "Thriller"],
    runtime: 118,
    posterUrl: "https://image.tmdb.org/t/p/w500/uS9m8OBQ1pNQf448BGmAIFbrvwS.jpg",
    createdBy: user_id,
  },
  {
    title: "Goodfellas",
    overview:
      "The true story of Henry Hill, a half-Irish, half-Sicilian Brooklyn kid who is adopted by neighbourhood gangsters at an early age and climbs the ranks of a Mafia family.",
    releaseYear: 1990,
    genres: ["Drama", "Crime"],
    runtime: 145,
    posterUrl: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    createdBy: user_id,
  },
  {
    title: "Star Wars: Episode IV - A New Hope",
    overview:
      "Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO.",
    releaseYear: 1977,
    genres: ["Adventure", "Action", "Science Fiction"],
    runtime: 121,
    posterUrl: "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",
    createdBy: user_id,
  },
  {
    title: "Avengers: Endgame",
    overview:
      "After the devastating events of Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos. With the help of remaining allies, the Avengers must assemble once more.",
    releaseYear: 2019,
    genres: ["Adventure", "Science Fiction", "Action"],
    runtime: 181,
    posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    createdBy: user_id,
  },
  {
    title: "The Lion King",
    overview:
      "A young lion prince is cast out of his pride by his cruel uncle, who claims he killed his father. While the uncle rules with an iron paw, the prince grows up beyond the Savannah, living by a philosophy: No worries for the rest of your days.",
    releaseYear: 1994,
    genres: ["Family", "Animation", "Drama"],
    runtime: 89,
    posterUrl: "https://image.tmdb.org/t/p/w500/sKCr78AS8o61f5wA9A3K0kE1pXJ.jpg",
    createdBy: user_id,
  },
  {
    title: "Whiplash",
    overview:
      "Under the direction of a ruthless instructor, a talented young drummer begins to pursue perfection at any cost, even his humanity.",
    releaseYear: 2014,
    genres: ["Drama", "Music"],
    runtime: 106,
    posterUrl: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    createdBy: user_id,
  },
  {
    title: "Mad Max: Fury Road",
    overview:
      "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life.",
    releaseYear: 2015,
    genres: ["Action", "Adventure", "Science Fiction"],
    runtime: 120,
    posterUrl: "https://image.tmdb.org/t/p/w500/hA2ple9q4cbBUGmVG3vrIIG1dZf.jpg",
    createdBy: user_id,
  },
  {
    title: "The Truman Show",
    overview:
      "Truman Burbank is the star of The Truman Show, a 24-hour-a-day reality TV show that broadcasts every aspect of his life without his knowledge.",
    releaseYear: 1998,
    genres: ["Comedy", "Drama"],
    runtime: 103,
    posterUrl: "https://image.tmdb.org/t/p/w500/vuwaVQJzcsH2kE150wX8b3uP8r4.jpg",
    createdBy: user_id,
  },
];

const seedMovies = async () => {
  try {
    // 1. Establish the database connection using your verified setup
    await connectDB();

    console.log(`[Seed] Starting to seed ${moviesToSeed.length} movies...`);

    // 2. Insert multiple records at once
    const result = await prisma.movie.createMany({
      data: moviesToSeed,
      skipDuplicates: true, // Prevents errors if you run the seed script multiple times
    });

    console.log(`[Seed] Successfully seeded ${result.count} movies.`);
  } catch (error) {
    console.error("[Seed Error] Failed to seed movies:", error);
    process.exit(1);
  } finally {
    // 3. Gracefully disconnect
    await disconnectDB();
  }
};

// Execute the seed function
seedMovies();
