
"use strict";

const $ = id => document.getElementById(id);

const CORRECT_POINTS = 300;
const WRONG_POINTS = -200;

const difficultyLevels = {
    easy: 0,
    mid: 1,
    hard: 2
};

const screens = [
    "setup",
    "loading",
    "artistSelection",
    "notice",
    "quiz",
    "retryScreen",
    "results"
];

// ===========================================
// QUESTION SOURCES
// ===========================================

const sources = {

    faq: "https://thehoneypop.com/2022/11/29/your-guide-to-stray-kids-a-fandom-faq/",

    wired: "https://www.wired.com/video/watch/autocomplete-interviews-stray-kids-answer-the-webs-most-searched-questions",

    cosmo: "https://www.cosmopolitan.com/videos/stray-kids-it-s-chaotic-speaking-vlog/",

    gq: "https://www.gq.com/video/watch/gq-10-essentials-stray-kids",

    pudding: "https://www.koreaboo.com/news/stray-kids-lee-know-viral-japanese-pudding-adorable-reaction/",

    cake: "https://www.koreaboo.com/stories/stray-kids-han-accidentally-dropped-cake-reactions/",

    baseball: "https://www.soompi.com/article/1214079wpp/stray-kids-members-talk-pre-debut-including-dancing-bts-pitching-pro-baseball-game",

    twilight: "https://www.koreaboo.com/news/stray-kids-seungmin-receives-praise-twilight-like-baseball-pitch-mlb-game/",

    lamp: "https://www.koreaboo.com/stories/stray-kids-in-can-even-make-friends-lamp/",

    shoes: "https://www.soompi.com/article/1345419wpp/stray-kids-talks-about-their-ideal-concert-where-they-see-themselves-in-10-years-and-more",

    sneakers: "https://www.wkorea.com/2024/05/23/%EC%8B%9C%EA%B0%84%EC%9D%98-%EA%B2%BD%EA%B3%84-%EC%86%8D-%EB%B9%9B%EB%82%98%EB%8A%94-%EC%95%84%EC%9D%B4%EC%97%94/",

    bndFunny: "https://magazine.weverse.io/article/view/1439?lang=en",

    illitFunny: "https://magazine.weverse.io/article/view/1515?lang=en",

    nme: "https://www.nme.com/features/boynextdoor-30-questions-3463252",

    replay: "https://straykidsshop.com/collections/digitals/products/skz-replay-digital-album",

    hop: "https://straykidsshop.com/products/hop-digital-album"
};

function getSource(key) {

    if (sources[key]) {
        return sources[key];
    }

    if (/^\d+$/.test(key)) {
        return `https://magazine.weverse.io/article/view/${key}?lang=en`;
    }

    return key;
}

// ===========================================
// INDIVIDUAL MEMBER QUESTION BANK
// ===========================================

// Each question has:
// Difficulty | Category | Question | Correct answer |
// Wrong answer 1 | Wrong answer 2 | Wrong answer 3 | Source

// IMPORTANT:
// These questions are completely separate
// from the group question bank.

const memberData = {

    "Bang Chan": `
easy|meme|Which word is Bang Chan's Australian pronunciation famously associated with?|Naur (no)|Howdy|Yikes|Cheers|faq
mid|meme|What nickname did fans give the wall behind Bang Chan during his livestreams?|Wally|Rocky|Buddy|Sunny|faq
easy|pet|What is the name of Bang Chan's dog?|Berry|Cookie|Milo|Biscuit|wired
`,

    "Lee Know": `
easy|meme|Which Japanese dessert prompted a viral reaction from Lee Know?|Pudding|Dango|Taiyaki|Mochi|pudding
easy|pet|How many cats does Lee Know have?|3|1|2|4|wired
mid|hobby|What did Lee Know mention cooking during his autocomplete interview?|Lamb ribs and pasta|Sushi and ramen|Pancakes and waffles|Pizza and salad|wired
`,

    "Changbin": `
mid|funny|Which guessing-game challenge did Changbin take part in during a Cosmopolitan interview?|Mind reading|Juggling|Magic tricks|Ventriloquism|cosmo
mid|personal|What recovery item did Changbin show during his GQ essentials interview?|Massage ball|Jump rope|Resistance band|Yoga block|gq
`,

    "Hyunjin": `
easy|hobby|Which creative hobby does Hyunjin enjoy?|Drawing and painting|Knitting|Woodworking|Pottery|gq
mid|pet|What is the name of Hyunjin's dog?|Kkami|Berry|Mochi|Bori|wired
hard|pet|What breed did Hyunjin describe his dog as?|Long-haired Chihuahua|Beagle|Shiba Inu|Golden retriever|wired
`,

    "Han": `
easy|funny|What dessert did Han accidentally drop in a funny clip?|Cake|Ice cream|Donut|Chocolate bar|cake
mid|funny|Which vocal trick did Han demonstrate during a Cosmopolitan interview?|Beatboxing|Yodeling|Opera singing|Whistling|cosmo
`,

    "Felix": `
easy|meme|What baked treat is Felix famously associated with in fan jokes?|Brownies|Croissants|Pretzels|Macarons|faq
mid|meme|What food was Felix holding in the memorable Oi Felix livestream clip?|Ramen|Popcorn|Pizza|Toast|faq
`,

    "Seungmin": `
easy|hobby|Which sport did Seungmin once dream of playing professionally?|Baseball|Basketball|Tennis|Soccer|baseball
hard|personal|For which baseball team did Seungmin throw a ceremonial pitch as a child?|SK Wyverns|Doosan Bears|LG Twins|Kia Tigers|baseball
mid|meme|Which movie's baseball scene did fans compare Seungmin's 2024 pitch to?|Twilight|High School Musical|The Hunger Games|Harry Potter|twilight
`,

    "I.N": `
mid|funny|Which object did I.N jokingly turn to during a Young Hollywood interview?|A lamp|A mirror|A microphone|A clock|lamp
mid|fashion|What color shoes did I.N say he recently bought in a 2019 interview?|Pink|Orange|Green|Silver|shoes
easy|fashion|Which footwear did I.N say he prefers to dress shoes?|Sneakers|Sandals|Slippers|Loafers|sneakers
`,

    "Sungho": `
mid|hobby|Which instrument did Sungho play in middle school?|Guitar|Drums|Violin|Trumpet|766
hard|favorites|What part of a movie fascinates Sungho more than the plot?|Cinematography|Costume credits|Soundtrack sales|Opening titles|766
easy|hobby|Which artistic activities does Sungho enjoy?|Drawing and visiting exhibitions|Playing golf|Collecting stamps|Making jewelry|766
mid|hobby|What does Sungho save on his Pinterest board?|Architecture illustrations and movie posters|Cake recipes|Sneaker designs|Soccer statistics|766
mid|talent|What type of vocal notes did Sungho describe singing?|High notes|Beatbox sounds|Spoken narration|Low bass growls|766
`,

    "Riwoo": `
mid|fashion|When choosing clothes for an active day, what does Riwoo prioritize?|Comfort|Formal tailoring|Matching shoes|Heavy accessories|768
mid|personal|What MBTI type did Riwoo report in his 2023 Weverse interview?|ISFP|ENTJ|ENFP|INTP|768
easy|pet|What is Riwoo's dog called?|Daebak|Koni|Mandu|Dubu|bndFunny
mid|hobby|What was Riwoo interested in becoming before he started dancing?|A professional athlete|A chef|A novelist|A veterinarian|768
hard|talent|In which school grade did Riwoo start dance lessons?|Fifth grade|Second grade|Seventh grade|Ninth grade|768
`,

    "Jaehyun": `
mid|funny|What does Jaehyun do to make people laugh when cameras are not focusing on him?|Makes funny faces|Pretends to sleep|Juggles coins|Speaks in rhyme|1087
easy|individual|Which music program did Jaehyun personally host?|M COUNTDOWN|Music Bank|Show! Music Core|Inkigayo|1087
easy|favorites|Which two music genres did Jaehyun name as favorites in an NME interview?|Hip-hop and reggae|Classical and jazz|Country and folk|Metal and techno|nme
mid|hobby|How does Jaehyun prepare his expressions for a photoshoot?|Researches the concept beforehand|Watches cooking tutorials|Practices calligraphy|Reads sports news|1087
`,

    "Taesan": `
hard|favorites|Which novel did Taesan mention enjoying in a 2023 interview?|The Inconvenient Convenience Store|Almond|Before the Coffee Gets Cold|The Little Prince|775
mid|hobby|What water sport did Taesan keep trying until he improved?|Surfing|Water skiing|Kayaking|Diving|1090
easy|favorites|Which music genre does Taesan especially love?|Rock|Opera|Country|Disco|1210
mid|personal|Which classic band did Taesan's father play for him as a child?|The Beatles|ABBA|Queen|Fleetwood Mac|775
hard|hobby|What does Taesan enjoy doing while reading novels?|Imagining the characters and their surroundings|Writing book reviews|Counting every page|Illustrating the cover|775
`,

    "Leehan": `
hard|funny|Which actor's smile did Leehan practice in the mirror?|Andrew Garfield|Tom Holland|Ryan Reynolds|Chris Evans|773
mid|favorites|Which movie did Leehan reference for a scene involving a mirror and styling his hair?|Home Alone|Elf|Matilda|The Princess Diaries|773
easy|hobby|What animal is Leehan known for keeping as a hobby?|Fish|Hamsters|Parrots|Rabbits|773
hard|hobby|Which natural setting did Leehan describe recreating in his aquarium?|Amazon River|Sahara Desert|Arctic Ocean|Mount Everest|773
mid|pet|What is Leehan's dog called?|Koni|Daebak|Cookie|Bori|bndFunny
`,

    "Woonhak": `
mid|meme|What did Woonhak insist nobody could stop him from doing in his first-pitch joke?|Throwing a ceremonial baseball pitch|Entering a cooking contest|Running a marathon|Winning a chess match|bndFunny
mid|funny|Why did Woonhak miss his first scheduled audition at his dance academy?|He overslept|He went to the wrong building|He forgot his shoes|His phone died|771
hard|funny|What did Woonhak say he would not really shout while alone in a bathroom?|I like you!|I won!|Happy birthday!|Surprise!|771
mid|talent|What skill did Woonhak decide to learn to improve as a musician?|Composing music|Playing trumpet|Learning opera|Making music videos|771
mid|personal|How did Woonhak describe himself as a student?|Always putting his hand up|Always sleeping|Never speaking|Always forgetting homework|771
`,

    "Yunah": `
easy|funny|What acrobatic move does Yunah spontaneously do to liven things up?|Cartwheel|Backflip|Handstand walk|Somersault|illitFunny
mid|funny|What did Yunah jokingly suggest could double as a face-washing tool?|A toothbrush|A hairbrush|A spoon|A sock|illitFunny
hard|meme|Which nickname was mentioned in Yunah's interview about a T-ARA dance challenge?|Roh Soojong|Roh Sunshine|Yunah Bear|Miss Cartwheel|1498
`,

    "Minju": `
easy|hobby|Which video game does Minju particularly enjoy?|League of Legends|Minecraft|Animal Crossing|The Sims|illitFunny
mid|funny|Which nickname is associated with Minju wearing uncomfortable reflexology slippers without flinching?|No Pain Princess|Ice Princess|Sleepy Princess|Dance Princess|illitFunny
hard|gaming|Which League of Legends champion did Minju have a particularly high mastery score with?|Katarina|Ahri|Jinx|Lux|illitFunny
mid|favorites|What movie genre does Minju enjoy without getting easily frightened?|Horror|Romantic comedy|Silent film|Western|illitFunny
`,

    "Moka": `
easy|hobby|Which type of camera is Moka particularly fond of?|Digital camera|Film cinema camera|Drone camera|Underwater camera|1607
mid|funny|Which cheek pose did Moka share as a photography tip?|Puffing up her cheeks|Covering her cheeks|Pinching one cheek|Putting stickers on her cheeks|1607
hard|gaming|What secret role did Moka play in Goose Goose Duck?|Spy Duck|Canadian Goose|Pelican|Detective Goose|illitFunny
mid|talent|What did Moka do with friends from her dance academy?|Entered local dance contests|Recorded a podcast|Joined a theater troupe|Played in a rock band|1073
`,

    "Wonhee": `
easy|hobby|Which beauty-related activities did Wonhee talk about in her interview?|Makeup and nail art|Pottery and sculpture|Fashion sewing|Hairdressing|1375
mid|funny|Which costumed animal did Wonhee manage to outsmart in an elevator?|Tiger|Panda|Bear|Lion|illitFunny
mid|meme|Which nickname did Wonhee earn during a balloon-popping game?|Won-sniper|Won-racer|Won-ninja|Won-chef|illitFunny
hard|personal|What school responsibility did Wonhee previously have?|Class sports leader|Class treasurer|Library monitor|Newspaper editor|illitFunny
mid|hobby|What photography equipment did Wonhee say she is into?|Digital cameras|Drones|Polaroid printers|Film projectors|1501
`,

    "Iroha": `
easy|talent|Which dance style did Iroha describe as her specialty?|Hip hop|Ballet|Flamenco|Tap|1496
mid|funny|What costume did Iroha choose to disguise herself in an escape challenge?|Duck|Penguin|Dinosaur|Rabbit|illitFunny
hard|funny|What did Iroha tell a screaming ghost to do in a haunted-school episode?|Stop|Dance|Sing|Smile|illitFunny
hard|favorites|Which dance competition inspired Iroha to look up more dancers?|World of Street Woman Fighter|Dance Moms|Street Dance of China|Dancing with the Stars|1496
mid|personal|What item did Iroha find that reminded her of a hotel's scent?|Hand cream|Shampoo|Soap|Candle|1496
`
};

