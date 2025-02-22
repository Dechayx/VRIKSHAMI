const data = [
    {
        plantName: "Snake Plant",
        plantDescription: "A hardy, air-purifying plant perfect for indoors.",
        plantPrice: 25,
        plantImg: "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2019/04/01112000/Amla-Abundance-3.jpg",
        plantSpecifications: {
            category: "Indoor",
            careLevel: "Easy",
            height: "12-24 inches",
            lifeSpan: "5-10 years"
        },
        quantity: 50,
        seller: {
            name: "Green Thumb Nursery",
            address: "123 Garden Street, Cityville",
            contact: 9876543210
        }
    },
    {
        plantName: "Aloe Vera",
        plantDescription: "A succulent plant known for its medicinal properties.",
        plantPrice: 15,
        plantImg: "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/06052746/M1bt-1554972921.jpg",
        plantSpecifications: {
            category: "Succulent",
            careLevel: "Easy",
            height: "8-12 inches",
            lifeSpan: "3-7 years"
        },
        quantity: 30,
        seller: {
            name: "Nature's Best",
            address: "456 Flora Avenue, Plantown",
            contact: 9876543211
        }
    },
    {
        plantName: "Money Plant",
        plantDescription: "A lucky plant known for its air-purifying abilities.",
        plantPrice: 20,
        plantImg: "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/06052903/61Ye-1554973386.jpg",
        plantSpecifications: {
            category: "Climber",
            careLevel: "Medium",
            height: "6-10 feet",
            lifeSpan: "5-15 years"
        },
        quantity: 40,
        seller: {
            name: "Evergreen Plants",
            address: "789 Greenway, Leafyville",
            contact: 9876543212
        }
    },
    {
        plantName: "Tulsi (Holy Basil)",
        plantDescription: "A sacred plant with medicinal properties.",
        plantPrice: 10,
        plantImg: "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/06052856/Mydq-1554973673.jpg",
        plantSpecifications: {
            category: "Herb",
            careLevel: "Easy",
            height: "12-24 inches",
            lifeSpan: "1-2 years"
        },
        quantity: 60,
        seller: {
            name: "Sacred Garden",
            address: "111 Temple Road, Herbsville",
            contact: 9876543213
        }
    },    {
        "plantName": "Jade Plant",
        "plantDescription": "A low-maintenance succulent believed to bring good luck.",
        "plantPrice": 30,
        "plantImg": "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/01081141/tRMp-1554973273-563x300.jpg",
        "plantSpecifications": {
            "category": "Succulent",
            "careLevel": "Easy",
            "height": "12-36 inches",
            "lifeSpan": "10-20 years"
        },
        "seller": {
            "name": "Green Haven Nursery",
            "address": "222 Fortune Street, Succulent City",
            "contact": 9876543214
        },
        "quantity": 50
    },
    {
        "plantName": "Peace Lily",
        "plantDescription": "An elegant indoor plant that helps purify air.",
        "plantPrice": 35,
        "plantImg": "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/06052846/Nd0J-1554973582.jpg",
        "plantSpecifications": {
            "category": "Indoor",
            "careLevel": "Medium",
            "height": "16-30 inches",
            "lifeSpan": "3-5 years"
        },
        "seller": {
            "name": "Indoor Bloomers",
            "address": "333 Serenity Lane, Indoor Haven",
            "contact": 9876543215
        },
        "quantity": 30
    },
    {
        "plantName": "Areca Palm",
        "plantDescription": "A beautiful palm that enhances indoor aesthetics.",
        "plantPrice": 50,
        "plantImg": "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/06052822/wNG8-1554973951-563x300.jpg",
        "plantSpecifications": {
            "category": "Indoor",
            "careLevel": "Medium",
            "height": "4-7 feet",
            "lifeSpan": "7-10 years"
        },
        "seller": {
            "name": "Palm Paradise",
            "address": "444 Oasis Avenue, Palm Grove",
            "contact": 9876543216
        },
        "quantity": 20
    },
    {
        "plantName": "Rose Plant",
        "plantDescription": "A fragrant flowering plant available in multiple colors.",
        "plantPrice": 40,
        "plantImg": "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/02072111/Crnx-1722583269.jpg",
        "plantSpecifications": {
            "category": "Flowering",
            "careLevel": "Medium",
            "height": "1-3 feet",
            "lifeSpan": "5-7 years"
        },
        "seller": {
            "name": "Blossom Street Nursery",
            "address": "555 Blossom Street, Flower Town",
            "contact": 9876543217
        },
        "quantity": 40
    },{
        "plantName": "Chrysanthemum",
        "plantDescription": "A vibrant flowering plant used in decor.",
        "plantPrice": 32,
        "plantImg": "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/02063213/wCWa-1722580327.png",
        "plantSpecifications": {
            "category": "Flowering",
            "careLevel": "Medium",
            "height": "1-3 feet",
            "lifeSpan": "2-5 years"
        },
        "seller": {
            "name": "Floral Garden",
            "address": "100 Bloom Circle, Floral Garden",
            "contact": 9876543222
        },
        "quantity": 25
    },
    {
        "plantName": "Pothos",
        "plantDescription": "A hardy trailing plant that thrives in low light.",
        "plantPrice": 17,
        "plantImg": "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/02063213/wCWa-1722580327.png",
        "plantSpecifications": {
            "category": "Indoor",
            "careLevel": "Easy",
            "height": "6-10 feet",
            "lifeSpan": "5-10 years"
        },
        "seller": {
            "name": "Vine Valley Nursery",
            "address": "111 Hanging Garden, Vine Valley",
            "contact": 9876543223
        },
        "quantity": 40
    },
        {
            "plantName": "Lavender",
            "plantDescription": "A fragrant herb known for its calming properties.",
            "plantPrice": 28,
            "plantImg": "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/06052729/GfVx-1554973866.jpg",
            "plantSpecifications": {
                "category": "Herb",
                "careLevel": "Medium",
                "height": "12-24 inches",
                "lifeSpan": "5-10 years"
            },
            "seller": {
                "name": "Herb Town Nursery",
                "address": "888 Scent Lane, Herb Town",
                "contact": 9876543220
            },
            "quantity": 30
        },
        {
            "plantName": "Orchid",
            "plantDescription": "An exotic flowering plant requiring careful maintenance.",
            "plantPrice": 60,
            "plantImg": "https://d1xls0wlmfol3j.cloudfront.net/wp-content/uploads/2024/08/02063213/wCWa-1722580327.png",
            "plantSpecifications": {
                "category": "Flowering",
                "careLevel": "Difficult",
                "height": "12-36 inches",
                "lifeSpan": "10-15 years"
            },
            "seller": {
                "name": "Orchid Paradise",
                "address": "999 Bloom Street, Orchid Paradise",
                "contact": 9876543221
            },
            "quantity": 15
        }

    
];

module.exports = data;