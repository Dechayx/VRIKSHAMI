const ngoData = [
    {
        ngoId: 'pict-nss',
        name: 'Pict NSS',
        logo: '/images/pict nss.png',
        description: 'Dedicated to reforestation and community involvement in ecological preservation. They focus on planting native tree species to restore local ecosystems and engage students and community members in environmental stewardship through various programs and workshops. Your adoption helps them expand their efforts and make a greater impact.',
        adoptionPrice: 175.00,
        stats: [
            { label: 'Trees Planted', value: '5,000+' },
            { label: 'Hectares Restored', value: '100+' },
            { label: 'Volunteers Involved', value: '2,000+' },
        ],
        trustLink: 'https://nsspict.netlify.app/'
    },
    {
        ngoId: 'antarman-social-welfare',
        name: 'Antarman Social Welfare',
        logo: '/images/Antarman-Social-Welfare-Foundation-1-e1732895518117.webp',
        description: 'Protecting forests and biodiversity through sustainable practices and community partnerships. They work closely with local communities to protect existing forests, promote biodiversity, and implement sustainable agricultural techniques to reduce deforestation and enhance ecosystem health.',
        adoptionPrice: 150.00,
        stats: [
            { label: 'Trees Protected', value: '3,000+' },
            { label: 'Species Saved', value: '50+' },
            { label: 'Communities Impacted', value: '500+' },
        ],
        trustLink: 'https://antarman.org/'
    },
    {
        ngoId: 'divine-winspire-foundation',
        name: 'Divine Winspire Foundation',
        logo: '/images/cropped-Divine-winspire-logo.png',
        description: 'Committed to environmental education and empowering future generations to value nature. They conduct educational programs in schools and communities, organize nature camps, and create learning resources to foster environmental awareness and inspire action towards conservation among young people.',
        adoptionPrice: 200.00,
        stats: [
            { label: 'Workshops Conducted', value: '200+' },
            { label: 'Students Educated', value: '10,000+' },
            { label: 'Events Organized', value: '50+' },
        ],
        trustLink: 'https://divinewinspire.com/'
    },
    {
        ngoId: 'lifeisgiving-foundation',
        name: 'LifeIsGiving Foundation',
        logo: '/images/lifeisgiving.png',
        description: 'Leading conservation efforts with innovative strategies and widespread community mobilization. They focus on large-scale tree plantation drives, promote water conservation methods, and advocate for policy changes to support environmental protection and sustainable development at a national level.',
        adoptionPrice: 180.00,
        stats: [
            { label: 'Conservation Projects', value: '75+' },
            { label: 'Community Members Engaged', value: '5,000+' },
            { label: 'Innovative Strategies', value: 'Multiple' },
        ],
        trustLink: 'https://www.lifeisgiving.indianck.com/'
    },
    {
        ngoId: 'bandhu-foundation',
        name: 'Bandhu Foundation',
        logo: '/images/bandhufoundation.png',
        description: 'Creating lasting impact by restoring ecosystems and fostering environmental responsibility in all. They undertake comprehensive ecosystem restoration projects, focusing on biodiversity conservation, soil health improvement, and promoting sustainable livelihoods for communities dependent on natural resources.',
        adoptionPrice: 165.00,
        stats: [
            { label: 'Ecosystems Restored', value: '50+' },
            { label: 'Tons of Waste Reduced', value: '200+' },
            { label: 'Years of Impact', value: '10+' },
        ],
        trustLink: 'https://bandhudonation.com/'
    },
    {
        ngoId: 'ssnssb-foundation',
        name: 'S.S.N.S.S.B',
        logo: '/images/Sulochna_smriti-1.png',
        description: 'Focusing on long-term sustainability and working hand-in-hand with local communities for change. They prioritize building community resilience through sustainable agriculture, water management, and forest conservation, ensuring long-term ecological and social benefits.',
        adoptionPrice: 195.00,
        stats: [
            { label: 'Sustainable Initiatives', value: 'Ongoing' },
            { label: 'Local Communities Partnered', value: '30+' },
            { label: 'Years of Service', value: '15+' },
        ],
        trustLink: 'https://www.ssnssbngo.org.in/'
    },
    // --- ADDED NGOS BELOW ---
    {
        ngoId: 'green-hands-india',
        name: 'Green Hands India',
        logo: '/images/green-hands-india.png', // Placeholder - you'll need to add actual logo
        description: 'Empowering rural communities through agroforestry and sustainable agriculture. Focuses on empowering farmers through sustainable agriculture and agroforestry projects to improve livelihoods and restore degraded lands.',
        adoptionPrice: 160.00,
        stats: [
            { label: 'Farmers Trained', value: '2,500+' },
            { label: 'Agroforestry Projects', value: '40+' },
            { label: 'Acres Improved', value: '600+' },
        ],
        trustLink: 'https://www.greenhandsindia.org/' // Replace with actual website
    },
    {
        ngoId: 'eco-roots-foundation',
        name: 'Eco Roots Foundation',
        logo: '/images/eco-roots-foundation.png', // Placeholder - you'll need to add actual logo
        description: 'Dedicated to urban greening and environmental awareness in cities. Works on creating urban forests, green spaces in cities, and conducts awareness campaigns to promote eco-friendly urban living.',
        adoptionPrice: 190.00,
        stats: [
            { label: 'Urban Forests Created', value: '15+' },
            { label: 'Awareness Campaigns', value: '100+' },
            { label: 'City Residents Impacted', value: '15,000+' },
        ],
        trustLink: 'https://www.ecorootsfoundation.org/' // Replace with actual website
    },
    {
        ngoId: 'bharat-nature-conservancy',
        name: 'Bharat Nature Conservancy',
        logo: '/images/bharat-nature-conservancy.png', // Placeholder - you'll need to add actual logo
        description: 'Focusing on biodiversity hotspots and endangered species protection across India. Implements conservation programs in biodiversity-rich areas to protect endangered species and their habitats.',
        adoptionPrice: 220.00,
        stats: [
            { label: 'Endangered Species Projects', value: '20+' },
            { label: 'Biodiversity Zones Protected', value: '7+' },
            { label: 'Researchers Involved', value: '100+' },
        ],
        trustLink: 'https://www.bharatnatureconservancy.org/' // Replace with actual website
    },
    {
        ngoId: 'prithvi-rakshak-trust',
        name: 'Prithvi Rakshak Trust',
        logo: '/images/prithvi-rakshak-trust.png', // Placeholder - you'll need to add actual logo
        description: 'Committed to soil conservation and sustainable land management practices. Works on projects promoting soil health, preventing soil erosion, and implementing sustainable land use methods in agriculture.',
        adoptionPrice: 170.00,
        stats: [
            { label: 'Soil Conservation Projects', value: '30+' },
            { label: 'Land Area Improved', value: '800+' },
            { label: 'Farmers Benefited', value: '1,200+' },
        ],
        trustLink: 'https://www.prithvirakshaktrust.org/' // Replace with actual website
    },
    {
        ngoId: 'vanrai-ecosolutions',
        name: 'Vanrai Ecosolutions',
        logo: '/images/vanrai-ecosolutions.png', // Placeholder - you'll need to add actual logo
        description: 'Specializing in ecological restoration of degraded forests and wastelands. Undertakes large-scale restoration projects using native species to revive degraded ecosystems and create thriving forests.',
        adoptionPrice: 185.00,
        stats: [
            { label: 'Hectares Restored', value: '500+' },
            { label: 'Native Species Planted', value: '10,000+' },
            { label: 'Wasteland Projects', value: '25+' },
        ],
        trustLink: 'https://www.vanraiecosolutions.org/' // Replace with actual website
    },
    {
        ngoId: 'nature-first-initiative',
        name: 'Nature First Initiative',
        logo: '/images/nature-first-initiative.png', // Placeholder - you'll need to add actual logo
        description: 'Promoting environmental awareness and conservation through community-based programs. Focuses on engaging local communities in conservation efforts through education, workshops, and sustainable livelihood programs.',
        adoptionPrice: 155.00,
        stats: [
            { label: 'Community Programs', value: '60+' },
            { label: 'Participants Engaged', value: '8,000+' },
            { label: 'Villages Involved', value: '40+' },
        ],
        trustLink: 'https://www.naturefirstinitiative.org/' // Replace with actual website
    },
    {
        ngoId: 'himalayan-green-foundation',
        name: 'Himalayan Green Foundation',
        logo: '/images/himalayan-green-foundation.png', // Placeholder - you'll need to add actual logo
        description: 'Focused on conservation and sustainable development in the Himalayan region. Works to protect Himalayan ecosystems, promote sustainable tourism, and support local communities in high-altitude regions.',
        adoptionPrice: 210.00,
        stats: [
            { label: 'Himalayan Projects', value: '18+' },
            { label: 'High-Altitude Areas', value: '5+' },
            { label: 'Community Partnerships', value: '25+' },
        ],
        trustLink: 'https://www.himalayangreenfoundation.org/' // Replace with actual website
    },
    {
        ngoId: 'indian-wildlife-trust',
        name: 'Indian Wildlife Trust',
        logo: '/images/indian-wildlife-trust.png', // Placeholder - you'll need to add actual logo
        description: 'Dedicated to wildlife conservation and habitat preservation across India. Implements wildlife protection projects, anti-poaching initiatives, and habitat restoration for endangered species.',
        adoptionPrice: 230.00,
        stats: [
            { label: 'Wildlife Projects', value: '35+' },
            { label: 'Species Protected', value: '80+' },
            { label: 'Anti-Poaching Units', value: '10+' },
        ],
        trustLink: 'https://www.indianwildlifetrust.org/' // Replace with actual website
    },
    {
        ngoId: 'water-for-life-mission',
        name: 'Water for Life Mission',
        logo: '/images/water-for-life-mission.png', // Placeholder - you'll need to add actual logo
        description: 'Working on water conservation and sustainable water management solutions in water-stressed regions. Focuses on rainwater harvesting, watershed development, and efficient irrigation techniques to improve water availability.',
        adoptionPrice: 175.00,
        stats: [
            { label: 'Water Conservation Projects', value: '45+' },
            { label: 'Villages Benefited', value: '200+' },
            { label: 'Water Capacity Increased', value: '30 Million Liters+' },
        ],
        trustLink: 'https://www.waterforlifemission.org/' // Replace with actual website
    },
    {
        ngoId: 'bhoomi-conservation-society',
        name: 'Bhoomi Conservation Society',
        logo: '/images/bhoomi-conservation-society.png', // Placeholder - you'll need to add actual logo
        description: 'Promoting organic farming and sustainable agricultural practices. Encourages farmers to adopt organic methods, reduce chemical use, and improve soil fertility for long-term sustainability.',
        adoptionPrice: 165.00,
        stats: [
            { label: 'Organic Farming Initiatives', value: '55+' },
            { label: 'Farmers Trained in Organic Methods', value: '3,000+' },
            { label: 'Organic Farms Supported', value: '150+' },
        ],
        trustLink: 'https://www.bhoomiconservationsociety.org/' // Replace with actual website
    },
    {
        ngoId: 'rural-ecology-program',
        name: 'Rural Ecology Program',
        logo: '/images/rural-ecology-program.png', // Placeholder - you'll need to add actual logo
        description: 'Focused on improving rural ecology through integrated environmental and livelihood solutions. Works on waste management, renewable energy adoption, and sustainable agriculture in rural areas.',
        adoptionPrice: 180.00,
        stats: [
            { label: 'Rural Projects', value: '70+' },
            { label: 'Villages Transformed', value: '50+' },
            { label: 'Eco-Livelihood Initiatives', value: '25+' },
        ],
        trustLink: 'https://www.ruralecologyprogram.org/' // Replace with actual website
    },
    {
        ngoId: 'srishti-environment-trust',
        name: 'Srishti Environment Trust',
        logo: '/images/srishti-environment-trust.png', // Placeholder - you'll need to add actual logo
        description: 'Committed to plastic waste reduction and promoting circular economy solutions. Engages in plastic recycling projects, waste collection drives, and advocates for policies to reduce plastic pollution.',
        adoptionPrice: 195.00,
        stats: [
            { label: 'Plastic Recycling Projects', value: '65+' },
            { label: 'Tons of Plastic Recycled', value: '500+' },
            { label: 'Waste Collection Drives', value: '200+' },
        ],
        trustLink: 'https://www.srishtienvironmenttrust.org/' // Replace with actual website
    },
    {
        ngoId: 'coastal-conservation-mission',
        name: 'Coastal Conservation Mission',
        logo: '/images/coastal-conservation-mission.png', // Placeholder - you'll need to add actual logo
        description: 'Dedicated to protecting coastal ecosystems and marine biodiversity. Works on mangrove conservation, beach clean-ups, and programs to protect marine life along the Indian coast.',
        adoptionPrice: 205.00,
        stats: [
            { label: 'Coastal Projects', value: '85+' },
            { label: 'Mangroves Protected', value: '100+ Hectares' },
            { label: 'Beach Clean-Ups', value: '300+' },
        ],
        trustLink: 'https://www.coastalconservationmission.org/' // Replace with actual website
    },
    {
        ngoId: 'tree-plantation-drive-india',
        name: 'Tree Plantation Drive India',
        logo: '/images/tree-plantation-drive-india.png', // Placeholder - you'll need to add actual logo
        description: 'Organizes massive tree plantation drives across India involving volunteers and communities. Focuses on large-scale afforestation projects to increase green cover and combat climate change.',
        adoptionPrice: 150.00,
        stats: [
            { label: 'Massive Tree Drives', value: '90+' },
            { label: 'Volunteers Mobilized', value: '20,000+' },
            { label: 'Trees Planted (Drives)', value: '1 Million+' },
        ],
        trustLink: 'https://www.treeplantationdriveindia.org/' // Replace with actual website
    },
    {
        ngoId: 'eco-brigade-india',
        name: 'Eco Brigade India',
        logo: '/images/eco-brigade-india.png', // Placeholder - you'll need to add actual logo
        description: 'Engaging youth in environmental action through eco-clubs and conservation projects. Establishes eco-clubs in schools and colleges, organizing workshops, and hands-on environmental activities for young people.',
        adoptionPrice: 160.00,
        stats: [
            { label: 'Eco-Clubs Established', value: '100+' },
            { label: 'Youth Engaged', value: '15,000+' },
            { label: 'Conservation Activities', value: '400+' },
        ],
        trustLink: 'https://www.ecobrigadeindia.org/' // Replace with actual website
    },
    {
        ngoId: 'forest-revival-mission',
        name: 'Forest Revival Mission',
        logo: '/images/forest-revival-mission.png', // Placeholder - you'll need to add actual logo
        description: 'Committed to reviving and protecting natural forests across various regions. Implements forest protection projects, combats illegal logging, and undertakes forest regeneration efforts.',
        adoptionPrice: 215.00,
        stats: [
            { label: 'Forest Protection Projects', value: '75+' },
            { label: 'Forest Area Under Protection', value: '50,000+ Hectares' },
            { label: 'Reforestation Areas', value: '60+ Sites' },
        ],
        trustLink: 'https://www.forestrevivalmission.org/' // Replace with actual website
    }
];

module.exports = ngoData;