export const products: { [key: string]: any } = {
    "ovomaltine": {
        name: "OVOMALTINE",
        limited: true,
        prices: {
            "8-10": 44.90,  // CHF for 8-10 people (same as Lotus)
            "2-3": 16.90    // CHF for 2-3 people
        },
        description: "Cremiger Käsekuchen mit Ovomaltine Crunchy Cream, obendrauf mit knusprigen Ovo-Stückchen. Limitierte Edition — nur für kurze Zeit.",
        images: ["/ovomaltine1.png", "/ovomaltine2.png"],
        includes: [
            "Ovomaltine-Käsekuchen mit Crunchy Cream",
            "Limitierte Edition — nur für kurze Zeit"
        ],
        ingredients: "Frischkäse (<strong>Milch</strong>), Mascarpone (<strong>Milch</strong>), Zucker, Rahm (<strong>Milch</strong>), Ovomaltine Crunchy Cream (Malzextrakt aus <strong>Gerste</strong>, <strong>Milch</strong>, Molke (<strong>Milch</strong>); kann Spuren von <strong>Schalenfrüchten</strong> enthalten), <strong>Eier</strong>, Butterkekse (<strong>Gluten</strong>, <strong>Milch</strong>), Weizenmehl (<strong>Gluten</strong>), Butter (<strong>Milch</strong>), Salz.",
        frequentlyBought: [
            {
                id: 1,
                name: "SCHOGGI",
                price: 44.90,
                image: "/chocolate1.png"
            },
            {
                id: 2,
                name: "LOTUS",
                price: 44.90,
                image: "/lotus1.png"
            },
            {
                id: 3,
                name: "PISTACHIO",
                price: 49.90,
                image: "/pistacho1.png"
            }
        ]
    },
    "hippo": {
        name: "NOISETTE",
        prices: {
            "8-10": 45.90,  // CHF for 8-10 people
            "2-3": 17.90    // CHF for 2-3 people
        },
        description: "Cremige Haselnuss-Kakao-Creme auf unserem seidigen Käsekuchen.",
        images: ["/hippo1.png", "/hippo2.png"],
        includes: [
            "Haselnuss-Käsekuchen",
            "Handgefertigt nach traditionellem Rezept"
        ],
        ingredients: "Frischkäse (<strong>Milch</strong>), Mascarpone (<strong>Milch</strong>), Zucker, Rahm (<strong>Milch</strong>), Haselnuss-Kakao-Creme (<strong>Schalenfrüchte</strong>, <strong>Milch</strong>, <strong>Soja</strong>), <strong>Eier</strong>, Butterkekse (<strong>Gluten</strong>, <strong>Milch</strong>), Weizenmehl (<strong>Gluten</strong>), Butter (<strong>Milch</strong>), Kakao, Salz.",
        frequentlyBought: [
            {
                id: 1,
                name: "CLASSIC",
                price: 42.90,
                image: "/original1.png"
            },
            {
                id: 2,
                name: "PISTACHIO",
                price: 49.90,
                image: "/pistacho1.png"
            }
        ]
    },
    "pistacho": {
        name: "PISTACHIO",
        prices: {
            "8-10": 49.90,  // CHF for 8-10 people
            "2-3": 19.90    // CHF for 2-3 people
        },
        description: "Wir verwenden reine Pistazienpaste aus Sizilien, sonst nichts. Kein Farbstoff, kein künstliches Aroma. Unser meistverkaufter Kuchen.",
        images: ["/pistacho1.png", "/pistacho2.png"],
        includes: [
            "Pistazienkäsekuchen",
            "Handgefertigt nach traditionellem Rezept"
        ],
        ingredients: "Frischkäse (<strong>Milch</strong>), Mascarpone (<strong>Milch</strong>), Zucker, Rahm (<strong>Milch</strong>), Pistaziencreme (<strong>Schalenfrüchte</strong>, <strong>Milch</strong>), Pistazien (<strong>Schalenfrüchte</strong>), <strong>Eier</strong>, Butterkekse (<strong>Gluten</strong>, <strong>Milch</strong>), Weizenmehl (<strong>Gluten</strong>), Butter (<strong>Milch</strong>), Salz.",
        frequentlyBought: [
            {
                id: 1,
                name: "CLASSIC",
                price: 42.90,
                image: "/original1.png"
            },
            {
                id: 2,
                name: "SCHOGGI",
                price: 44.90,
                image: "/chocolate1.png"
            },
            {
                id: 3,
                name: "NOISETTE",
                price: 45.90,
                image: "/hippo1.png"
            }
        ]
    },
    "lotus": {
        name: "LOTUS",
        prices: {
            "8-10": 44.90,
            "2-3": 16.90
        },
        description: "Die süßeste aus der Kollektion. Karamell, sanfte Gewürze und eine umhüllende Creme, die jeden Bissen in puren Komfort verwandelt.",
        images: ["/lotus1.png", "/lotus2.png"],
        includes: [
            "Lotus Biscoff Käsekuchen",
            "Handgefertigt nach traditionellem Rezept"
        ],
        ingredients: "Frischkäse (<strong>Milch</strong>), Mascarpone (<strong>Milch</strong>), Zucker, Rahm (<strong>Milch</strong>), <strong>Eier</strong>, Karamellgebäck (<strong>Gluten</strong>, <strong>Soja</strong>), Butter (<strong>Milch</strong>), Zimt, Salz.",
        frequentlyBought: [
            {
                id: 1,
                name: "PISTACHIO",
                price: 49.90,
                image: "/pistacho1.png"
            },
            {
                id: 2,
                name: "DULCE DE LECHE",
                price: 45.90,
                image: "/cafe1.png"
            },
            {
                id: 3,
                name: "NOISETTE",
                price: 45.90,
                image: "/hippo1.png"
            }
        ]
    },
    "chocolate": {
        name: "SCHOGGI",
        prices: {
            "8-10": 44.90,
            "2-3": 16.90
        },
        description: "Cremige Schweizer Schokolade mit einem tiefen Geschmack, der umhüllt, ohne zu überwältigen. Eine perfekte Balance zwischen Intensität und Sanftheit.",
        images: ["/chocolate1.png", "/chocolate2.png"],
        includes: [
            "Schokoladen Käsekuchen mit Schweizer Schokolade",
            "Handgefertigt nach traditionellem Rezept"
        ],
        ingredients: "Frischkäse (<strong>Milch</strong>), Mascarpone (<strong>Milch</strong>), Zucker, Rahm (<strong>Milch</strong>), Schokolade (<strong>Milch</strong>, <strong>Soja</strong>), <strong>Eier</strong>, Kakaokekse (<strong>Gluten</strong>, <strong>Milch</strong>), Weizenmehl (<strong>Gluten</strong>), Butter (<strong>Milch</strong>), Kakao, Salz.",
        frequentlyBought: [
            {
                id: 1,
                name: "DULCE DE LECHE",
                price: 45.90,
                image: "/cafe1.png"
            },
            {
                id: 2,
                name: "CLASSIC",
                price: 42.90,
                image: "/original1.png"
            },
            {
                id: 3,
                name: "NOISETTE",
                price: 45.90,
                image: "/hippo1.png"
            }
        ]
    },
    "original": {
        name: "CLASSIC",
        prices: {
            "8-10": 42.90,
            "2-3": 15.90
        },
        description: "Das Rezept, mit dem alles begann. Cremig, seidig und im baskischen Stil gebacken. Pure Emilia-Essenz: einfach, perfekt, unvergesslich.",
        images: ["/original1.png", "/original2.png"],
        includes: [
            "Original Käsekuchen im baskischen Stil",
            "Handgefertigt nach traditionellem Rezept"
        ],
        ingredients: "Käsemischung (<strong>Milch</strong>), Mascarpone (<strong>Milch</strong>), Zucker, Rahm (<strong>Milch</strong>), <strong>Eier</strong>, Butterkekse (<strong>Gluten</strong>, <strong>Milch</strong>), Weizenmehl (<strong>Gluten</strong>), Butter (<strong>Milch</strong>), Salz.",
        frequentlyBought: [
            {
                id: 1,
                name: "PISTACHIO",
                price: 49.90,
                image: "/pistacho1.png"
            },
            {
                id: 2,
                name: "LOTUS",
                price: 44.90,
                image: "/lotus1.png"
            },
            {
                id: 3,
                name: "NOISETTE",
                price: 45.90,
                image: "/hippo1.png"
            }
        ]
    },
    "cafe": {
        name: "DULCE DE LECHE",
        prices: {
            "8-10": 45.90,
            "2-3": 17.40
        },
        description: "Cremiges Dulce de Leche mit zartem Karamell und einer verführerischen Süße. Eine lateinamerikanische Köstlichkeit, die jeden Bissen zu einem unvergesslichen Erlebnis macht.",
        images: ["/cafe1.png", "/cafe2.png"],
        includes: [
            "Dulce de Leche Käsekuchen",
            "Handgefertigt nach traditionellem Rezept"
        ],
        ingredients: "Frischkäse (<strong>Milch</strong>), Mascarpone (<strong>Milch</strong>), Zucker, Rahm (<strong>Milch</strong>), Dulce de Leche (<strong>Milch</strong>), <strong>Eier</strong>, Butterkekse (<strong>Gluten</strong>, <strong>Milch</strong>), Weizenmehl (<strong>Gluten</strong>), Butter (<strong>Milch</strong>), Salz.",
        frequentlyBought: [
            {
                id: 1,
                name: "SCHOGGI",
                price: 44.90,
                image: "/chocolate1.png"
            },
            {
                id: 2,
                name: "PISTACHIO",
                price: 49.90,
                image: "/pistacho1.png"
            },
            {
                id: 3,
                name: "NOISETTE",
                price: 45.90,
                image: "/hippo1.png"
            }
        ]
    }
}
