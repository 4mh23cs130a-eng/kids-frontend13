const HERO_NAMES = ['Leo', 'Luna', 'Oliver', 'Mia', 'Felix', 'Zara', 'Toby', 'Bella', 'Jasper', 'Chloe'];
export const STORY_THEMES = [
    'Space Adventure',
    'Magical Forest',
    'Underwater Kingdom',
    'Dinosaur Island',
    'Superpower School',
    'Robot City',
    'Time Travel Quest',
    'Talking Animals Garden',
    'Secret Ice Kingdom',
    'Dragon Flying School',
    'Pirate Treasure Island',
    'Enchanted Castle'
];
export const STORY_MORALS = [
    'Kindness is magic',
    'Teamwork makes the dream work',
    'Honesty is the best policy',
    'Believe in yourself',
    'Sharing is caring',
    'Patience is a virtue',
    'Courage to be different',
    'Never give up',
    'Respect nature',
    'Curiosity leads to discovery'
];
const AGES = ['4', '8', '14'];
export const STORY_LANGUAGES = [
    'English',
    'Hindi',
    'Kannada',
    'Tamil',
    'Telugu',
    'Malayalam',
    'Bengali',
    'Marathi',
    'Gujarati',
    'Punjabi',
    'Urdu',
    'Spanish',
    'French',
    'German',
    'Portuguese',
    'Arabic',
    'Chinese (Simplified)',
    'Japanese'
];

export const getRandomStoryData = () => {
    return {
        name: HERO_NAMES[Math.floor(Math.random() * HERO_NAMES.length)],
        theme: STORY_THEMES[Math.floor(Math.random() * STORY_THEMES.length)],
        moral: STORY_MORALS[Math.floor(Math.random() * STORY_MORALS.length)],
        age: AGES[Math.floor(Math.random() * AGES.length)],
        language: STORY_LANGUAGES[Math.floor(Math.random() * STORY_LANGUAGES.length)]
    };
};
