// Edit this file to add, move or remove titles. Nothing else needs to change.
//
// t     title
// d     release date, YYYY-MM-DD (the countdown runs to 00:00 on that day, in the visitor's time zone).
//       Use null when no date is announced yet and add a "when" text instead, for example when: "2027".
// k     "movie" or "tv"
// g     genres, any of: Action, Adventure, Animation, Comedy, Crime, Drama, Family, Fantasy, Horror, Romance, Sci-Fi, Thriller
// by    one short line: studio or platform, who is in it, and any date change
// clash optional: title of another big release opening the same day
//
// Dates come from studio announcements and trade press and can move. Last checked: 4 Dec 2026.

window.UPDATED = "4 December 2026";

window.RELEASES = [
  // Recently out (movies stay in "In cinemas now" for 7 weeks, shows in "Now streaming" for 30 days)
  { t: "Clayface", d: "2026-10-23", k: "movie", g: ["Action", "Sci-Fi", "Horror"], by: "Warner Bros. and DC Studios. R-rated body horror." },
  { t: "Wildwood", d: "2026-10-23", k: "movie", g: ["Fantasy", "Animation", "Adventure"], by: "Laika. Stop-motion fantasy directed by Travis Knight." },
  { t: "Godzilla Minus Zero", d: "2026-11-06", k: "movie", g: ["Action", "Sci-Fi", "Adventure"], by: "Sequel to Godzilla Minus One, set in 1949 Japan." },
  { t: "The Cat in the Hat", d: "2026-11-06", k: "movie", g: ["Animation", "Family", "Comedy"], by: "Animated Dr. Seuss adaptation with Bill Hader as the Cat." },
  { t: "Ramayana: Rise of a Legend", d: "2026-11-06", k: "movie", g: ["Fantasy", "Adventure", "Action"], by: "Epic about a prince and princess's marriage and exile." },
  { t: "Ghost Soldier", d: "2026-11-11", k: "movie", g: ["Action", "Thriller"], by: "Sony. Jim Caviezel as an ex-Special Forces weapons designer. Moved from Nov 6 to Veterans Day." },
  { t: "The Rings of Power, Season 3", d: "2026-11-11", k: "tv", g: ["Fantasy", "Adventure"], by: "Prime Video. Four episodes on day one, then two a week to Nov 25." },
  { t: "Ebenezer", d: "2026-11-13", k: "movie", g: ["Drama"], by: "Johnny Depp in a Christmas Eve retelling of A Christmas Carol." },
  { t: "How to Rob a Bank", d: "2026-11-13", k: "movie", g: ["Crime", "Comedy", "Thriller"], by: "Directed by David Leitch. Robbers livestream their heists." },
  { t: "Paper Tiger", d: "2026-11-13", k: "movie", g: ["Crime", "Drama", "Thriller"], by: "Two brothers' insurance scheme goes wrong in 1986 New York." },
  { t: "Victorian Psycho", d: "2026-11-13", k: "movie", g: ["Horror", "Thriller"], by: "A strange governess arrives at a gothic manor in 1858." },
  { t: "The Hunger Games: Sunrise on the Reaping", d: "2026-11-20", k: "movie", g: ["Action", "Adventure", "Sci-Fi"], by: "Lionsgate. Prequel set at the 50th Games, with young Haymitch." },
  { t: "Minotaur", d: "2026-11-20", k: "movie", g: ["Thriller", "Drama"], by: "Director Andrey Zvyagintsev. Betrayal inside a maze-like setting." },
  { t: "Steps", d: "2026-11-20", k: "movie", g: ["Fantasy", "Comedy"], by: "Cinderella's stepsister takes the Fairy Godmother's wand." },
  { t: "Focker In-Law", d: "2026-11-25", k: "movie", g: ["Comedy", "Family"], by: "Universal. Fourth Meet the Parents film." },
  { t: "Hexed", d: "2026-11-25", k: "movie", g: ["Animation", "Fantasy", "Family", "Comedy"], by: "Walt Disney Animation Studios. A witch-in-training swaps personalities with rivals." },
  { t: "Hershey", d: "2026-11-25", k: "movie", g: ["Drama"], by: "Angel Studios. Milton Hershey builds his chocolate empire." },
  { t: "The Further Mis-Adventures of Cliff Booth", d: "2026-11-25", k: "movie", g: ["Crime", "Comedy"], by: "Netflix. Once Upon a Time in Hollywood spin-off, set in 1977." },
  { t: "Blade Runner 2099", d: "2026-11-25", k: "tv", g: ["Sci-Fi", "Action", "Thriller"], by: "Prime Video. Eight-episode limited series, all released at once." },
  { t: "Violent Night 2", d: "2026-12-04", k: "movie", g: ["Action", "Comedy"], by: "Universal. David Harbour returns as a very violent Santa." },
  { t: "Ray Gunn", d: "2026-12-04", k: "movie", g: ["Animation", "Sci-Fi", "Crime"], by: "A 1939 private eye investigates aliens and murder." },
  { t: "Behemoth!", d: "2026-12-04", k: "movie", g: ["Drama"], by: "A cellist returns to Los Angeles after 20 years on the road." },
  { t: "The Gallerist", d: "2026-12-04", k: "movie", g: ["Comedy", "Drama"], by: "A gallery owner chases status at Art Basel Miami." },

  // December 2026
  { t: "Bad Day", d: "2026-12-11", k: "movie", g: ["Action", "Comedy"], by: "A single mom tries to keep a promise on the worst day of her life." },
  { t: "The Debut", d: "2026-12-11", k: "movie", g: ["Comedy", "Drama"], by: "A housewife's small theater role turns her into an intense method actor." },
  { t: "In Waves", d: "2026-12-11", k: "movie", g: ["Romance", "Drama"], by: "True-story romance in Southern California surf culture." },
  { t: "Ink", d: "2026-12-11", k: "movie", g: ["Drama"], by: "The founders of a sensational new kind of news chase fame." },
  { t: "Avengers: Doomsday", d: "2026-12-18", k: "movie", g: ["Action", "Sci-Fi", "Adventure"], by: "Marvel Studios. Directed by Anthony and Joe Russo.", clash: "Dune: Part Three" },
  { t: "Dune: Part Three", d: "2026-12-18", k: "movie", g: ["Sci-Fi", "Adventure", "Action"], by: "Warner Bros. and Legendary. Denis Villeneuve closes his trilogy.", clash: "Avengers: Doomsday" },
  { t: "The Angry Birds Movie 3", d: "2026-12-23", k: "movie", g: ["Animation", "Family", "Comedy"], by: "Paramount. Red faces fatherhood. MrBeast joins the voice cast." },
  { t: "Artificial", d: "2026-12-25", k: "movie", g: ["Drama"], by: "Luca Guadagnino's account of OpenAI and the AI arms race." },
  { t: "Jumanji: Open World", d: "2026-12-25", k: "movie", g: ["Adventure", "Comedy", "Fantasy", "Action"], by: "Sony. Moved from Dec 11 to Christmas Day." },
  { t: "Werwulf", d: "2026-12-25", k: "movie", g: ["Horror", "Drama"], by: "Robert Eggers' tale of devotion, damnation and the devil." },
  { t: "Mr. Irrelevant", d: "2026-12-25", k: "movie", g: ["Drama", "Comedy"], by: "True story of the last pick in the 1983 NFL draft." },
  { t: "Only Murders in the Building, Season 6", d: "2026-12-08", k: "tv", g: ["Comedy", "Crime"], by: "Hulu." },
  { t: "The Murder of JonBenét Ramsey", d: "2026-12-10", k: "tv", g: ["Crime", "Drama"], by: "Netflix. Limited series with Melissa McCarthy and Clive Owen." },
  { t: "Unaccustomed Earth", d: "2026-12-17", k: "tv", g: ["Drama"], by: "Netflix." },
  { t: "Ted: The Animated Series", d: "2026-12-17", k: "tv", g: ["Animation", "Comedy"], by: "Peacock." },
  { t: "Frisco King", d: "2026-12-18", k: "tv", g: ["Crime", "Drama"], by: "Paramount+." },
  { t: "Emily in Paris, Season 6", d: "2026-12-24", k: "tv", g: ["Romance", "Comedy"], by: "Netflix. Final season." },
  { t: "Harry Potter and the Philosopher's Stone", d: "2026-12-25", k: "tv", g: ["Fantasy", "Adventure", "Family"], by: "HBO. First episode of the new Harry Potter series." },

  // January to March 2027
  { t: "The Twin", d: "2027-01-01", k: "tv", g: ["Thriller", "Drama"], by: "Netflix. Scottish miniseries. A husband's twin appears." },
  { t: "The Rockford Files", d: "2027-01-02", k: "tv", g: ["Crime", "Drama"], by: "NBC. David Boreanaz as a paroled private eye. Special premiere Jan 2." },
  { t: "The Wanted Man", d: "2027-01-06", k: "tv", g: ["Crime", "Drama"], by: "Apple TV. Hugh Laurie as a betrayed mob boss." },
  { t: "The Pitt, Season 3", d: "2027-01-07", k: "tv", g: ["Drama"], by: "HBO Max. Noah Wyle returns to the Pittsburgh ER. Date is the week of January 7." },
  { t: "The Spot", d: "2027-01-13", k: "tv", g: ["Drama", "Thriller"], by: "Hulu. Claire Danes and Ewan McGregor face a hit-and-run." },
  { t: "3 Body Problem, Season 2", d: "2027-01-14", k: "tv", g: ["Sci-Fi", "Drama"], by: "Netflix." },
  { t: "Mayor of Kingstown, Season 5", d: "2027-01-15", k: "tv", g: ["Crime", "Drama"], by: "Paramount+." },
  { t: "Children of Blood and Bone", d: "2027-01-15", k: "movie", g: ["Fantasy", "Action", "Adventure"], by: "Directed by Gina Prince-Bythewood, from Tomi Adeyemi's novel." },
  { t: "The Beekeeper 2", d: "2027-01-15", k: "movie", g: ["Action", "Thriller"], by: "Jason Statham returns. Directed by Timo Tjahjanto." },
  { t: "Fing!", d: "2027-01-15", k: "movie", g: ["Sci-Fi", "Adventure", "Family"], by: "Family sci-fi adventure with Taika Waititi and Mia Wasikowska." },
  { t: "Blue Eye Samurai, Season 2", d: "2027-01-19", k: "tv", g: ["Animation", "Action", "Drama"], by: "Netflix. Mizu travels to London." },
  { t: "Ahsoka, Season 2", d: "2027-01-20", k: "tv", g: ["Sci-Fi", "Action", "Adventure"], by: "Disney+. Ahsoka and Sabine Wren return to battle." },
  { t: "Bloodaxe", d: "2027-01-20", k: "tv", g: ["Action", "Drama"], by: "Prime Video. Viking drama from the creator of Vikings." },
  { t: "Neuromancer", d: "2027-01-22", k: "tv", g: ["Sci-Fi", "Thriller"], by: "Apple TV. Callum Turner in William Gibson's cyberpunk novel." },
  { t: "Karoshi", d: "2027-01-29", k: "movie", g: ["Action", "Thriller"], by: "Lionsgate. With Isabel May, Giancarlo Esposito and Cynthia Erivo." },
  { t: "The Comeback King", d: "2027-02-05", k: "movie", g: ["Comedy"], by: "Universal. Country western comedy from Judd Apatow." },
  { t: "Ice Age: Boiling Point", d: "2027-02-05", k: "movie", g: ["Animation", "Family", "Comedy", "Adventure"], by: "20th Century Studios." },
  { t: "Remain", d: "2027-02-05", k: "movie", g: ["Romance", "Thriller", "Drama"], by: "Warner Bros. Jake Gyllenhaal and Phoebe Dynevor, from Nicholas Sparks and M. Night Shyamalan." },
  { t: "Barbershop", d: "2027-02-10", k: "tv", g: ["Comedy"], by: "Prime Video. A man returns to Chicago's South Side to run a barbershop." },
  { t: "Prodigies", d: "2027-02-10", k: "tv", g: ["Romance", "Comedy"], by: "Apple TV. Two former child geniuses, one long relationship." },
  { t: "Narnia: The Magician's Nephew", d: "2027-02-12", k: "movie", g: ["Fantasy", "Adventure", "Family"], by: "Greta Gerwig. Moved from Thanksgiving 2026. IMAX previews Feb 10, Netflix on Apr 2." },
  { t: "The Land", d: "2027-02-15", k: "tv", g: ["Drama"], by: "Hulu. Families in professional football, with Mandy Moore and Chris Meloni." },
  { t: "The Age of Innocence", d: "2027-02-18", k: "tv", g: ["Drama", "Romance"], by: "Netflix. Limited series from Edith Wharton's novel." },
  { t: "Presumed Innocent, Season 2", d: "2027-02-19", k: "tv", g: ["Crime", "Thriller", "Drama"], by: "Apple TV. New case, new cast, with Rachel Brosnahan." },
  { t: "Gatto", d: "2027-03-05", k: "movie", g: ["Animation", "Family", "Adventure"], by: "Pixar." },
  { t: "The Exorcist: Martyrs", d: "2027-03-12", k: "movie", g: ["Horror"], by: "Universal. New Exorcist film." },
  { t: "Sonic the Hedgehog 4", d: "2027-03-19", k: "movie", g: ["Action", "Adventure", "Family", "Comedy"], by: "Paramount. Fourth Sonic film." },
  { t: "Godzilla x Kong: Supernova", d: "2027-03-26", k: "movie", g: ["Sci-Fi", "Action", "Adventure"], by: "Directed by Grant Sputore." },
  { t: "Day Drinker", d: "2027-03-26", k: "movie", g: ["Action", "Comedy"], by: "Action thriller with Johnny Depp and Penélope Cruz." },

  // April to June 2027
  { t: "Spaceballs: The New One", d: "2027-04-23", k: "movie", g: ["Sci-Fi", "Comedy"], by: "Sci-fi spoof sequel directed by Josh Greenbaum, with Mel Brooks." },
  { t: "Off Campus, Season 2", d: "2027-04-28", k: "tv", g: ["Romance", "Drama"], by: "Prime Video." },
  { t: "The Legend of Zelda", d: "2027-04-30", k: "movie", g: ["Fantasy", "Adventure", "Action"], by: "Sony and Nintendo. Moved up a week from May 7." },
  { t: "Beach Read", d: "2027-05-07", k: "movie", g: ["Romance", "Comedy"], by: "20th Century Studios. From Emily Henry's novel." },
  { t: "F.A.S.T.", d: "2027-05-14", k: "movie", g: ["Action", "Crime", "Thriller"], by: "Warner Bros. Crime thriller written by Taylor Sheridan." },
  { t: "Star Wars: Starfighter", d: "2027-05-28", k: "movie", g: ["Sci-Fi", "Adventure", "Action"], by: "Lucasfilm. Ryan Gosling and Amy Adams, directed by Shawn Levy." },
  { t: "John Rambo", d: "2027-06-04", k: "movie", g: ["Action"], by: "Noah Centineo and David Harbour." },
  { t: "How to Train Your Dragon 2", d: "2027-06-11", k: "movie", g: ["Fantasy", "Adventure", "Action", "Family"], by: "Universal and DreamWorks. Live-action sequel." },
  { t: "Spider-Man: Beyond the Spider-Verse", d: "2027-06-18", k: "movie", g: ["Animation", "Action", "Adventure", "Sci-Fi"], by: "Sony Pictures Animation." },
  { t: "Shrek 5", d: "2027-06-30", k: "movie", g: ["Animation", "Fantasy", "Comedy", "Family"], by: "Universal and DreamWorks Animation." },
  { t: "The Summer I Turned Pretty: The Movie", d: "2027-06-30", k: "movie", g: ["Romance", "Drama"], by: "Amazon MGM." },

  // July to December 2027
  { t: "Man of Tomorrow", d: "2027-07-09", k: "movie", g: ["Action", "Sci-Fi", "Adventure"], by: "DC Studios. James Gunn's Superman sequel." },
  { t: "Silo, Season 4", d: "2027-07-09", k: "tv", g: ["Sci-Fi", "Thriller"], by: "Apple TV. Final season." },
  { t: "Crawl 2", d: "2027-07-16", k: "movie", g: ["Horror", "Thriller"], by: "Paramount." },
  { t: "A Minecraft Movie: Squared", d: "2027-07-23", k: "movie", g: ["Adventure", "Fantasy", "Comedy", "Family"], by: "Warner Bros. Jack Black and Jason Momoa return." },
  { t: "A Quiet Place Part III", d: "2027-07-30", k: "movie", g: ["Sci-Fi", "Horror", "Thriller"], by: "Paramount. Written and directed by John Krasinski." },
  { t: "The Bluey Movie", d: "2027-08-06", k: "movie", g: ["Animation", "Family", "Comedy"], by: "Disney." },
  { t: "Jason Statham Stole My Bike", d: "2027-08-06", k: "movie", g: ["Action", "Comedy"], by: "Action comedy directed by David Leitch." },
  { t: "Shiver", d: "2027-08-13", k: "movie", g: ["Sci-Fi", "Action", "Thriller"], by: "Keanu Reeves, directed by Tim Miller." },
  { t: "Teenage Mutant Ninja Turtles: Mutant Mayhem 2", d: "2027-08-13", k: "movie", g: ["Animation", "Action", "Comedy", "Adventure"], by: "Animated sequel." },
  { t: "The New Simpsons Movie", d: "2027-09-03", k: "movie", g: ["Animation", "Comedy", "Family"], by: "20th Century Studios." },
  { t: "The Conjuring: First Communion", d: "2027-09-10", k: "movie", g: ["Horror", "Thriller"], by: "Warner Bros." },
  { t: "The Great Beyond", d: "2027-10-01", k: "movie", g: ["Sci-Fi", "Adventure"], by: "Warner Bros. Takes the October 1 slot that The Batman Part II left." },
  { t: "The Haunting of Hotel Transylvania", d: "2027-10-08", k: "movie", g: ["Animation", "Horror", "Comedy", "Family"], by: "Sony Pictures Animation." },
  { t: "The Mummy: The Book of the Dead", d: "2027-10-15", k: "movie", g: ["Horror", "Adventure", "Action", "Fantasy"], by: "Universal." },
  { t: "Afterlife with Archie", d: "2027-10-31", k: "tv", g: ["Horror", "Drama"], by: "Disney+." },
  { t: "Charlie vs. the Chocolate Factory", d: "2027-11-05", k: "movie", g: ["Fantasy", "Family", "Adventure"], by: "Netflix." },
  { t: "The Families Stone", d: "2027-11-19", k: "movie", g: ["Comedy", "Romance", "Family"], by: "Searchlight Pictures. Update of The Family Stone." },
  { t: "Untitled Daniels Event Film", d: "2027-11-19", k: "movie", g: ["Sci-Fi", "Action", "Comedy"], by: "Daniel Kwan and Daniel Scheinert, with Matt Damon." },
  { t: "Frozen III", d: "2027-11-24", k: "movie", g: ["Animation", "Fantasy", "Family", "Adventure"], by: "Walt Disney Animation Studios." },
  { t: "24 Jump Street", d: "2027-12-10", k: "movie", g: ["Action", "Comedy", "Crime"], by: "Sony." },
  { t: "Avengers: Secret Wars", d: "2027-12-17", k: "movie", g: ["Action", "Sci-Fi", "Adventure"], by: "Marvel Studios.", clash: "The Hunt for Gollum" },
  { t: "The Lord of the Rings: The Hunt for Gollum", d: "2027-12-17", k: "movie", g: ["Fantasy", "Adventure"], by: "Warner Bros. Andy Serkis returns as Gollum.", clash: "Avengers: Secret Wars" },

  // Announced for 2027 without a date
  { t: "The Last of Us, Season 3", d: null, when: "2027", k: "tv", g: ["Drama", "Sci-Fi", "Horror"], by: "HBO. Ellie after the season 2 cliffhanger." },
  { t: "The White Lotus, Season 4", d: null, when: "2027", k: "tv", g: ["Comedy", "Drama"], by: "HBO. Set in the south of France during the Cannes Film Festival." },
  { t: "A Knight of the Seven Kingdoms, Season 2", d: null, when: "First half of 2027", k: "tv", g: ["Fantasy", "Drama", "Adventure"], by: "HBO. Adapts The Sworn Sword, six episodes." },
  { t: "Heated Rivalry, Season 2", d: null, when: "Spring 2027", k: "tv", g: ["Romance", "Drama"], by: "HBO Max. Hockey romance with new couples." },
  { t: "Star Trek: Strange New Worlds, Season 5", d: null, when: "2027", k: "tv", g: ["Sci-Fi", "Adventure"], by: "Paramount+. Final season, six episodes." },
  { t: "Daredevil: Born Again, Season 3", d: null, when: "2027", k: "tv", g: ["Action", "Crime", "Drama"], by: "Disney+. Final season." },
  { t: "Vought Rising", d: null, when: "2027", k: "tv", g: ["Action", "Sci-Fi", "Comedy"], by: "Prime Video. The Boys prequel set in the 1950s." },
  { t: "Bridgerton, Season 5", d: null, when: "2027", k: "tv", g: ["Romance", "Drama"], by: "Netflix." },
  { t: "The Witcher, Season 5", d: null, when: "Not announced", k: "tv", g: ["Fantasy", "Action", "Adventure"], by: "Netflix." },
  { t: "Fallout, Season 3", d: null, when: "Not announced", k: "tv", g: ["Sci-Fi", "Action", "Drama"], by: "Prime Video." },
  { t: "The One Piece", d: null, when: "February 2027", k: "tv", g: ["Animation", "Adventure", "Action"], by: "Netflix. Seven episodes of Eiichiro Oda's manga." },
  { t: "Scooby-Doo: Origins", d: null, when: "2027", k: "tv", g: ["Family", "Adventure", "Comedy"], by: "Netflix. Live-action teen mystery with Mckenna Grace." }
];