// ===========================================
// SOLO SONGS
// ===========================================

const soloSongs = {
    "Bang Chan": ["Connected", "Railway"],
    "Lee Know": ["Limbo", "Youth"],
    "Changbin": ["DOODLE", "ULTRA"],
    "Hyunjin": ["Love Untold", "So Good"],
    "Han": ["RUN", "Hold my hand"],
    "Felix": ["Deep end", "Unfair"],
    "Seungmin": ["Stars and Raindrops", "As we are"],
    "I.N": ["Hug Me", "HALLUCINATION"]
};

const extraSoloSongs = {

    "Bang Chan": [
        "i hate to admit",
        "Limbo",
        "RUN",
        "Deep end"
    ],

    "Han": [
        "Close and I GOT IT",
        "Connected and Railway",
        "Limbo and Youth",
        "Love Untold and So Good"
    ],

    "Hyunjin": [
        "miss you and ice.cream",
        "Connected and Railway",
        "Close and I GOT IT",
        "Limbo and Youth"
    ]
};

// ===========================================
// GROUP QUESTION DATABASE
// ===========================================

const groups = {

    "Stray Kids": {

        aliases: ["SKZ", "Stray Kidz"],

        company: "JYP Entertainment",

        debut: "2018",

        fandom: "STAY",

        members: [
            "Bang Chan", "Lee Know", "Changbin", "Hyunjin",
            "Han", "Felix", "Seungmin", "I.N"
        ],

        source: "https://straykids.jype.com/profile",

        discography: "https://straykids.jype.com/discography",

        albums: [

            ["I am NOT", "District 9",
                ["Mirror", "Awaken", "ROCK", "3rd Eye"]],

            ["ODDINARY", "MANIAC",
                ["Venom", "Charmer", "Freeze", "Lonely St.",
                 "Waiting For Us", "Muddy Water"]],

            ["NOEASY", "Thunderous",
                ["CHEESE", "DOMINO", "SSICK", "Silent Cry",
                 "Secret Secret", "Star Lost", "Red Lights", "Surfin'"]],

            ["5-STAR", "S-Class",
                ["TOPLINE"]],

            ["HOP", "Walkin On Water",
                ["Bounce Back", "U (Feat. TABLO)"]],

            ["SKZ-REPLAY", "FAM (Korean Ver.)",
                ["Connected", "DOODLE", "Love Untold", "RUN",
                 "Deep end", "Close", "Streetlight", "I GOT IT"]]
        ],

        extra: `
mid|performance|Which Mnet competition did Stray Kids win in 2021?|Kingdom: Legendary War|Road to Kingdom|Boys Planet|Peak Time|https://straykids.jype.com/discography
mid|unit|Which producing team includes Bang Chan, Changbin and Han?|3RACHA|DANCERACHA|VOCALRACHA|Jus2|https://straykids.jype.com/discography
hard|collab|Which rapper featured on TOPLINE?|Tiger JK|ZICO|PSY|Jay Park|https://straykids.jype.com/discography
hard|history|Which release was their first Billboard 200 number one?|ODDINARY|NOEASY|MAXIDENT|5-STAR|https://straykids.jype.com/discography
mid|music|What is the title track of GO LIVE?|God's Menu|MANIAC|Thunderous|S-Class|https://straykids.jype.com/discography
hard|music|What is the title track of IN LIFE?|Back Door|God's Menu|MIROH|Thunderous|https://straykids.jype.com/discography
hard|performance|Which US music festival did they headline in 2024?|Lollapalooza Chicago|Coachella|Bonnaroo|Outside Lands|https://straykids.jype.com/discography
`
    },

    "BOYNEXTDOOR": {

        aliases: ["BND", "Boy Next Door"],

        company: "KOZ Entertainment",

        debut: "2023",

        fandom: "ONEDOOR",

        members: [
            "Sungho", "Riwoo", "Jaehyun",
            "Taesan", "Leehan", "Woonhak"
        ],

        source: "https://kozofficial.com/artist/profile/BOYNEXTDOOR",

        discography: "https://kozofficial.com/artist/discography/BOYNEXTDOOR",

        albums: [

            ["WHO!", "One and Only",
                ["Serenade", "But I Like You"]],

            ["WHY..", "But Sometimes",
                ["Crying"]],

            ["HOW?", "Earth, Wind & Fire",
                ["OUR", "Amnesia", "So let's go see the stars",
                 "l i f e i s c o o l", "Dear. My Darling"]],

            ["19.99", "Nice Guy",
                ["Dangerous", "Gonna Be A Rock", "SKIT",
                 "20", "Call Me"]],

            ["No Genre", "I Feel Good",
                ["123-78", "Step By Step", "Next Mistake",
                 "IF I SAY, I LOVE YOU"]]
        ],

        extra: `
easy|identity|What does the name BOYNEXTDOOR refer to?|The boys next door|A school dance team|A music studio|A neighborhood band|https://kozofficial.com/artist/profile/BOYNEXTDOOR
mid|company|Who founded KOZ Entertainment?|ZICO|PSY|J.Y. Park|Bang Si-hyuk|https://kozofficial.com
mid|history|Which release completes the first-love trilogy?|HOW?|19.99|No Genre|WHY..|https://kozofficial.com/artist/discography/BOYNEXTDOOR/25
hard|music|What is the opening track of HOW?|OUR|Amnesia|Serenade|Dear. My Darling|https://kozofficial.com/artist/discography/BOYNEXTDOOR/25
mid|music|Which song from 19.99 has an English version?|Nice Guy|Dangerous|Call Me|Gonna Be A Rock|https://kozofficial.com/artist/discography/BOYNEXTDOOR/27
hard|credits|Which trio helped write and compose Dangerous?|Jaehyun, Taesan and Woonhak|Sungho, Riwoo and Leehan|Jaehyun, Riwoo and Sungho|Leehan, Taesan and Riwoo|https://kozofficial.com/artist/discography/BOYNEXTDOOR/27
hard|concept|Which is an official No Genre photo concept version?|No Matter|No Love|No Time|No Rules|https://kozofficial.com/artist/discography/BOYNEXTDOOR/30
mid|history|What was their first digital single?|IF I SAY, I LOVE YOU|One and Only|Nice Guy|I Feel Good|https://kozofficial.com/artist/discography/BOYNEXTDOOR
hard|music|Which song closes the original Korean version of 19.99?|Call Me|20|Dangerous|Gonna Be A Rock|https://kozofficial.com/artist/discography/BOYNEXTDOOR/27
`
    },

    "ILLIT": {

        aliases: ["I'LL-IT", "Ill-it"],

        company: "BELIFT LAB",

        debut: "2024",

        fandom: "GLLIT",

        members: [
            "Yunah", "Minju", "Moka", "Wonhee", "Iroha"
        ],

        source: "https://beliftlab.com/artist/profile/ILLIT",

        discography: "https://beliftlab.com/artist/discography/ILLIT",

        albums: [

            ["SUPER REAL ME", "Magnetic",
                ["My World", "Midnight Fiction",
                 "Lucky Girl Syndrome"]],

            ["I'LL LIKE YOU", "Cherish (My Love)",
                ["I'll Like You", "IYKYK (If You Know You Know)",
                 "Pimple", "Tick-Tack"]],

            ["bomb", "Do the Dance",
                ["little monster", "jellyous", "oops!", "bamsopoong"]],

            ["NOT CUTE ANYMORE", "NOT CUTE ANYMORE", []]
        ],

        extra: `
easy|history|Which survival show formed ILLIT?|R U Next?|Girls Planet 999|I-LAND|Produce 48|https://gllit.tv/about
mid|identity|The name ILLIT combines I WILL with which pronoun?|It|Me|Us|You|https://beliftlab.com/artist/profile/ILLIT
mid|concept|Which two versions of SUPER REAL ME had official concept films?|REAL ME and SUPER ME|ME and YOU|DREAM and REALITY|DAY and NIGHT|https://beliftlab.com/artist/discography/ILLIT/8
hard|music|Which track opens SUPER REAL ME?|My World|Magnetic|Lucky Girl Syndrome|Midnight Fiction|https://beliftlab.com/artist/discography/ILLIT/8
hard|music|Which I'LL LIKE YOU track is described as 2-step garage?|IYKYK (If You Know You Know)|Pimple|Tick-Tack|Cherish (My Love)|https://beliftlab.com/artist/discography/ILLIT/11
mid|music|Which SUPER REAL ME track had a separate music video alongside Magnetic?|Lucky Girl Syndrome|My World|Midnight Fiction|Tick-Tack|https://beliftlab.com/artist/discography/ILLIT/8
hard|history|What was ILLIT's first original Japanese song?|Almond Chocolate|Magnetic|Cherish (My Love)|jellyous|https://prtimes.jp/main/html/rd/p/000000642.000045862.html
hard|credits|Which musician contributed to Almond Chocolate?|Nakajin|ZICO|Tiger JK|Bang Chan|https://prtimes.jp/main/html/rd/p/000000642.000045862.html
hard|concept|Which mini album explores the excitement of a first date?|bomb|SUPER REAL ME|I'LL LIKE YOU|No Genre|https://beliftlab.com/artist/discography/ILLIT/15
mid|performance|What was the name of ILLIT's first live tour announced in Japan?|PRESS START|MANIAC|The Action|Dream Show|https://prtimes.jp/main/html/rd/p/000000642.000045862.html
hard|music|Which ILLIT title track is described as reggae-infused pop?|NOT CUTE ANYMORE|Magnetic|Cherish (My Love)|Do the Dance|https://beliftlab.com/artist/discography/ILLIT/16
`
    }
};

