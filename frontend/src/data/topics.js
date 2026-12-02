import kneadingTopic from '../assets/kneading-topic.png'
import zoomiesCat from '../assets/zoomies-cat.png'
import catScratching from '../assets/scratching-cat.png'
import tailLanguageCat from '../assets/tail-language-cat.png'
import catEarsAndEyes from '../assets/ears-and-eyes-cat.png'
import catPurringAndMeowing from '../assets/purring-and-meowing-cat.png'
import howCatsSeeTheWorld from '../assets/how-cats-see-the-world.png'
import remarkableWhiskersCat from '../assets/remarkable-whiskers-cat.png'
import howCatsBuildTrust from '../assets/how-cats-build-trust.png'
import catsShowAffection from '../assets/how-cats-show-affection.png'
import catSleeping from '../assets/why-cats-sleep-so-much.png'
import catPlaying from '../assets/why-play-matters-to-cats.png'

export const topics = {
    'the-science-behind-kneading': {
        category: 'Cat Behaviour',
        title: 'The science behind kneading',
        image: kneadingTopic,
        imageAlt: 'An orange tabby cat kneading a sage-green cushion',
        introduction:
            'Ever wondered why cats rhythmically push their paws against soft surfaces? This familiar behaviour has some fascinating explanations.',

        article: [
            {
                heading: 'Why do cats knead?',
                paragraphs: [
                    'Cats often knead by rhythmically pressing their paws against soft surfaces. While it might look like a simple habit, this behaviour has roots in kittenhood and can continue throughout a cat’s life.',
                ],
            },
            {
                heading: 'A behaviour that begins in kittenhood',
                paragraphs: [
                    'Kittens knead their mother’s belly while nursing. The gentle pushing movement helps stimulate milk flow. Many cats carry this comforting behaviour into adulthood.',
                ],
            },
        ],

        funFact:
            'Cats have scent glands in their paws, so kneading may also help them leave their scent behind.',

        relatedTopics: [
            'Why cats scratch',
            'The mystery of zoomies',
            'Why cats sleep so much',
        ],
    },

    'the-mystery-of-zoomies': {
        category: 'Cat Behaviour',
        title: 'The mystery of zoomies',
        image: zoomiesCat,
        imageAlt: 'A playful black-and-white cat leaping through the air',
        introduction:
            'One moment your cat is peacefully relaxing, and the next they’re racing around the house like a tiny whirlwind. But what causes these sudden bursts of energy?',

        article: [
            {
                heading: 'What are the zoomies?',
                paragraphs: [
                    'Zoomies are sudden bursts of energy that send cats running, jumping and darting around with surprising enthusiasm. You might see your cat sprint through the living room, race up the stairs or perform an unexpected lap around the furniture.',
                    'Although the behaviour can look a little chaotic, these energetic episodes are usually a normal part of feline life.',
                ],
            },
            {
                heading: 'Why do cats get the zoomies?',
                paragraphs: [
                    'Cats spend a lot of time resting, but they are natural hunters with instincts that encourage short bursts of intense activity. Zoomies can be a way to release built-up energy and satisfy their natural urge to chase, pounce and play.',
                    'Some cats also get the zoomies after using the litter box or during the evening, when their activity patterns may make them more energetic.',
                ],
            },
            {
                heading: 'When should you be concerned?',
                paragraphs: [
                    'Most zoomies are nothing to worry about. However, if sudden bursts of activity come with signs of distress, disorientation or unusual behaviour, it is worth checking with a veterinarian.',
                    'Otherwise, make sure your cat has enough opportunities for play, exercise and exploration throughout the day.',
                ],
            },
        ],

        funFact:
            'Cats are naturally most active around dawn and dusk, which helps explain why some cats seem to save their wildest zoomies for inconvenient hours!',

        relatedTopics: [
            'The science behind kneading',
            'Why cats scratch',
            'Why play matters to cats',
        ],
    },

    'why-cats-scratch': {
        category: 'Cat Behaviour',
        title: 'Why cats scratch',
        image: catScratching,
        imgAlt: 'A grey tabby cat stretching up and scratching a rounded beige vertical panel with both front paws.',
        introduction:
            'A favourite sofa, a scratching post or the corner of a rug — cats seem to find plenty of places to put their claws to work. But scratching is about much more than keeping their claws sharp.',

        article: [
            {
                heading: 'A natural feline instinct',
                paragraphs: [
                    'Scratching is a completely natural behaviour for cats. They use it to maintain their claws by helping remove the worn outer layers, revealing the sharper claws underneath.',
                    'It also gives cats a satisfying way to stretch their bodies, extend their legs and work their muscles.',
                ],
            },
            {
                heading: 'More than just claw care',
                paragraphs: [
                    'Cats have scent glands in their paws. When they scratch a surface, they leave behind scent as well as visible marks. This helps them communicate and mark familiar areas in their surroundings.',
                    'Scratching can also be a way for cats to release energy, express excitement or simply enjoy a good stretch.',
                ],
            },
            {
                heading: 'Encouraging good scratching habits',
                paragraphs: [
                    'Since scratching is a natural need, the goal is not to stop it but to provide suitable places for it. Scratching posts, sturdy boards and different textures can give cats appealing alternatives to furniture.',
                    'Placing scratching surfaces near favourite resting spots or areas where your cat already likes to scratch can help encourage their use.',
                ],
            },
        ],

        funFact:
            'Cats often scratch shortly after waking up. It is a convenient way to stretch their muscles and get ready for the day!',

        relatedTopics: [
            'The science behind kneading',
            'The mystery of zoomies',
            'Why play matters to cats',
        ],
    },

    'understanding-tail-language': {
        category: 'Cat Communication',
        title: 'Understanding tail language',
        image: tailLanguageCat,
        imageAlt: 'A warm brown tabby cat sitting with its tail raised and gently curved',
        introduction:
            'A cat’s tail can tell us a lot about how they are feeling. From an upright greeting to a gentle swish, every movement offers a little clue about what might be going on in that furry mind.',

        article: [
            {
                heading: 'A tail full of signals',
                paragraphs: [
                    'Cats use their tails to communicate with other cats and with people. The position and movement of a tail can offer clues about a cat’s mood, confidence and intentions.',
                    'Learning to recognise these signals can help us understand our feline companions a little better.',
                ],
            },
            {
                heading: 'What different tail positions mean',
                paragraphs: [
                    'A tail held upright, sometimes with a softly curved tip, often signals a friendly greeting. It can mean your cat is feeling comfortable and confident.',
                    'A low or tucked tail may suggest that a cat feels uncertain, frightened or uncomfortable. A puffed-up tail, on the other hand, is often a sign of fear or surprise.',
                    'A gently swishing tail can indicate interest or concentration, while quick, forceful flicks may suggest irritation or frustration.',
                ],
            },
            {
                heading: 'Look at the whole picture',
                paragraphs: [
                    'A cat’s tail is only one part of their body language. Their ears, eyes, posture and the situation around them all help tell the full story.',
                    'For example, a moving tail does not always mean a cat wants to play or be petted. Giving them space when they seem uncomfortable is a good way to respect their signals.',
                ],
            },
        ],

        funFact:
            'Some cats wrap their tails around their favourite humans or other cats as a friendly gesture. Think of it as a little feline hug!',

        relatedTopics: [
            'What cat ears and eyes tell us',
            'Why cats purr and meow',
            'How cats build trust',
        ],
    },

    'what-cat-ears-and-eyes-tell-us': {
        category: 'Cat Communication',
        title: 'What cat ears and eyes tell us',
        image: catEarsAndEyes,
        imgAlt: 'A black cat with muted green eyes, one ear turned slightly sideways and the other facing forward attentively.',
        introduction:
            'A flick of an ear, a slow blink or a pair of wide eyes — cats communicate in many subtle ways. Their ears and eyes can offer fascinating clues about how they are feeling.',

        article: [
            {
                heading: 'Listening with their ears',
                paragraphs: [
                    'A cat’s ears are wonderfully expressive. Their position and movement can help us understand where a cat’s attention is focused and how they might be feeling.',
                    'Ears pointing forward often suggest interest or curiosity, while ears turned sideways or flattened against the head can indicate discomfort, fear or irritation.',
                ],
            },
            {
                heading: 'The language of cat eyes',
                paragraphs: [
                    'A cat’s eyes can reveal a lot about their mood. Soft, relaxed eyes often suggest that a cat feels comfortable, while wide-open eyes can indicate alertness, excitement or fear depending on the situation.',
                    'Slow blinking is another lovely feline signal. When a cat gently closes and opens their eyes while looking at you, it can be a sign of trust and relaxation.',
                ],
            },
            {
                heading: 'Understanding the bigger picture',
                paragraphs: [
                    'Just like tail movements, ear and eye signals are best understood together with the rest of a cat’s body language.',
                    'A cat with forward-facing ears and relaxed eyes may be happily curious, while flattened ears combined with wide eyes and a tense posture can suggest that they feel threatened. Giving them space when they seem uncomfortable helps them feel safe.',
                ],
            },
        ],

        funFact:
            'Cats have a special reflective layer behind their retinas that helps them see in low light. It is also what makes their eyes appear to glow in the dark!',

        relatedTopics: [
            'Understanding tail language',
            'Why cats purr and meow',
            'How cats show affection',
        ],
    },


    'why-cats-purr-and-meow': {
        category: 'Cat Communication',
        title: 'Why cats purr and meow',
        image: catPurringAndMeowing,
        imgAlt: 'A fluffy blue-grey tabby cat with golden-yellow eyes, looking content while gently opening its mouth to meow.',
        introduction: 'A gentle rumble, a cheerful greeting or a persistent little meow — cats have plenty of ways to make themselves heard. But what are they trying to tell us?',

        article: [
            {
                heading: 'The meaning behind a purr',
                paragraphs: [
                    'Purring is one of the sounds most closely associated with cats. They often purr when they feel relaxed and content, such as when they are curled up somewhere cosy or enjoying a gentle stroke.',
                    'However, purring does not always mean a cat is happy. Cats may also purr when they feel stressed, uncomfortable or unwell. It can be a way of soothing themselves in different situations.',
                ],
            },
            {
                heading: 'Why cats meow',
                paragraphs: [
                    'Cats use meowing in many different ways, but adult cats rarely meow to communicate with other cats. Instead, they often use these familiar sounds to get our attention.',
                    'A meow might be a greeting, a request for food, or simply a way of asking for a little company. Over time, cats can even develop different meows for communicating with the people they know best.',
                ],
            },
            {
                heading: 'Learning to listen',
                paragraphs: [
                    'Every cat has their own way of communicating. Some are naturally chatty, while others prefer quieter sounds or rely more on body language.',
                    'Paying attention to the situation, your cat’s body language and the sounds they make can help you understand what they might be trying to say.',
                ],
            },
        ],

        funFact: 'Cats can recognise their owner’s voice and may respond differently to it, even if they sometimes choose to ignore it!',

        relatedTopics: [
            'Understanding tail language',
            'What cat ears and eyes tell us',
            'How cats build trust',
        ],
    },


    'how-cats-see-the-world': {
        category: 'Feline Senses',
        title: 'How cats see the world',
        image: howCatsSeeTheWorld,
        imgAlt: 'A warm cream-coloured cat with subtle caramel patches lying comfortably and looking slightly upwards with soft blue eyes.',
        introduction: 'Cats experience the world differently from us. Their eyes are specially adapted for spotting movement and seeing in low light, giving them a fascinating view of their surroundings.',

        article: [
            {
                heading: 'Seeing in low light',
                paragraphs: [
                    'Cats are well known for their ability to move around in dim light. Their eyes are designed to make the most of available light, which helps them see when the world is getting dark.',
                    'Behind the retina, cats have a reflective layer called the tapetum lucidum. It reflects light back through the retina, giving the eye another chance to detect it. This is also what makes cats’ eyes appear to glow when light shines on them in the dark.',
                ],
            },
            {
                heading: 'A different kind of vision',
                paragraphs: [
                    'Cats do not see colours in quite the same way humans do. They have fewer types of colour-detecting cone cells, which means their colour vision is more limited. Blues and yellows are thought to be easier for them to distinguish than reds and greens.',
                    'Their vision is also adapted for detecting movement. Even a tiny movement across the room can catch a cat’s attention, especially when it resembles the movement of potential prey.',
                ],
            },
            {
                heading: 'Built for a hunter',
                paragraphs: [
                    'A cat’s eyes face forward, giving them overlapping fields of vision. This helps them judge distances when watching, chasing and pouncing on moving objects.',
                    'Although cats are excellent at spotting movement, they do not see every detail as sharply as humans do. Their eyesight is one part of a remarkable set of senses that helps them navigate and explore their surroundings.',
                ],
            },
        ],

        funFact: 'Cats have a wider field of view than humans — around 200 degrees compared with our approximately 180 degrees!',

        relatedTopics: [
            'The remarkable power of whiskers',
            'Understanding tail language',
            'Why cats play',
        ],
    },


    'the-remarkable-power-of-whiskers': {
        category: 'Feline Senses',
        title: 'The remarkable power of whiskers',
        image: remarkableWhiskersCat,
        imgAlt: 'A fluffy white cat with subtle grey markings and pale golden eyes, sitting and looking upwards with long, prominent whiskers.',
        introduction: 'Those long, delicate whiskers are more than just a charming feline feature. They are highly sensitive tools that help cats explore their surroundings, sense movement and navigate the world around them.',

        article: [
            {
                heading: 'More than ordinary hairs',
                paragraphs: [
                    'A cat’s whiskers, also known as vibrissae, are much thicker and more deeply rooted than ordinary hairs. Each one sits in a follicle surrounded by sensitive nerve endings that detect even tiny movements.',
                    'This makes whiskers incredibly useful sensory tools. They can pick up subtle vibrations and changes in the air, helping cats gather information about objects and movement nearby.',
                ],
            },
            {
                heading: 'Navigating the world',
                paragraphs: [
                    'Whiskers help cats explore spaces, especially when lighting is poor. They can detect nearby objects and help a cat judge whether there is enough room to move through an area.',
                    'Whiskers also help cats sense the position of objects close to their faces, where their eyesight is less effective. This can be particularly helpful when investigating something up close.',
                ],
            },
            {
                heading: 'A little window into their mood',
                paragraphs: [
                    'The position of a cat’s whiskers can offer clues about how they are feeling. Whiskers pointing forwards may indicate curiosity or excitement, while whiskers pulled back close to the face can be a sign of fear or discomfort.',
                    'Because whiskers are so sensitive, they should never be trimmed. Cats rely on them for important sensory information, and touching or pulling them can be uncomfortable.',
                ],
            },
        ],

        funFact: 'Cats have whiskers not only on their cheeks but also above their eyes, on their chin and on the backs of their front legs!',

        relatedTopics: [
            'How cats see the world',
            'What cat ears and eyes tell us',
            'Why cats scratch',
        ],
    },

    'how-cats-build-trust': {
        category: 'Cats & Humans',
        title: 'How cats build trust',
        image: howCatsBuildTrust,
        imgAlt: 'A fluffy warm brown cat with a cream chest and muzzle, leaning forward to sniff an open palm offered by a seated person wearing a sage green top.',
        introduction: 'Trust between a cat and a human rarely happens overnight. It grows through patience, gentle interactions and the little everyday moments that help a cat feel safe and comfortable.',

        article: [
            {
                heading: 'Trust takes time',
                paragraphs: [
                    'Cats are naturally cautious animals, especially around unfamiliar people and surroundings. Some may approach new people straight away, while others prefer to observe from a safe distance before getting closer.',
                    'Allowing a cat to set the pace is one of the best ways to build a positive relationship. Giving them space and letting them choose when to interact helps them feel more in control.',
                ],
            },
            {
                heading: 'The importance of feeling safe',
                paragraphs: [
                    'A cat is more likely to trust someone when they feel secure in their environment. Quiet resting places, familiar routines and access to food, water and a clean litter box all contribute to that sense of security.',
                    'Avoid forcing contact or picking up a cat that wants to be left alone. Respecting their boundaries shows them that they can feel comfortable around you without worrying about unwanted attention.',
                ],
            },
            {
                heading: 'Small gestures that make a difference',
                paragraphs: [
                    'Gentle interactions can help strengthen the bond between a cat and their human. Speaking softly, offering a hand to sniff and using slow blinks are all ways to communicate without overwhelming them.',
                    'Playtime, treats and predictable daily routines can also help create positive associations. Over time, these small moments can turn into a strong and trusting relationship.',
                ],
            },
        ],

        funFact: 'A slow blink from a cat is often called a feline kiss. Try slowly closing and opening your eyes when your cat looks at you and see if they return the gesture!',

        relatedTopics: [
            'How cats show affection',
            'Understanding tail language',
            'Why cats purr and meow',
        ],
    },

    'how-cats-show-affection': {
        category: 'Cats & Humans',
        title: 'How cats show affection',
        image: catsShowAffection,
        imgAlt: 'A short-haired calico cat with soft green eyes sitting comfortably on a lap and looking up affectionately.',
        introduction: 'Cats may have a reputation for being independent, but they have plenty of ways to show they care. From gentle head bumps to slow blinks, their affection often appears in small, easily missed gestures.',

        article: [
            {
                heading: 'A language of little gestures',
                paragraphs: [
                    'Cats communicate affection in many subtle ways. A gentle head bump, a cheek rub or brushing against your legs can be a friendly greeting and a way of sharing their scent with you.',
                    'Some cats also show affection by following their favourite people from room to room or choosing to settle nearby. Simply wanting to spend time in your company can be a sign of a close bond.',
                ],
            },
            {
                heading: 'The comfort of closeness',
                paragraphs: [
                    'When a cat chooses to curl up beside you, sit on your lap or sleep near you, it often means they feel safe and comfortable. Resting is a vulnerable moment for cats, so choosing to relax around someone can be a meaningful sign of trust.',
                    'Grooming is another social behaviour. A cat that gently licks your hand or hair may be treating you as part of their social group, much as cats groom one another.',
                ],
            },
            {
                heading: 'Every cat has their own way',
                paragraphs: [
                    'Not every cat enjoys cuddles or being picked up. Some prefer to show affection through play, quiet companionship or a friendly greeting at the door.',
                    'Learning what your cat enjoys is part of building a good relationship. Paying attention to their body language and respecting their boundaries helps make those moments together positive for both of you.',
                ],
            },
        ],

        funFact: 'When cats rub their cheeks against you, they leave scent from glands around their face. It is one way they mark familiar people and places as part of their social world!',

        relatedTopics: [
            'How cats build trust',
            'Understanding tail language',
            'Why cats purr and meow',
        ],
    },

    'why-cats-sleep-so-much': {
        category: 'Everyday Cat Life',
        title: 'Why cats sleep so much',
        image: catSleeping,
        imgAlt: 'A mostly white cat with soft grey markings, sleeping peacefully with its front paws stretched out in a warm patch of sunlight.',
        introduction: 'If your cat seems to spend most of the day curled up asleep, you are certainly not alone. Cats are expert nappers, but there are some fascinating reasons behind all those cosy snoozes.',

        article: [
            {
                heading: 'Born to conserve energy',
                paragraphs: [
                    'Cats can sleep for around 12 to 16 hours a day, and some may sleep even longer. This is partly because their bodies are adapted for short bursts of activity rather than constant movement.',
                    'In the wild, hunting requires plenty of energy. Resting between active periods helps cats conserve their strength for when they need it.',
                ],
            },
            {
                heading: 'A natural rhythm',
                paragraphs: [
                    'Cats are often most active around dawn and dusk. This pattern is known as crepuscular behaviour and is linked to the times when many small animals are naturally active.',
                    'Your indoor cat may not need to hunt for dinner, but those instincts are still part of their natural rhythm. This can explain why they suddenly become playful just as you are getting ready for bed!',
                ],
            },
            {
                heading: 'Finding the perfect nap spot',
                paragraphs: [
                    'Cats are particular about where they sleep. They often look for warm, quiet and comfortable places where they can relax without feeling disturbed.',
                    'Some prefer a cosy hiding place, while others choose a sunny windowsill or a favourite spot beside their human. Providing a few comfortable resting places gives your cat the freedom to choose.',
                ],
            },
        ],

        funFact: 'Cats can experience both light and deep sleep. Even when they appear to be dozing, they may still be alert enough to notice sounds and movement around them!',

        relatedTopics: [
            'The mystery of zoomies',
            'Why play matters to cats',
            'How cats show affection',
        ],
    },

    'why-play-matters-to-cats': {
        category: 'Everyday Cat Life',
        title: 'Why play matters to cats',
        image: catPlaying,
        imgAlt: 'A fluffy cream and chocolate-point cat leaping joyfully towards a yellow butterfly toy.',
        introduction: 'A chasing toy, a rolling ball or a mysterious feather — playtime is about much more than entertainment. It gives cats an outlet for their natural instincts and helps keep both their minds and bodies active.',

        article: [
            {
                heading: 'Play brings out the hunter',
                paragraphs: [
                    'Even the most relaxed house cat has natural hunting instincts. Chasing, stalking, pouncing and grabbing are all behaviours that come naturally to cats.',
                    'Interactive toys that move like small animals can give cats a safe way to practise these behaviours. Wand toys, toy mice and lightweight balls can all turn an ordinary afternoon into an exciting little hunting adventure.',
                ],
            },
            {
                heading: 'Keeping body and mind active',
                paragraphs: [
                    'Regular play encourages movement, helping cats stay active and maintain a healthy body. It can be especially valuable for indoor cats, who may have fewer opportunities to explore and exercise naturally.',
                    'Play also provides mental stimulation. Following a moving toy, working out how to reach it or exploring a new puzzle can keep a curious cat engaged and help prevent boredom.',
                ],
            },
            {
                heading: 'Making playtime part of everyday life',
                paragraphs: [
                    'Short, regular play sessions can be more enjoyable than one long session. Let your cat set the pace, and give them opportunities to chase, catch and interact with their toys.',
                    'Rotating toys can help keep things interesting, while puzzle feeders and simple games encourage cats to explore and use their problem-solving skills. Remember to use toys rather than your hands or feet, so play stays fun and safe for everyone.',
                ],
            },
        ],

        funFact: 'Many cats enjoy a little reward after a successful play session. Ending a hunting-style game by letting your cat catch the toy can make playtime especially satisfying!',

        relatedTopics: [
            'The mystery of zoomies',
            'Why cats sleep so much',
            'How cats build trust',
        ],
    },
}