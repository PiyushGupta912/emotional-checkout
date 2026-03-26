import { hashToUnitInterval } from "@/lib/utils";
import type { MoodKey, SupportedLanguage } from "@/lib/types";

export type CuratedTrackSeed = {
  key: string;
  name: string;
  artists: string[];
  album: string;
  year: string;
};

type LanguageLibrary = Record<MoodKey, CuratedTrackSeed[]>;

const LIBRARY: Record<SupportedLanguage, LanguageLibrary> = {
  english: {
    happy: [
      { key: "levitating", name: "Levitating", artists: ["Dua Lipa"], album: "Future Nostalgia", year: "2020" },
      { key: "uptown-funk", name: "Uptown Funk", artists: ["Mark Ronson", "Bruno Mars"], album: "Uptown Special", year: "2014" },
      { key: "crazy-in-love", name: "Crazy in Love", artists: ["Beyonce", "JAY-Z"], album: "Dangerously in Love", year: "2003" },
      { key: "good-as-hell", name: "Good as Hell", artists: ["Lizzo"], album: "Cuz I Love You", year: "2019" },
      { key: "24k-magic", name: "24K Magic", artists: ["Bruno Mars"], album: "24K Magic", year: "2016" },
      { key: "cant-stop-the-feeling", name: "Can't Stop the Feeling!", artists: ["Justin Timberlake"], album: "Trolls", year: "2016" },
      { key: "family-affair", name: "Family Affair", artists: ["Mary J. Blige"], album: "No More Drama", year: "2001" },
      { key: "no-diggity", name: "No Diggity", artists: ["Blackstreet", "Dr. Dre"], album: "Another Level", year: "1996" },
      { key: "treasure", name: "Treasure", artists: ["Bruno Mars"], album: "Unorthodox Jukebox", year: "2012" },
      { key: "love-on-top", name: "Love on Top", artists: ["Beyonce"], album: "4", year: "2011" },
    ],
    sad: [
      { key: "snooze", name: "Snooze", artists: ["SZA"], album: "SOS", year: "2022" },
      { key: "die-for-you", name: "Die For You", artists: ["The Weeknd"], album: "Starboy", year: "2016" },
      { key: "love-on-the-brain", name: "Love on the Brain", artists: ["Rihanna"], album: "ANTI", year: "2016" },
      { key: "someone-like-you", name: "Someone Like You", artists: ["Adele"], album: "21", year: "2011" },
      { key: "heartless", name: "Heartless", artists: ["Kanye West"], album: "808s & Heartbreak", year: "2008" },
      { key: "crew-love", name: "Crew Love", artists: ["Drake", "The Weeknd"], album: "Take Care", year: "2011" },
      { key: "stay", name: "Stay", artists: ["Rihanna", "Mikky Ekko"], album: "Unapologetic", year: "2012" },
      { key: "all-i-want", name: "All I Want", artists: ["Kodaline"], album: "In a Perfect World", year: "2013" },
      { key: "earned-it", name: "Earned It", artists: ["The Weeknd"], album: "Fifty Shades of Grey", year: "2014" },
      { key: "when-i-was-your-man", name: "When I Was Your Man", artists: ["Bruno Mars"], album: "Unorthodox Jukebox", year: "2012" },
    ],
    excited: [
      { key: "humble", name: "HUMBLE.", artists: ["Kendrick Lamar"], album: "DAMN.", year: "2017" },
      { key: "sicko-mode", name: "SICKO MODE", artists: ["Travis Scott"], album: "ASTROWORLD", year: "2018" },
      { key: "yeah", name: "Yeah!", artists: ["Usher", "Lil Jon", "Ludacris"], album: "Confessions", year: "2004" },
      { key: "starboy", name: "Starboy", artists: ["The Weeknd", "Daft Punk"], album: "Starboy", year: "2016" },
      { key: "power", name: "POWER", artists: ["Kanye West"], album: "My Beautiful Dark Twisted Fantasy", year: "2010" },
      { key: "industry-baby", name: "INDUSTRY BABY", artists: ["Lil Nas X", "Jack Harlow"], album: "MONTERO", year: "2021" },
      { key: "fein", name: "FE!N", artists: ["Travis Scott", "Playboi Carti"], album: "UTOPIA", year: "2023" },
      { key: "stronger", name: "Stronger", artists: ["Kanye West"], album: "Graduation", year: "2007" },
      { key: "turn-down-for-what", name: "Turn Down for What", artists: ["DJ Snake", "Lil Jon"], album: "Turn Down for What", year: "2013" },
      { key: "bodak-yellow", name: "Bodak Yellow", artists: ["Cardi B"], album: "Invasion of Privacy", year: "2018" },
    ],
    exhausted: [
      { key: "adorn", name: "Adorn", artists: ["Miguel"], album: "Kaleidoscope Dream", year: "2012" },
      { key: "sure-thing", name: "Sure Thing", artists: ["Miguel"], album: "All I Want Is You", year: "2010" },
      { key: "hold-on", name: "Hold On, We're Going Home", artists: ["Drake", "Majid Jordan"], album: "Nothing Was the Same", year: "2013" },
      { key: "call-out-my-name", name: "Call Out My Name", artists: ["The Weeknd"], album: "My Dear Melancholy,", year: "2018" },
      { key: "garden", name: "Garden (Say It Like Dat)", artists: ["SZA"], album: "Ctrl", year: "2017" },
      { key: "ordinary-people", name: "Ordinary People", artists: ["John Legend"], album: "Get Lifted", year: "2004" },
      { key: "moon-river", name: "Moon River", artists: ["Frank Ocean"], album: "Moon River", year: "2018" },
      { key: "come-through", name: "Come Through and Chill", artists: ["Miguel", "J. Cole"], album: "War & Leisure", year: "2017" },
      { key: "prblms", name: "PRBLMS", artists: ["6LACK"], album: "FREE 6LACK", year: "2016" },
      { key: "we-belong-together", name: "We Belong Together", artists: ["Mariah Carey"], album: "The Emancipation of Mimi", year: "2005" },
    ],
    chill: [
      { key: "passionfruit", name: "Passionfruit", artists: ["Drake"], album: "More Life", year: "2017" },
      { key: "best-part", name: "Best Part", artists: ["Daniel Caesar", "H.E.R."], album: "Freudian", year: "2017" },
      { key: "pink-white", name: "Pink + White", artists: ["Frank Ocean"], album: "Blonde", year: "2016" },
      { key: "get-you", name: "Get You", artists: ["Daniel Caesar", "Kali Uchis"], album: "Freudian", year: "2017" },
      { key: "location", name: "Location", artists: ["Khalid"], album: "American Teen", year: "2017" },
      { key: "redbone", name: "Redbone", artists: ["Childish Gambino"], album: "Awaken, My Love!", year: "2016" },
      { key: "exchange", name: "Exchange", artists: ["Bryson Tiller"], album: "T R A P S O U L", year: "2015" },
      { key: "japanese-denim", name: "Japanese Denim", artists: ["Daniel Caesar"], album: "Pilgrim's Paradise", year: "2015" },
      { key: "telepatia", name: "telepatia", artists: ["Kali Uchis"], album: "Sin Miedo", year: "2020" },
      { key: "essence", name: "Essence", artists: ["Wizkid", "Tems"], album: "Made in Lagos", year: "2020" },
    ],
  },
  hindi: {
    happy: [
      { key: "kesariya", name: "Kesariya", artists: ["Arijit Singh"], album: "Brahmastra", year: "2022" },
      { key: "london-thumakda", name: "London Thumakda", artists: ["Labh Janjua", "Sonu Kakkar", "Neha Kakkar"], album: "Queen", year: "2014" },
      { key: "gallan-goodiyan", name: "Gallan Goodiyan", artists: ["Yashita Sharma", "Shankar Mahadevan", "Sukhwinder Singh"], album: "Dil Dhadakne Do", year: "2015" },
      { key: "kar-gayi-chull", name: "Kar Gayi Chull", artists: ["Badshah", "Neha Kakkar"], album: "Kapoor & Sons", year: "2016" },
      { key: "what-jhumka", name: "What Jhumka?", artists: ["Arijit Singh", "Jonita Gandhi"], album: "Rocky Aur Rani Kii Prem Kahaani", year: "2023" },
      { key: "tere-vaaste", name: "Tere Vaaste", artists: ["Varun Jain", "Shadab Faridi", "Altamash Faridi"], album: "Zara Hatke Zara Bachke", year: "2023" },
      { key: "param-sundari", name: "Param Sundari", artists: ["Shreya Ghoshal"], album: "Mimi", year: "2021" },
      { key: "kala-chashma", name: "Kala Chashma", artists: ["Amar Arshi", "Badshah", "Neha Kakkar"], album: "Baar Baar Dekho", year: "2016" },
      { key: "nashe-si-chadh-gayi", name: "Nashe Si Chadh Gayi", artists: ["Arijit Singh", "Caralisa Monteiro"], album: "Befikre", year: "2016" },
      { key: "balam-pichkari", name: "Balam Pichkari", artists: ["Vishal Dadlani", "Shalmali Kholgade"], album: "Yeh Jawaani Hai Deewani", year: "2013" },
    ],
    sad: [
      { key: "channa-mereya", name: "Channa Mereya", artists: ["Arijit Singh"], album: "Ae Dil Hai Mushkil", year: "2016" },
      { key: "agar-tum-saath-ho", name: "Agar Tum Saath Ho", artists: ["Alka Yagnik", "Arijit Singh"], album: "Tamasha", year: "2015" },
      { key: "tum-hi-ho", name: "Tum Hi Ho", artists: ["Arijit Singh"], album: "Aashiqui 2", year: "2013" },
      { key: "shayad", name: "Shayad", artists: ["Arijit Singh"], album: "Love Aaj Kal", year: "2020" },
      { key: "o-bedardeya", name: "O Bedardeya", artists: ["Arijit Singh"], album: "Tu Jhoothi Main Makkaar", year: "2023" },
      { key: "kabira", name: "Kabira (Encore)", artists: ["Arijit Singh", "Harshdeep Kaur"], album: "Yeh Jawaani Hai Deewani", year: "2013" },
      { key: "phir-le-aya-dil", name: "Phir Le Aya Dil", artists: ["Arijit Singh"], album: "Barfi!", year: "2012" },
      { key: "tadap-tadap", name: "Tadap Tadap", artists: ["KK", "Dominique Cerejo"], album: "Hum Dil De Chuke Sanam", year: "1999" },
      { key: "jiyein-kyun", name: "Jiyein Kyun", artists: ["Papon"], album: "Dum Maaro Dum", year: "2011" },
      { key: "kun-faya-kun", name: "Kun Faya Kun", artists: ["A.R. Rahman", "Javed Ali", "Mohit Chauhan"], album: "Rockstar", year: "2011" },
    ],
    excited: [
      { key: "badtameez-dil", name: "Badtameez Dil", artists: ["Benny Dayal", "Shefali Alvares"], album: "Yeh Jawaani Hai Deewani", year: "2013" },
      { key: "jai-jai-shivshankar", name: "Jai Jai Shivshankar", artists: ["Vishal Dadlani", "Benny Dayal"], album: "War", year: "2019" },
      { key: "ghungroo", name: "Ghungroo", artists: ["Arijit Singh", "Shilpa Rao"], album: "War", year: "2019" },
      { key: "sher-khul-gaye", name: "Sher Khul Gaye", artists: ["Benny Dayal", "Shilpa Rao"], album: "Fighter", year: "2023" },
      { key: "jhoome-jo-pathaan", name: "Jhoome Jo Pathaan", artists: ["Arijit Singh", "Sukriti Kakar"], album: "Pathaan", year: "2022" },
      { key: "malhari", name: "Malhari", artists: ["Vishal Dadlani"], album: "Bajirao Mastani", year: "2015" },
      { key: "zinda-banda", name: "Zinda Banda", artists: ["Anirudh Ravichander"], album: "Jawan", year: "2023" },
      { key: "khalibali", name: "Khalibali", artists: ["Shivam Pathak"], album: "Padmaavat", year: "2018" },
      { key: "tauba-tauba", name: "Tauba Tauba", artists: ["Karan Aujla"], album: "Bad Newz", year: "2024" },
      { key: "subha-hone-na-de", name: "Subha Hone Na De", artists: ["Mika Singh", "Shefali Alvares"], album: "Desi Boyz", year: "2011" },
    ],
    exhausted: [
      { key: "baarishein", name: "Baarishein", artists: ["Anuv Jain"], album: "Baarishein", year: "2018" },
      { key: "kasoor", name: "Kasoor", artists: ["Prateek Kuhad"], album: "The Way That Lovers Do", year: "2018" },
      { key: "riha", name: "Riha", artists: ["Anuv Jain"], album: "Riha", year: "2020" },
      { key: "o-sanam", name: "O Sanam", artists: ["Lucky Ali"], album: "Sunoh", year: "1996" },
      { key: "sajni", name: "Sajni", artists: ["Arijit Singh"], album: "Laapataa Ladies", year: "2024" },
      { key: "ranjha", name: "Ranjha", artists: ["B Praak", "Jasleen Royal"], album: "Shershaah", year: "2021" },
      { key: "shaam", name: "Shaam", artists: ["Nikhil D'Souza", "Amit Trivedi"], album: "Aisha", year: "2010" },
      { key: "alag-aasmaan", name: "Alag Aasmaan", artists: ["Anuv Jain"], album: "Alag Aasmaan", year: "2020" },
      { key: "hawayein", name: "Hawayein", artists: ["Arijit Singh"], album: "Jab Harry Met Sejal", year: "2017" },
      { key: "tu-jhoom", name: "Tu Jhoom", artists: ["Abida Parveen", "Naseebo Lal"], album: "Coke Studio", year: "2021" },
    ],
    chill: [
      { key: "ilahi", name: "Ilahi", artists: ["Arijit Singh"], album: "Yeh Jawaani Hai Deewani", year: "2013" },
      { key: "safarnama", name: "Safarnama", artists: ["Lucky Ali"], album: "Tamasha", year: "2015" },
      { key: "phir-se-ud-chala", name: "Phir Se Ud Chala", artists: ["Mohit Chauhan"], album: "Rockstar", year: "2011" },
      { key: "kho-gaye-hum-kahan", name: "Kho Gaye Hum Kahan", artists: ["Jasleen Royal", "Prateek Kuhad"], album: "Baar Baar Dekho", year: "2016" },
      { key: "husn", name: "Husn", artists: ["Anuv Jain"], album: "Husn", year: "2023" },
      { key: "chaand-baaliyan", name: "Chaand Baaliyan", artists: ["Aditya A"], album: "Chaand Baaliyan", year: "2020" },
      { key: "gul", name: "Gul", artists: ["Anuv Jain"], album: "Gul", year: "2021" },
      { key: "iktara", name: "Iktara", artists: ["Kavita Seth", "Amit Trivedi"], album: "Wake Up Sid", year: "2009" },
      { key: "afreen-afreen", name: "Afreen Afreen", artists: ["Rahat Fateh Ali Khan", "Momina Mustehsan"], album: "Coke Studio", year: "2016" },
      { key: "pasoori", name: "Pasoori", artists: ["Ali Sethi", "Shae Gill"], album: "Coke Studio", year: "2022" },
    ],
  },
};

export function getCuratedTrackSeeds(
  language: SupportedLanguage,
  mood: MoodKey,
  surprise: boolean,
) {
  if (!surprise) {
    return LIBRARY[language][mood].map((seed, index) => ({
      ...seed,
      weight: 1 - index * 0.04,
    }));
  }

  const allTracks = Object.values(LIBRARY[language]).flat();
  const surpriseSeed = `${language}-${Date.now()}`;

  return [...allTracks]
    .map((seed) => ({
      seed,
      rank: hashToUnitInterval(`${surpriseSeed}-${seed.key}`),
    }))
    .sort((left, right) => left.rank - right.rank)
    .map(({ seed }, index) => ({
      ...seed,
      weight: 1 - index * 0.01,
    }));
}