// ===========================================
// MEMBER NAME ALIASES
// ===========================================

const memberAliases = {

    "Bang Chan": ["Bangchan", "Christopher Bang"],

    "Lee Know": ["Lee Minho", "Lee Min Ho"],

    "Han": ["Han Jisung", "Han Ji Sung"],

    "Felix": ["Lee Felix", "Lee Yongbok", "Yongbok"],

    "I.N": ["IN", "Jeongin", "Yang Jeongin"],

    "Jaehyun": ["Myung Jaehyun", "Myung Jae Hyun"],

    "Woonhak": ["Kim Woonhak"],

    "Minju": ["Park Minju"],

    "Wonhee": ["Lee Wonhee"],

    "Yunah": ["Noh Yunah"],

    "Iroha": ["Hokazono Iroha"]
};

// ===========================================
// GENERAL FUNCTIONS
// ===========================================

function normalize(text) {

    return String(text || "")
        .toLowerCase()
        .normalize("NFKC")
        .replace(/[^\p{L}\p{N}]/gu, "");
}

function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function unique(array) {

    return [...new Map(
        array.map(value => [normalize(value), String(value)])
    ).values()];
}

function showScreen(screen) {

    screens.forEach(id => {

        $(id).classList.toggle("hidden", id !== screen);
    });

    window.scrollTo(0, 0);
}

function makeQuestion(
    question,
    correct,
    wrongAnswers,
    difficulty,
    category,
    source,
    subject,
    scope,
    factId
) {

    const incorrect = unique(wrongAnswers)
        .filter(answer => normalize(answer) !== normalize(correct));

    if (incorrect.length < 3) {
        return null;
    }

    return {

        question,
        correct,

        answers: shuffle([
            correct,
            ...shuffle(incorrect).slice(0, 3)
        ]),

        difficulty,
        category,
        source,
        subject,
        scope,

        id: normalize(subject) + ":" +
            (factId || normalize(question))
    };
}

function parseBank(data, subject, scope) {

    return data.trim().split("\n")
        .filter(line => line.trim())
        .map(line => {

            const [
                difficulty,
                category,
                question,
                correct,
                wrong1,
                wrong2,
                wrong3,
                source
            ] = line.split("|");

            return makeQuestion(
                question,
                correct,
                [wrong1, wrong2, wrong3],
                difficulty,
                category,
                getSource(source),
                subject,
                scope
            );
        })
        .filter(Boolean);
}

// ===========================================
// DETECT GROUP OR MEMBER
// ===========================================

function detectArtist(input) {

    const key = normalize(input);

    for (const [groupName, group] of Object.entries(groups)) {

        const groupNames = [groupName, ...group.aliases];

        if (groupNames.some(name => normalize(name) === key)) {

            return {
                name: groupName,
                group: groupName,
                type: "group"
            };
        }

        for (const member of group.members) {

            const names = [
                member,
                ...(memberAliases[member] || [])
            ];

            const combinedNames = names.flatMap(name => [

                name,

                ...groupNames.flatMap(g => [
                    `${name} ${g}`,
                    `${g} ${name}`
                ])
            ]);

            if (combinedNames.some(name => normalize(name) === key)) {

                return {
                    name: member,
                    group: groupName,
                    type: "member"
                };
            }
        }
    }

    return null;
}

// ===========================================
// GENERATE MEMBER-ONLY QUESTIONS
// ===========================================

