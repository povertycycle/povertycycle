interface Journal {
    heading: string;
    flavorText: string;
    description: string[];
}

export const JOURNALS: Record<string, Journal> = {
    Introduction: {
        heading: "Arts & Music",
        flavorText: "To understand the work of an art is to fully live.",
        description: [
            "My journey started off with the classics--Star Wars, Jurassic Park, Terminator, and many more--not exactly old though gold nonetheless; those enjoyments were however shallow and unappreciative.",
            "But after years of exposure to more and more hidden gems, my curiosity then bloomed: to understand the intricacies behind such celebrated works.",
            "It is amazing to know that there are countless world of imagination out there waiting to be explored, for I cannot wait to uncover these marvels.",
            "I believe it then: to truly appreciate their endless beauty, is to really be alive.",
        ],
    },
    Website: {
        heading: "Software Engineer - Minor in Maths",
        flavorText:
            "How long it takes does not matter; what matters is the completion.",
        description: [
            "This personal website was designed and developed as a love-letter to the games and cinemas. It incorporates a number of different styles and concepts that would help enriching the user experiences.",
            "Raindrops, bubbles, fishes, and buildings are randomly generated. Controller buttons were made with CSS, while some of the icons were self made with SVGs.",
            "The website utilizes libraries such as psbc.js (PimpTrizkit), js-gradient.ts, and remixicon. Some icons were outsourced from fontawesome, vectorlogo, and other sources.",
        ],
    },
    Skills: {
        heading: "Aspects and Talents",
        flavorText: "Form is temporary, but class is permanent.",
        description: [
            "Science represents the Mind. Programming and engineering skills can be explored and discovered here.",
            "Arts represents the Soul. Music and arts skills can be explored and discovered here.",
            "Recreation represent the Body. Physical sports and video games skills can be explored and discovered here.",
            "Nature represent the Life. General and life skills can be explored and discovered here.",
        ],
    },
    Updates: {
        heading: "Patch Notes History",
        flavorText: "Past mistakes are the best teachers.",
        description: [
            "Version 2.0 (Next Goal):",
            "New design for the website and its contents.",
            "Version 1.6.2 - Current:",
            "New website made with React and NextJS. An improved version of the main menu and a full redesign of the content page.",
            "A new skill, map, inventory, and settings sections, as well as reworked maths for the quadratic equations.",
            "Version 1.0:",
            "Personal website (old) launched using github pages with React.",
        ],
    },
    Future: {
        heading: "Upcoming changes and to-do list",
        flavorText: "Just keep swimming.",
        description: [
            "Design new icons for skills section",
            "Compose background music for the website's ambience",
        ],
    },
};

export const OPTIONS = Object.keys(JOURNALS).concat(
    Array.from({ length: 12 }, (_) => "??????????")
);

export const MISSING = {
    heading: "??????????",
    flavorText: "??????????",
    description: [],
};
