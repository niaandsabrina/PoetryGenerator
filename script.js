function generatePoem() {

    let theme = document.getElementById("theme").value;

    let poems = {
        love: [
`Love blooms in silent hearts,
Where whispers never fade,
It lingers in the smallest glance,
In every promise made.`,

`Love is a gentle falling rain,
That washes all the pain,
It stays within the soul's deep core,
And calls your name again.`,

`Love shines beyond the darkest night,
A soft and endless flame,
It holds the broken pieces close,
And heals without a name.`
        ],

        friendship: [
`Friends are stars that never fall,
They light the endless sky,
They catch you when you lose your way,
And teach you how to try.`,

`Friendship walks on steady ground,
Through laughter, tears, and time,
It builds a home inside your heart,
A bond so pure, so fine.`,

`A friend is like a morning sun,
That warms your heavy days,
It turns the grey into a glow,
In gentle, quiet ways.`
        ],

        nature: [
`Nature breathes in silent waves,
Through rivers soft and deep,
It writes the world in emerald ink,
Where ancient secrets sleep.`,

`The trees will whisper ancient songs,
The wind will carry dreams,
The mountains stand in patient strength,
Beside the flowing streams.`,

`Golden fields and skies so wide,
The earth in gentle art,
Nature holds the universe,
Inside a beating heart.`
        ],

        sadness: [
`Rain falls softly on my mind,
Like memories I can't leave behind,
The world feels heavy, slow, and gray,
And drags my silent heart away.`,

`Sadness walks with quiet feet,
No sound, no voice, no face to meet,
It sits beside me when I'm still,
And bends my every fragile will.`,

`I write my pain in empty space,
Where no one sees my hidden face,
And every tear I try to hide,
Becomes the tide I hold inside.`
        ],

        hope: [
`Hope is light inside the storm,
A flame that keeps us warm,
It whispers softly, "Hold on tight",
Until the darkest turns to light.`,

`Hope is rising after fall,
A voice that calls us all,
To stand again, to try once more,
To reach a distant shore.`,

`Even when the world feels cold,
Hope begins to gently hold,
A promise written in the sky,
That tells us we can still fly.`
        ],

        time: [
`Time moves like a silent stream,
It steals away each dream,
Yet in its flow, we learn to grow,
And let the old life go.`,

`Moments fade like morning mist,
But still they must exist,
In memory's soft and fragile hand,
Like footprints in the sand.`,

`Time does not wait, it only flows,
Through every joy and sorrow shows,
It carves its path in every soul,
And makes the broken whole.`
        ]
    };

    // 🎲 PICK RANDOM POEM (SIMULATED GENERATIVE AI)
    let selectedPoems = poems[theme];
    let poem = selectedPoems[Math.floor(Math.random() * selectedPoems.length)];

    // 🧠 NLP SECTION

    // 1. Word Tokenization (simple)
    let wordsArray = poem.toLowerCase().match(/\b\w+\b/g);
    let wordCount = wordsArray ? wordsArray.length : 0;

    // 2. Theme-related keywords (lexical analysis simulation)
    let keywords = {
        love: ["love", "heart", "kiss", "warm", "care"],
        friendship: ["friend", "together", "trust", "laugh", "support"],
        nature: ["tree", "wind", "river", "earth", "sky"],
        sadness: ["pain", "tears", "gray", "lonely", "broken"],
        hope: ["hope", "light", "dream", "future", "rise"],
        time: ["time", "moment", "flow", "memory", "fade"]
    };

    let text = poem.toLowerCase();

    let keywordCount = 0;

    for (let i = 0; i < keywords[theme].length; i++) {
        let word = keywords[theme][i];
        let matches = text.match(new RegExp(word, "g"));
        if (matches) {
            keywordCount += matches.length;
        }
    }

    // 📌 OUTPUT
    document.getElementById("output").innerHTML =
        "📜 Your Poem:\n\n" + poem +
        "\n\n---\n" +
        "🧠 Word Count: " + wordCount +
        "\n🔍 Theme Keyword Score: " + keywordCount +
        "\n🤖 AI Mode: Rule-based Generative Simulation";
}