function generateMemberQuestions(member) {

    const questions = parseBank(
        memberData[member] || "",
        member,
        "member"
    );

    if (soloSongs[member]) {

        const songs = soloSongs[member];

        [2022, 2024].forEach((year, index) => {

            const wrong = Object.entries(soloSongs)
                .filter(([name]) => name !== member)
                .map(([, tracks]) => tracks[index]);

            const q = makeQuestion(

                `Which solo song did ${member} release in ${year}?`,

                songs[index],

                wrong,

                index === 0 ? "mid" : "hard",

                "solo",

                index === 0 ? sources.replay : sources.hop,

                member,

                "member",

                `solo-${year}`
            );

            if (q) questions.push(q);
        });
    }

    if (extraSoloSongs[member]) {

        const [correct, ...wrong] = extraSoloSongs[member];

        questions.push(makeQuestion(

            member === "Bang Chan"
                ? `Which emotional solo song was performed by ${member}?`
                : `Which pair of solo songs was performed by ${member}?`,

            correct,

            wrong,

            "hard",

            "solo",

            sources.replay,

            member,

            "member"
        ));
    }

    return questions.filter(Boolean);
}

// ===========================================
// GENERATE GROUP-ONLY QUESTIONS
// ===========================================

function generateGroupQuestions(name) {

    const group = groups[name];

    if (!group) return [];

    const questions = [];

    const add = (
        question,
        answer,
        wrong,
        difficulty,
        category,
        source,
        factId
    ) => {

        const q = makeQuestion(
            question,
            answer,
            wrong,
            difficulty,
            category,
            source || group.source,
            name,
            "group",
            factId
        );

        if (q) questions.push(q);
    };

    add(
        `Which company formed ${name}?`,
        group.company,
        [
            "SM Entertainment",
            "YG Entertainment",
            "KQ Entertainment",
            "PLEDIS Entertainment",
            "JYP Entertainment",
            "KOZ Entertainment",
            "BELIFT LAB"
        ],
        "easy",
        "company"
    );

    add(
        `What is the official fandom name of ${name}?`,
        group.fandom,
        ["STAY", "ONEDOOR", "GLLIT", "ARMY", "MOA", "BLINK"],
        "easy",
        "fandom"
    );

    add(
        `In which year did ${name} officially debut?`,
        group.debut,
        ["2016", "2017", "2018", "2019", "2020",
         "2021", "2022", "2023", "2024", "2025"],
        "easy",
        "history"
    );

    add(
        `How many members are in ${name}'s official lineup?`,
        String(group.members.length),
        ["4", "5", "6", "7", "8", "9", "10"],
        "easy",
        "identity"
    );

    const otherMembers = Object.keys(memberData)
        .filter(member => !group.members.includes(member));

    add(
        `Which of these idols is a member of ${name}?`,
        shuffle(group.members)[0],
        otherMembers,
        "easy",
        "identity",
        group.source,
        "roster"
    );

    const allAlbums = unique(
        Object.values(groups).flatMap(g =>
            g.albums.map(album => album[0])
        )
    );

    const allSongs = unique(
        Object.values(groups).flatMap(g =>
            g.albums.flatMap(album => [album[1], ...album[2]])
        )
    );

    for (const [album, titleTrack, tracks] of group.albums) {

        // Avoid obvious questions where the album and song
        // have exactly the same name.

        if (normalize(album) !== normalize(titleTrack)) {

            // WHO! has multiple lead/promoted tracks.
            if (!(name === "BOYNEXTDOOR" && album === "WHO!")) {

                add(
                    `Which is the title track of ${album}?`,
                    titleTrack,
                    allSongs.filter(song => !tracks.includes(song)),
                    "mid",
                    "music",
                    group.discography,
                    "title-" + normalize(album)
                );
            }
        }

        for (const song of tracks) {

            const possibleAlbums = allAlbums.filter(otherAlbum => {

                if (otherAlbum === album) return false;

                // Some songs appear on more than one release.
                const containsSong = group.albums.some(record =>
                    record[0] === otherAlbum &&
                    (record[1] === song || record[2].includes(song))
                );

                if (containsSong) return false;

                if (
                    name === "BOYNEXTDOOR" &&
                    album === "WHO!" &&
                    otherAlbum === "WHY.."
                ) return false;

                return true;
            });

            add(
                `Which release by ${name} includes "${song}"?`,
                album,
                possibleAlbums,
                "hard",
                "music",
                group.discography,
                "track-" + normalize(song)
            );
        }
    }

    questions.push(...parseBank(group.extra, name, "group"));

    return questions;
}

// ===========================================
// ONLINE WIKIPEDIA SEARCH
// ===========================================

// This allows artists outside the built-in database.
// Wikipedia does not reliably document every idol meme,
// so an unsupported meme will not be invented.

let controller = null;
let buildVersion = 0;

async function wikipedia(parameters) {

    const url = "https://en.wikipedia.org/w/api.php?" +

        new URLSearchParams({
            origin: "*",
            format: "json",
            formatversion: "2",
            ...parameters
        });

    const response = await fetch(url, {
        signal: controller?.signal
    });

    if (!response.ok) {
        throw new Error("Wikipedia request failed.");
    }

    const result = await response.json();

    if (result.error) {
        throw new Error(result.error.info || "Wikipedia error");
    }

    return result;
}

async function searchArtists(topic) {

    const result = await wikipedia({

        action: "query",
        list: "search",
        srsearch: `${topic} K-pop`,
        srlimit: 6,
        srnamespace: 0
    });

    return result.query?.search || [];
}

function articleType(document) {

    const headings = [...document.querySelectorAll("table.infobox th")]
        .map(element => element.textContent.trim().toLowerCase());

    if (headings.some(text =>
        /^(born|birth name|date of birth)$/.test(text)
    )) {
        return "member";
    }

    if (headings.some(text =>
        /^(members|current members|past members)$/.test(text)
    )) {
        return "group";
    }

    const paragraph = [...document.querySelectorAll("p")]
        .find(p => p.textContent.trim().length > 60);

    const lead = paragraph?.textContent || "";

    if (/\b(singer|rapper|actress|actor|soloist|singer-songwriter)\b/i.test(lead)) {
        return "member";
    }

    if (/\b(boy band|girl group|boy group|music group|pop group)\b/i.test(lead)) {
        return "group";
    }

    return null;
}

function cleanText(text) {

    return String(text)
        .replace(/\[\d+\]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

function escapeRegex(text) {

    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsName(text, name) {

    return new RegExp(
        `(^|[^\\p{L}\\p{N}])${escapeRegex(name)}(?=$|[^\\p{L}\\p{N}])`,
        "iu"
    ).test(text);
}

async function onlineQuestions(article, mode, knownArtist) {

    const result = await wikipedia({

        action: "parse",
        pageid: article.pageid,
        prop: "text"
    });

    const html = result.parse?.text || "";

    const document = new DOMParser()
        .parseFromString(html, "text/html");

    const type = articleType(document);

    if (!type) {
        throw new Error("Could not determine whether this artist is a group or member.");
    }

    if (mode !== "auto" && mode !== type) {
        throw new Error("The selected article does not match your quiz type.");
    }

    const articleName = result.parse.title;

    const name = knownArtist?.name ||
        articleName.replace(/\s*\([^)]*\)$/, "");

    const subject = articleName.replace(/\s*\([^)]*\)$/, "");

    const source = "https://en.wikipedia.org/wiki/" +
        encodeURIComponent(articleName.replaceAll(" ", "_"));

    const questions = [];

    const groupNames = [

        ...Object.keys(groups),

        "BTS", "EXO", "BLACKPINK", "TWICE", "ATEEZ",
        "TXT", "SEVENTEEN", "ENHYPEN", "aespa", "ITZY",
        "LE SSERAFIM", "NCT", "Red Velvet"
    ];

    if (knownArtist?.group) {
        groupNames.push(knownArtist.group);
    }

    // Identify group names listed in the individual article.

    for (const row of document.querySelectorAll("table.infobox tr")) {

        const heading = row.querySelector("th")?.textContent || "";

        if (/member of|associated acts|group/i.test(heading)) {

            row.querySelectorAll("td a").forEach(link => {
                groupNames.push(link.textContent.trim());
            });
        }
    }

    document.querySelectorAll(
        "sup, table, figure, .navbox, .reference, .reflist"
    ).forEach(element => element.remove());

    // Personal questions must not ask about the group,
    // fellow members, company, fandom or collective career.

    function isGroupRelated(sentence) {

        const groupWords =
            /\b(group|groupmates?|band|bandmates?|members?|fandom|fanclub|subunit|agency|label|company|together|alongside|collaboration|they|their)\b/i;

        return groupWords.test(sentence) ||

            groupNames.some(group =>
                group.length >= 3 &&
                containsName(sentence, group)
            );
    }

    const personalTopics =
        /\b(solo (song|single|album|debut|track)|as a soloist|as a solo artist|hobby|hobbies|favorite|favourite|pet|nickname|viral|meme|graduated|studied|ambassador|hosted|starred in)\b/i;

    const birthdayTopics =
        /\b(born|birthday|birth date|birthdate|birth year|years old|age|aged|birthplace)\b/i;

    const groupTopics =
        /\b(debuted|released|album|single|song|tour|award|festival|concert|formed|fandom|record|chart)\b/i;

    const paragraphs = [...document.querySelectorAll("p")]
        .slice(0, 60);

    const possibleSoloTitles = Object.values(soloSongs).flat();

    let yearQuestionUsed = false;

    for (const paragraph of paragraphs) {

        const original = cleanText(paragraph.textContent);

        let sentences;

        if (typeof Intl.Segmenter === "function") {

            sentences = [
                ...new Intl.Segmenter("en", {
                    granularity: "sentence"
                }).segment(original)
            ].map(item => item.segment.trim());

        } else {
            sentences = original.split(/(?<=[.!?])\s+/);
        }

        const titles = [...paragraph.querySelectorAll("i a, i, em")]
            .map(element => cleanText(element.textContent))
            .filter(title => title.length > 2 && title.length < 60);

        for (const sentence of sentences) {

            if (sentence.length < 25 || sentence.length > 230) {
                continue;
            }

            if (birthdayTopics.test(sentence)) continue;

            if (type === "member") {

                // MEMBER-ONLY FILTER

                if (isGroupRelated(sentence)) continue;

                if (!personalTopics.test(sentence)) continue;

                const explicitSubject = sentence.replace(
                    /^(In|On|During|By) [^,]{1,35},\s*/i,
                    ""
                );

                if (!new RegExp(
                    "^" + escapeRegex(subject) + "(?=\\s|'|’|,)",
                    "i"
                ).test(explicitSubject)) continue;

            } else {

                if (!groupTopics.test(sentence)) continue;
            }

            let generated = false;

            // Generate a question about a personal solo work
            // or a group release, depending on the quiz mode.

            for (const title of titles) {

                if (!sentence.includes(title)) continue;

                if (type === "member") {

                    if (!/\bsolo\b/i.test(sentence)) continue;

                    if (isGroupRelated(title)) continue;
                }

                const wrong = type === "member"

                    ? possibleSoloTitles.filter(
                        song => !sentence.includes(song)
                    )

                    : Object.values(groups).flatMap(group =>
                        group.albums.map(album => album[0])
                    ).filter(album => !sentence.includes(album));

                const question = makeQuestion(

                    sentence.replace(title, "__________"),

                    title,

                    wrong,

                    "hard",

                    type === "member" ? "solo" : "music",

                    source,

                    name,

                    type
                );

                if (question) {

                    questions.push(question);
                    generated = true;
                    break;
                }
            }

            // Limit date-style questions to one per online bank.
            // Birthdays and ages are never used.

            if (!generated && !yearQuestionUsed) {

                const year = sentence.match(/\b(19\d{2}|20\d{2})\b/);

                if (year) {

                    const number = Number(year[0]);

                    const wrong = [
                        number - 2,
                        number - 1,
                        number + 1,
                        number + 2
                    ].map(String);

                    const question = makeQuestion(

                        sentence.replace(year[0], "__________"),

                        year[0],

                        wrong,

                        "hard",

                        "history",

                        source,

                        name,

                        type
                    );

                    if (question) {

                        questions.push(question);
                        yearQuestionUsed = true;
                    }
                }
            }
        }
    }

    return { name, type, questions };
}

// ===========================================
// QUESTION HISTORY
// ===========================================

let questionHistory = {};

try {

    questionHistory = JSON.parse(
        localStorage.getItem("biascheck-history") || "{}"
    );

} catch {

    questionHistory = {};
}

function rememberQuestion(question) {

    const key = normalize(question.subject);

    const old = questionHistory[key] || [];

    questionHistory[key] = [
        ...old.filter(id => id !== question.id),
        question.id
    ].slice(-300);

    try {

        localStorage.setItem(
            "biascheck-history",
            JSON.stringify(questionHistory)
        );

    } catch {
        // Quiz still works without local storage.
    }
}

// ===========================================
// SELECT UNIQUE, VARIED QUESTIONS
// ===========================================

function selectQuestions(bank, amount, difficulty, type, subject) {

    // Strict filter:
    // A member quiz is NEVER allowed to use group questions.

    const filtered = bank.filter(question =>

        question &&

        question.scope === type &&

        normalize(question.subject) === normalize(subject) &&

        question.category !== "age"
    );

    const seen = new Set();

    let pool = shuffle(filtered).filter(question => {

        if (seen.has(question.id)) return false;

        seen.add(question.id);

        return true;
    });

    const history = questionHistory[normalize(subject)] || [];

    const chosen = [];

    const categoryCount = {};

    const answerCount = {};

    while (chosen.length < amount && pool.length > 0) {

        let available = pool.filter(
            question => !history.includes(question.id)
        );

        if (available.length === 0) {
            available = pool;
        }

        function rank(question) {

            const levelDifference = Math.abs(

                difficultyLevels[question.difficulty] -

                difficultyLevels[difficulty]
            );

            const categoryPenalty =
                (categoryCount[question.category] || 0) * 3;

            const answerPenalty =
                (answerCount[normalize(question.correct)] || 0) * 3;

            // Prefer memes and funny moments in member quizzes.

            const memeBonus =

                type === "member" &&

                ["meme", "funny"].includes(question.category)

                    ? -2 : 0;

            return (

                levelDifference * 4 +

                categoryPenalty +

                answerPenalty +

                memeBonus
            );
        }

        available.sort((a, b) => rank(a) - rank(b));

        const selected = available[0];

        chosen.push(selected);

        categoryCount[selected.category] =

            (categoryCount[selected.category] || 0) + 1;

        const answerKey = normalize(selected.correct);

        answerCount[answerKey] =

            (answerCount[answerKey] || 0) + 1;

        pool = pool.filter(question =>
            question.id !== selected.id
        );
    }

    return chosen;
}

// ===========================================
// QUIZ BUILDING
// ===========================================

let game = null;

function notice(title, message, onContinue = null) {

    $("noticeTitle").textContent = title;

    $("noticeMessage").textContent = message;

    $("continueButton").classList.toggle(
        "hidden",
        !onContinue
    );

    $("continueButton").onclick = onContinue;

    showScreen("notice");
}

function finishBuilding(
    bank,
    name,
    type,
    difficulty,
    count
) {

    const questions = selectQuestions(
        bank,
        count,
        difficulty,
        type,
        name
    );

    if (questions.length === 0) {

        notice(
            "No reliable questions found",
            "Try a more specific artist name. Group questions will not be added to a member-only quiz."
        );

        return;
    }

    const start = () => startQuiz(
        questions,
        name,
        difficulty
    );

    if (questions.length < count) {

        notice(

            `${questions.length} unique questions found`,

            `You requested ${count} questions, but only ` +
            `${questions.length} reliable questions were found. ` +
            `The quiz will not invent memes or add unrelated group trivia.`,

            start
        );

    } else {
        start();
    }
}

$("setupForm").addEventListener("submit", async event => {

    event.preventDefault();

    controller?.abort();

    controller = new AbortController();

    const version = ++buildVersion;

    const input = $("topic").value.trim();

    const difficulty = $("difficulty").value;

    const requestedMode = $("mode").value;

    const count = Math.max(
        1,
        Math.min(30, Number($("questionCount").value) || 10)
    );

    const artist = detectArtist(input);

    const type = requestedMode === "auto"

        ? artist?.type || "auto"

        : requestedMode;

    if (artist && type !== "auto" && artist.type !== type) {

        notice(
            "Check your quiz type",
            "The selected artist is a " + artist.type +
            ". Please select the matching quiz type."
        );

        return;
    }

    let bank = [];

    if (artist?.type === "member") {

        bank = generateMemberQuestions(artist.name);

    } else if (artist?.type === "group") {

        bank = generateGroupQuestions(artist.name);
    }

    // Use reliable built-in questions whenever possible.

    if (artist && bank.length >= count) {

        finishBuilding(
            bank,
            artist.name,
            artist.type,
            difficulty,
            count
        );

        return;
    }

    showScreen("loading");

    $("loadingMessage").textContent =
        `Finding individual facts and questions about ${input}...`;

    const timeout = setTimeout(
        () => controller?.abort(),
        12000
    );

    try {

        const articles = await searchArtists(

            artist?.type === "member"

                ? `${artist.name} ${artist.group}`

                : input
        );

        if (version !== buildVersion) return;

        const name = artist?.name || input;

        const exact = articles.filter(article =>
            normalize(
                article.title.replace(/\s*\([^)]*\)$/, "")
            ) === normalize(name)
        );

        async function useArticle(article) {

            showScreen("loading");

            try {

                const online = await onlineQuestions(
                    article,
                    type,
                    artist
                );

                if (version !== buildVersion) return;

                finishBuilding(
                    [...bank, ...online.questions],
                    online.name,
                    online.type,
                    difficulty,
                    count
                );

            } catch (error) {

                if (version !== buildVersion) return;

                if (artist && bank.length) {

                    finishBuilding(
                        bank,
                        artist.name,
                        artist.type,
                        difficulty,
                        count
                    );

                } else {

                    notice(
                        "Unable to generate questions",
                        error.message
                    );
                }
            }
        }

        if (exact.length === 1) {

            await useArticle(exact[0]);

        } else if (artist && bank.length) {

            // Never substitute a group article for a known member.

            finishBuilding(
                bank,
                artist.name,
                artist.type,
                difficulty,
                count
            );

        } else if (articles.length > 0) {

            $("artistOptions").replaceChildren();

            articles.forEach(article => {

                const button = document.createElement("button");

                button.className = "artist-button";

                button.textContent = article.title;

                button.onclick = () => useArticle(article);

                $("artistOptions").appendChild(button);
            });

            showScreen("artistSelection");

        } else {

            notice(
                "Artist not found",
                "Try entering the member's full stage name or group name."
            );
        }

    } catch {

        if (version !== buildVersion) return;

        if (artist && bank.length) {

            finishBuilding(
                bank,
                artist.name,
                artist.type,
                difficulty,
                count
            );

        } else {

            notice(
                "Could not find artist information",
                "Check your internet connection or try another artist."
            );
        }

    } finally {

        clearTimeout(timeout);
    }
});

// ===========================================
// GAME VARIABLES
// ===========================================

let questionIndex = 0;

let currentRound = [];

let correctBefore = 0;

let wrongQuestions = [];

let retryMode = false;

let locked = false;

let score = 0;

let startingScore = 0;

let retryCorrect = 0;

let answerStart = null;

let elapsedTime = 0;

let timerInterval = null;

// ===========================================
// TIMER
// ===========================================

function formatTime(milliseconds) {

    const totalSeconds = Math.floor(milliseconds / 1000);

    const minutes = Math.floor(totalSeconds / 60);

    const seconds = totalSeconds % 60;

    return String(minutes).padStart(2, "0") +

        ":" +

        String(seconds).padStart(2, "0");
}

function getElapsedTime() {

    return elapsedTime +

        (answerStart === null

            ? 0

            : performance.now() - answerStart);
}

function updateTimer() {

    $("timer").textContent = formatTime(getElapsedTime());
}

function stopAnswerTimer() {

    if (answerStart !== null) {

        elapsedTime += performance.now() - answerStart;

        answerStart = null;
    }

    updateTimer();
}

// ===========================================
// START QUIZ
// ===========================================

function startQuiz(questions, name, difficulty) {

    clearInterval(timerInterval);

    game = {

        name,

        difficulty,

        questions: questions.map(question => ({

            ...question,

            answers: shuffle(question.answers)
        })),

        firstAnswers: new Map(),

        retryAnswers: new Map()
    };

    questionIndex = 0;

    currentRound = [...game.questions];

    score = 0;

    startingScore = 0;

    correctBefore = 0;

    retryCorrect = 0;

    wrongQuestions = [];

    retryMode = false;

    elapsedTime = 0;

    answerStart = null;

    $("quizTitle").textContent = name;

    showScreen("quiz");

    displayQuestion();

    timerInterval = setInterval(updateTimer, 200);
}

// ===========================================
// DISPLAY QUESTION
// ===========================================

function displayQuestion() {

    const question = currentRound[questionIndex];

    if (!question) {
        finishRound();
        return;
    }

    locked = false;

    $("roundLabel").textContent = retryMode

        ? "Retry Round"

        : "First Round";

    $("progress").textContent =
        `${questionIndex + 1} / ${currentRound.length}`;

    $("progressFill").style.width =

        `${questionIndex / currentRound.length * 100}%`;

    $("score").textContent = score.toLocaleString();

    $("questionText").textContent = question.question;

    $("feedback").textContent = "";

    $("feedback").className = "";

    $("nextButton").classList.add("hidden");

    $("sourceLink").classList.add("hidden");

    $("answers").replaceChildren();

    shuffle(question.answers).forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-button";

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.dataset.answer = answer;

        button.onclick = () => chooseAnswer(answer, button);

        $("answers").appendChild(button);
    });

    answerStart = performance.now();

    updateTimer();
}

// ===========================================
// CHECK ANSWER
// ===========================================

function chooseAnswer(answer, selectedButton) {

    if (locked) return;

    locked = true;

    stopAnswerTimer();

    const question = currentRound[questionIndex];

    const correct = answer === question.correct;

    const answerRecord = {
        answer,
        correct
    };

    if (!retryMode) {

        game.firstAnswers.set(question.id, answerRecord);

    } else {

        game.retryAnswers.set(question.id, answerRecord);
    }

    const buttons = [...$("answers").children];

    buttons.forEach(button => {

        button.disabled = true;

        if (button.dataset.answer === question.correct) {

            button.classList.add("correct");
        }
    });

    if (correct) {

        score += CORRECT_POINTS;

        $("feedback").textContent =
            "Correct! +300 points ✦";

        $("feedback").className = "green";

        if (retryMode) {

            retryCorrect++;

        } else {

            correctBefore++;
        }

    } else {

        score += WRONG_POINTS;

        selectedButton.classList.add("wrong");

        $("feedback").textContent =

            `Incorrect! −200 points. Correct answer: ${question.correct}`;

        $("feedback").className = "red";

        if (!retryMode) {

            wrongQuestions.push(question);
        }
    }

    rememberQuestion(question);

    $("score").textContent = score.toLocaleString();

    $("progressFill").style.width =

        `${(questionIndex + 1) / currentRound.length * 100}%`;

    if (question.source?.startsWith("https://")) {

        $("sourceLink").href = question.source;

        $("sourceLink").classList.remove("hidden");
    }

    $("nextButton").classList.remove("hidden");

    $("nextButton").textContent =

        questionIndex + 1 === currentRound.length

            ? "Finish Round →"

            : "Next Question →";
}

// ===========================================
// NEXT QUESTION
// ===========================================

$("nextButton").addEventListener("click", () => {

    if (!locked) return;

    questionIndex++;

    if (questionIndex >= currentRound.length) {

        finishRound();

    } else {

        displayQuestion();
    }
});

// ===========================================
// FINISH FIRST ROUND OR RETRY ROUND
// ===========================================

function finishRound() {

    stopAnswerTimer();

    if (retryMode) {

        showResults();

        return;
    }

    startingScore = score;

    if (wrongQuestions.length === 0) {

        showResults();

        return;
    }

    $("retrySummary").textContent =

        `You got ${correctBefore} out of ${game.questions.length} ` +

        `questions correct and earned ${score.toLocaleString()} points. ` +

        `You have ${wrongQuestions.length} missed questions to retry.`;

    showScreen("retryScreen");
}

// ===========================================
// RETRY WRONG QUESTIONS
// ===========================================

$("retryButton").addEventListener("click", () => {

    retryMode = true;

    currentRound = shuffle(wrongQuestions);

    questionIndex = 0;

    retryCorrect = 0;

    showScreen("quiz");

    displayQuestion();
});

$("skipRetryButton").addEventListener("click", showResults);

// ===========================================
// FINAL RESULTS
// ===========================================

function showResults() {

    stopAnswerTimer();

    clearInterval(timerInterval);

    const total = game.questions.length;

    const finalCorrect = correctBefore + retryCorrect;

    const accuracy = Math.round(finalCorrect / total * 100);

    const difference = score - startingScore;

    $("resultTopic").textContent =

        `${game.name} · ${game.difficulty.toUpperCase()}`;

    $("finalScore").textContent = score.toLocaleString();

    $("beforeCorrect").textContent =
        `${correctBefore} / ${total}`;

    $("afterCorrect").textContent =
        `${finalCorrect} / ${total}`;

    $("finalTime").textContent = formatTime(elapsedTime);

    $("accuracy").textContent =
        `Final accuracy: ${accuracy}%`;

    $("scoreDifference").textContent =

        `First round: ${startingScore.toLocaleString()} points · ` +

        `Retry change: ${difference >= 0 ? "+" : ""}${difference}`;

    $("reviewAnswers").replaceChildren();

    game.questions.forEach((question, index) => {

        const first = game.firstAnswers.get(question.id);

        const retry = game.retryAnswers.get(question.id);

        const item = document.createElement("div");

        item.className = "review-item";

        const title = document.createElement("strong");

        title.textContent =
            `${index + 1}. ${question.question}`;

        const originalAnswer = document.createElement("p");

        originalAnswer.textContent =
            `Your first answer: ${first?.answer || "Not answered"}`;

        originalAnswer.className = first?.correct
            ? "green"
            : "red";

        const correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            `Correct answer: ${question.correct}`;

        item.append(title, originalAnswer);

        if (retry) {

            const retryAnswer = document.createElement("p");

            retryAnswer.textContent =
                `Your retry answer: ${retry.answer}`;

            retryAnswer.className = retry.correct
                ? "green"
                : "red";

            item.appendChild(retryAnswer);
        }

        item.appendChild(correctAnswer);

        if (question.source?.startsWith("https://")) {

            const source = document.createElement("a");

            source.textContent = "Source ↗";

            source.href = question.source;

            source.target = "_blank";

            source.rel = "noopener noreferrer";

            source.style.color = "#ae91ff";

            item.appendChild(source);
        }

        $("reviewAnswers").appendChild(item);
    });

    showScreen("results");
}

// ===========================================
// RESTART AND CANCEL
// ===========================================

function returnHome() {

    buildVersion++;

    controller?.abort();

    clearInterval(timerInterval);

    answerStart = null;

    game = null;

    showScreen("setup");
}

document.querySelectorAll(".home-button").forEach(button => {

    button.addEventListener("click", returnHome);
});

$("cancelButton").addEventListener("click", returnHome);

$("playAgainButton").addEventListener("click", () => {

    if (!game) return;

    startQuiz(

        shuffle(game.questions),

        game.name,

        game.difficulty
    );
});


/* ==========================================
   BIASCHECK ARTIST THEME SYSTEM
========================================== */

(() => {

    "use strict";

    const normalize = text => String(text || "")
        .toLowerCase()
        .normalize("NFKC")
        .replace(/[^\p{L}\p{N}]/gu, "");

    /* ==========================================
       CUSTOM ARTIST THEMES

       Theme name,
       First accent color,
       Second accent color,
       First background color,
       Second background color,
       Floating decoration,
       Background pattern
    ========================================== */

    const themes = {

        "": [
            "Candy Pop",
            "#ff83cb",
            "#bba2ff",
            "#40207d",
            "#a82c75",
            "✦",
            "stars"
        ],

        // STRAY KIDS

        "Stray Kids": [
            "Crimson Stage",
            "#ff5c79",
            "#ffb45e",
            "#251326",
            "#8c183b",
            "⚡",
            "rays"
        ],

        "Bang Chan": [
            "Midnight Neon",
            "#7be4ff",
            "#a995ff",
            "#182f68",
            "#5a36af",
            "☾",
            "stars"
        ],

        "Lee Know": [
            "Cat Cafe",
            "#ffc48a",
            "#f89baf",
            "#7d4159",
            "#bc6d52",
            "🐾",
            "dots"
        ],

        "Changbin": [
            "Cherry Bass",
            "#ff7695",
            "#ffa6bc",
            "#4d1541",
            "#a23666",
            "★",
            "rays"
        ],

        "Hyunjin": [
            "Watercolor Dream",
            "#ffc0dd",
            "#b5a5ff",
            "#504491",
            "#c06c9e",
            "✿",
            "waves"
        ],

        "Han": [
            "Acorn Arcade",
            "#c5ef83",
            "#ffbb78",
            "#256952",
            "#96752a",
            "✸",
            "grid"
        ],

        "Felix": [
            "Sunshine Pop",
            "#ffe18a",
            "#ffab70",
            "#a04c31",
            "#cb842e",
            "☀",
            "rays"
        ],

        "Seungmin": [
            "Blue Home Run",
            "#91d6ff",
            "#a1eccc",
            "#234b86",
            "#347eae",
            "✧",
            "grid"
        ],

        "I.N": [
            "Peach Sparkle",
            "#ffb8a0",
            "#c7bbff",
            "#8055a1",
            "#c26172",
            "✶",
            "stars"
        ],

        // BOYNEXTDOOR

        "BOYNEXTDOOR": [
            "Sunny Neighborhood",
            "#ffda77",
            "#79eedb",
            "#075a72",
            "#4caa86",
            "☀",
            "grid"
        ],

        "Sungho": [
            "Gallery Lights",
            "#e7c6ff",
            "#92e6e1",
            "#454f89",
            "#9265aa",
            "✧",
            "dots"
        ],

        "Riwoo": [
            "Dance Floor",
            "#8ff3da",
            "#c3ff86",
            "#126667",
            "#247b42",
            "♫",
            "grid"
        ],

        "Jaehyun": [
            "Comic Pop",
            "#ffde76",
            "#ff91bf",
            "#7842a6",
            "#ca4661",
            "★",
            "dots"
        ],

        "Taesan": [
            "Rockstar Night",
            "#a9a7ff",
            "#ff7fa5",
            "#242451",
            "#68356f",
            "⚡",
            "rays"
        ],

        "Leehan": [
            "Aquarium Glow",
            "#6cf4dd",
            "#96c9ff",
            "#0b496d",
            "#137d82",
            "🐠",
            "waves"
        ],

        "Woonhak": [
            "Ballpark Party",
            "#ffc77c",
            "#9ff0bc",
            "#22765f",
            "#ae6431",
            "⚾",
            "dots"
        ],

        // ILLIT

        "ILLIT": [
            "Sugar Rush",
            "#ff99df",
            "#c5b1ff",
            "#692d92",
            "#c3438d",
            "♡",
            "hearts"
        ],

        "Yunah": [
            "Pink Circus",
            "#ff96bd",
            "#ffdf83",
            "#902b71",
            "#b84f67",
            "✿",
            "rays"
        ],

        "Minju": [
            "Pixel Princess",
            "#bcafff",
            "#78f5d5",
            "#3e3188",
            "#386b9e",
            "✦",
            "grid"
        ],

        "Moka": [
            "Matcha Camera",
            "#d6efa7",
            "#ffd2a8",
            "#48784a",
            "#9a795a",
            "✧",
            "dots"
        ],

        "Wonhee": [
            "Tiger Candy",
            "#ffbd78",
            "#ff91c9",
            "#9c466c",
            "#ce7445",
            "♡",
            "hearts"
        ],

        "Iroha": [
            "Dance Galaxy",
            "#aaaaff",
            "#f29dec",
            "#3b408a",
            "#8055b1",
            "♫",
            "stars"
        ],

        // OTHER GROUPS

        "BTS": [
            "Purple Galaxy",
            "#d0adff",
            "#f1a5dd",
            "#42216f",
            "#7148ad",
            "✦",
            "stars"
        ],

        "BLACKPINK": [
            "Pink Spotlight",
            "#ff9fc5",
            "#f5d8e4",
            "#2d2037",
            "#a42e68",
            "♡",
            "rays"
        ],

        "EXO": [
            "Crystal Nebula",
            "#b6ddff",
            "#eff6ff",
            "#263852",
            "#456c8b",
            "✧",
            "stars"
        ],

        "KATSEYE": [
            "Prism Pop",
            "#a6f7df",
            "#ffa9e7",
            "#32538e",
            "#9c4299",
            "✦",
            "waves"
        ],

        "TWICE": [
            "Peach Fizz",
            "#ffb58e",
            "#ff9dcf",
            "#954c72",
            "#b5634c",
            "♡",
            "hearts"
        ],

        "ATEEZ": [
            "Golden Horizon",
            "#ffc77e",
            "#ff9494",
            "#513049",
            "#a35b2f",
            "✸",
            "rays"
        ],

        "ENHYPEN": [
            "Velvet Eclipse",
            "#ed9ebc",
            "#adadff",
            "#48234f",
            "#79324e",
            "☾",
            "stars"
        ],

        "SEVENTEEN": [
            "Rose Quartz Sky",
            "#ffc5d7",
            "#9fc7ff",
            "#5277a2",
            "#b56a91",
            "✧",
            "waves"
        ]
    };

    /* ==========================================
       RECOGNIZE DIFFERENT ARTIST NAMES
    ========================================== */

    const aliases = {

        "SKZ": "Stray Kids",
        "Stray Kidz": "Stray Kids",

        "BND": "BOYNEXTDOOR",
        "Boy Next Door": "BOYNEXTDOOR",

        "I'll-it": "ILLIT",

        "Bangchan": "Bang Chan",
        "Christopher Bang": "Bang Chan",

        "Lee Minho": "Lee Know",
        "Lee Min Ho": "Lee Know",

        "Han Jisung": "Han",
        "Han Ji Sung": "Han",

        "Lee Felix": "Felix",
        "Lee Yongbok": "Felix",
        "Yongbok": "Felix",

        "IN": "I.N",
        "Jeongin": "I.N",
        "Yang Jeongin": "I.N",

        "Myung Jaehyun": "Jaehyun",
        "Myung Jae Hyun": "Jaehyun",

        "Kim Woonhak": "Woonhak",

        "Park Minju": "Minju",
        "Lee Wonhee": "Wonhee",
        "Noh Yunah": "Yunah",
        "Hokazono Iroha": "Iroha"
    };

    const rosters = {

        "Stray Kids": [
            "Bang Chan",
            "Lee Know",
            "Changbin",
            "Hyunjin",
            "Han",
            "Felix",
            "Seungmin",
            "I.N"
        ],

        "BOYNEXTDOOR": [
            "Sungho",
            "Riwoo",
            "Jaehyun",
            "Taesan",
            "Leehan",
            "Woonhak"
        ],

        "ILLIT": [
            "Yunah",
            "Minju",
            "Moka",
            "Wonhee",
            "Iroha"
        ]
    };

    const lookup = new Map(

        [
            ...Object.keys(themes).map(name => [name, name]),
            ...Object.entries(aliases)
        ].map(([alias, name]) => [
            normalize(alias),
            name
        ])
    );

    // Recognize searches such as:
    // Felix SKZ
    // Stray Kids Felix
    // Felix (Stray Kids)
    // Myung Jaehyun BOYNEXTDOOR

    for (const [group, members] of Object.entries(rosters)) {

        const groupNames = [
            group,

            ...Object.keys(aliases).filter(
                alias => aliases[alias] === group
            )
        ];

        for (const member of members) {

            const memberNames = [
                member,

                ...Object.keys(aliases).filter(
                    alias => aliases[alias] === member
                )
            ];

            for (const g of groupNames) {

                for (const m of memberNames) {

                    lookup.set(
                        normalize(g + m),
                        member
                    );

                    lookup.set(
                        normalize(m + g),
                        member
                    );
                }
            }
        }
    }

    /* ==========================================
       FIND OR GENERATE AN ARTIST THEME
    ========================================== */

    function resolveTheme(raw) {

        const text = String(raw || "").trim();

        const base = text.replace(
            /\s*\([^)]*\)\s*$/,
            ""
        );

        const key = normalize(base);

        const name =

            lookup.get(normalize(text)) ??

            lookup.get(key) ??

            base;

        // Use a specially designed theme when available.

        if (Object.hasOwn(themes, name)) {

            return {
                name,
                colors: themes[name]
            };
        }

        // Generate a consistent theme for every other artist.

        let hash = 2166136261;

        for (const char of key) {

            hash = Math.imul(
                hash ^ char.codePointAt(0),
                16777619
            ) >>> 0;
        }

        const h = hash % 360;

        const h2 = (h + 65 + (hash % 35)) % 360;

        const patterns = [
            "stars",
            "waves",
            "grid",
            "dots",
            "rays",
            "hearts"
        ];

        return {

            name,

            colors: [

                "Custom Pop",

                `hsl(${h} 90% 79%)`,

                `hsl(${h2} 90% 83%)`,

                `hsl(${h} 57% 29%)`,

                `hsl(${h2} 62% 40%)`,

                ["✦", "✧", "♫", "♡"][hash % 4],

                patterns[hash % patterns.length]
            ]
        };
    }

    /* ==========================================
       INITIALIZE THE THEME SYSTEM
    ========================================== */

    function init() {

        const input = document.getElementById("topic");

        const setup = document.getElementById("setup");

        const title =
            document.getElementById("quizTopic") ||
            document.getElementById("quizTitle");

        const results = document.getElementById("results");

        if (
            !input ||
            !setup ||
            document.getElementById("bias-stage")
        ) {
            return;
        }

        /* CREATE THE BACKGROUND DECORATIONS */

        const stage = document.createElement("div");

        stage.id = "bias-stage";

        stage.setAttribute("aria-hidden", "true");

        for (let i = 0; i < 8; i++) {

            const sticker = document.createElement("span");

            sticker.className = "bias-sticker";

            stage.append(sticker);
        }

        document.body.prepend(stage);

        /* CREATE THE LIVE THEME PREVIEW */

        const preview = document.createElement("div");

        preview.className = "bias-theme-preview";

        preview.innerHTML = `
            <span
                class="bias-preview-icon"
                aria-hidden="true"
            ></span>

            <span class="bias-preview-label"></span>

            <span
                class="bias-swatches"
                aria-hidden="true"
            >
                <i></i>
                <i></i>
                <i></i>
            </span>
        `;

        input.insertAdjacentElement(
            "afterend",
            preview
        );

        const previewIcon = preview.querySelector(
            ".bias-preview-icon"
        );

        const previewLabel = preview.querySelector(
            ".bias-preview-label"
        );

        let lastTheme = "";

        let timer;

        /* APPLY THE SELECTED ARTIST'S THEME */

        function apply(raw) {

            const { name, colors } = resolveTheme(raw);

            const signature = name + colors.join("|");

            if (lastTheme === signature) {
                return;
            }

            lastTheme = signature;

            const [
                label,
                a,
                b,
                bg1,
                bg2,
                icon,
                pattern
            ] = colors;

            const root = document.documentElement;

            const themeColors = {

                "--bias-a": a,

                "--bias-b": b,

                "--bias-bg1": bg1,

                "--bias-bg2": bg2
            };

            for (const [key, value] of Object.entries(themeColors)) {

                root.style.setProperty(
                    key,
                    value
                );
            }

            root.dataset.biasPattern = pattern;

            root.dataset.biasTheme = name || "default";

            // Change the floating decorations.

            stage.querySelectorAll(".bias-sticker")
                .forEach((element, index) => {

                    element.textContent = index % 3 === 0

                        ? "✦"

                        : icon;
                });

            previewIcon.textContent = icon;

            previewLabel.textContent = name

                ? `${name} · ${label}`

                : "Artist theme preview";
        }

        /* CHANGE THEME WHILE TYPING */

        const applyInput = () => {

            clearTimeout(timer);

            apply(input.value);
        };

        input.addEventListener("input", () => {

            clearTimeout(timer);

            timer = setTimeout(
                applyInput,
                180
            );
        });

        document.getElementById("setupForm")
            ?.addEventListener(
                "submit",
                applyInput,
                true
            );

        // Support artist suggestion buttons.

        document.querySelectorAll("[data-topic]")
            .forEach(button => {

                button.addEventListener("click", () => {

                    queueMicrotask(applyInput);
                });
            });

        /* APPLY THE ACTUAL QUIZ ARTIST'S THEME */

        if (title) {

            new MutationObserver(() => {

                if (
                    title.textContent.trim() &&
                    setup.classList.contains("hidden")
                ) {

                    clearTimeout(timer);

                    apply(title.textContent);
                }

            }).observe(title, {

                childList: true,

                characterData: true,

                subtree: true
            });
        }

        /* UPDATE THEME WHEN RETURNING TO SETUP */

        new MutationObserver(() => {

            if (!setup.classList.contains("hidden")) {

                applyInput();
            }

        }).observe(setup, {

            attributes: true,

            attributeFilter: ["class"]
        });

        /* ==========================================
           CONFETTI ANIMATION
        ========================================== */

        function burst(x, y, count = 18) {

            if (
                window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches
            ) {
                return;
            }

            const origin = document.createElement("div");

            origin.className = "bias-burst";

            origin.style.left = `${x}px`;

            origin.style.top = `${y}px`;

            for (let i = 0; i < count; i++) {

                const bit = document.createElement("i");

                const angle = (i / count) * Math.PI * 2;

                const distance = 52 + Math.random() * 100;

                bit.style.setProperty(
                    "--dx",
                    `${Math.cos(angle) * distance}px`
                );

                bit.style.setProperty(
                    "--dy",
                    `${Math.sin(angle) * distance}px`
                );

                bit.style.setProperty(
                    "--spin",
                    `${Math.random() * 360}deg`
                );

                bit.style.setProperty(
                    "--bit",
                    [
                        "var(--bias-a)",
                        "var(--bias-b)",
                        "#ffffff",
                        "#ffde83"
                    ][i % 4]
                );

                origin.append(bit);
            }

            document.body.append(origin);

            setTimeout(() => {

                origin.remove();

            }, 950);
        }

        /* ==========================================
           CELEBRATE CORRECT ANSWERS
        ========================================== */

        document.addEventListener("click", event => {

            const button = event.target.closest?.(
                ".answer-option, .answer-button"
            );

            if (
                !button ||
                !button.disabled ||
                !button.classList.contains("correct")
            ) {
                return;
            }

            const rect = button.getBoundingClientRect();

            burst(

                rect.left + rect.width / 2,

                rect.top + rect.height / 2
            );

            const score =

                document.getElementById("liveScore") ||

                document.getElementById("score");

            if (score) {

                score.classList.remove("bias-score-pop");

                void score.offsetWidth;

                score.classList.add("bias-score-pop");
            }
        });

        /* CELEBRATE QUIZ COMPLETION */

        if (results) {

            let wasVisible = !results.classList.contains(
                "hidden"
            );

            new MutationObserver(() => {

                const visible = !results.classList.contains(
                    "hidden"
                );

                if (visible && !wasVisible) {

                    burst(

                        window.innerWidth / 2,

                        window.innerHeight * 0.3,

                        28
                    );
                }

                wasVisible = visible;

            }).observe(results, {

                attributes: true,

                attributeFilter: ["class"]
            });
        }

        applyInput();
    }

    /* START THE THEME SYSTEM */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init,
            { once: true }
        );

    } else {

        init();
    }

})();
