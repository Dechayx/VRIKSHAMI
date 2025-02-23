const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
const mongoose = require('mongoose');
const ngoData = require('./data/ngo-data');
const Ngo = require('./models/ngoschema'); // Import the Ngo model
const app = express();
const articles = require("./public/js/articles");
const Razorpay = require('razorpay');
const certificateGenerator = require('./certificate-generator');
const { v4: uuidv4 } = require('uuid'); // Import uuid
const Adoption = require('./models/adoptionschema'); // Import the Adoption model
const razorpayInstance = new Razorpay({
    key_id: 'rzp_test_dbSUObAxmftjkG',
    key_secret: 'cxbLTjbtt5DC4OAyd0mv8jwt',
});
const BuySell=require("./models/buy-sell");
const User=require("./models/user");
const port = process.env.PORT || 3000;
const Seller = require("./models/seller");
const bcrypt = require('bcrypt');
const session = require('express-session');
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public"))); // Serve static files from the public directory
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.json());

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/vrikshami');
  
    // use await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test'); if your database has auth enabled
  }
main().then((res)=>{
    console.log(" Monodb connection successful");
}).catch(err => console.log(err));

const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const rateLimit = require('express-rate-limit');
const Groq = require('groq-sdk').default; // Corrected import




app.use(session({
    secret: 'vneobjntrbjotnrbiponfnowqdpOXNVJGVBTI', // Change this to a strong secret key
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set true if using HTTPS
}));


app.get("/", async (req, res) => {
    try {
        const ngos = await Ngo.find();
        const referralCode = req.query.ref;
        if (referralCode) {
            req.session.referral = referralCode; // Store referral code in session
            console.log(`Referral Code Stored in Session: ${referralCode}`);
        }
        // const user = await User.findOne({ user_id: req.session.user_id }).populate('adoptions').populate('plants');
        // if (!user) {
        //     return res.redirect('/login'); // Redirect to login if user is not found
        // }
        
        const totalEntries = await User.countDocuments();

        // Calculate the total money from adoptions and donations
        const allUsers = await User.find().populate('adoptions').populate('plants');
        let totalMoneyAllUsers = 0;
        let totalAdoptionsAllUsers = 0;
        let totalDonateAllUsers = 0;
        allUsers.forEach(user => {
            user.adoptions.forEach(adoption => {
                totalMoneyAllUsers += adoption.adoptionPrice;
                totalAdoptionsAllUsers += 1;
            });
            user.plants.forEach(plant => {
                totalMoneyAllUsers += plant.plantPrice;
                totalDonateAllUsers += 1;
            });
        });

        const totalPlantsAll = totalAdoptionsAllUsers + totalDonateAllUsers;

        // Fetch plants
        const plants = await BuySell.find().limit(3); // Fetch latest 3 plants

        res.render("adoption/index.ejs", {
            ngos,
            totalEntries,
            totalMoneyAllUsers, // Pass the total money to the template
            articles,
            totalPlantsAll,
            plants, // Pass the plants to the template
            cssFile: "home.css"
        });
    } catch (error) {
        console.error("Error fetching NGOs:", error);
        res.status(500).send("Error fetching NGOs");
    }
});

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Setup Multer Storage
const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'plant_images', // Cloudinary folder name
        format: async (req, file) => 'jpeg', // Convert all images to JPEG
        public_id: (req, file) => file.originalname.split('.')[0] // Use file name as public_id
    }
});

const upload = multer({ 
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed!"), false);
        }
    }
});

app.get("/adoption", async (req, res) => {
    

    try {
        
        const ngos= await Ngo.find();
        if(!req.session.user_id){
            return res.redirect('/login');
        }
        res.render('adoption/adoption', {
          ngos,
            cssFile: "adoption.css"
        });
    } catch (error) {
        console.error("Error fetching NGOs:", error);
        res.status(500).send("Error fetching NGOs");
    }
});

app.get('/ngo/:_id', async (req, res) => {
    const ngoId = req.params;
    try {
        const ngo = await Ngo.findById(ngoId); // Fetch NGO by ObjectId from MongoDB
        if(!req.session.user_id){
            return res.redirect('/login');
        }
        if (ngo) {
            res.render('adoption/ngo-detail', { ngo: ngo, title: `${ngo.name} - Tree Adoption Details`, cssFile: "ngo-detail.css" });
        } else {
            res.status(404).send('NGO not found');
        }
    } catch (error) {
        console.error("Error fetching NGO:", error);
        res.status(500).send("Error fetching NGO");
    }
});



app.get('/signup',(req,res)=>{
    res.render('listing/signup',{cssFile: ".css"});
})

app.post('/signup', async (req, res) => {
    try {
        const user_id = uuidv4();
        const { username, password, email } = req.body;
        await User.create({ username, password, email,user_id });
        if (req.session.referral) {
            const referrerId = req.session.referral;
            const referrer = await User.findOne({ user_id: referrerId });

            if (referrer) {
                referrer.badges.push("Referral Bonus") 
                await referrer.save();
                console.log(`Badge added to referrer: ${referrer.username}`);
            }

            req.session.referral = null;
        }
        res.redirect('/login');
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/login',(req,res)=>{
    res.render('listing/login',{cssFile: ".css"});
})

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid credentials" });
        }
        
        req.session.user_id=user.user_id;
        //console.log("Session after login:", req.session);  // Debugging
        res.redirect('/');
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/sell',async(req,res)=>{
    if(!req.session.user_id){
        res.redirect('/login');
    }else{
        try{
            const plant=await BuySell.find({});
            res.render('listing/sell',{plant, cssFile: "sell.css"});
        }catch (error) {
            res.status(500).send('Error fetching listings');
        }
    }
})

app.get('/plantDescription/:_id', async(req, res) => {
    if(!req.session.user_id){
        res.redirect('/login');
    }else{
        try{
            const plant=await BuySell.findById(req.params._id);
            res.render('listing/plantDescription',{plant, cssFile:"plantDescription.css"});
        }catch (error) {
            res.status(500).send('Error fetching listing');
        }
    }
});

app.get('/referal',(req,res)=>{
    const userId=req.session.user_id;
    res.render('listing/referal',{userId,cssFile:"referal.css"});
})

app.get('/addPlant',(req,res)=>{
    try{
        if(!req.session.user_id){
            res.redirect('/login');
        }else{
            console.log("jcbcjb");
            res.render('listing/addPlant',{cssFile:"addPlant.css"});
        }
    }
    catch(err){
        console.log(err);
    }
})


app.post('/addPlant',upload.single("plantImage"),async (req, res) => {
    if(!req.session.user_id){
        res.redirect('/login');
    }else{
        const user_id=req.session.user_id;
        try {
            const plantImage = req.file.path;
            const { plantName, price, address, contact, category, careLevel, height, lifeSpan,plantDescription,quantity } = req.body;

            if (!req.file) {
                return res.status(400).send("Image upload failed. Make sure the correct file is selected.");
            }
            if (!plantName || !price || !address || !contact || !category || !careLevel || !height || !lifeSpan) {
                return res.status(400).send("All fields are required.");
            }
            if (isNaN(price) || price <= 0) {
                return res.status(400).send("Price must be a positive number.");
            }
            if (!/^\d{10}$/.test(contact)) {
                return res.status(400).send("Invalid contact number. Must be 10 digits.");
            }

            // Create new plant entry (without user field)
            const newPlant = await BuySell.create({
                plantName,
                plantDescription,
                plantPrice: price,
                plantImg: plantImage,
                plantSpecifications: {
                    category,
                    careLevel,
                    height,
                    lifeSpan
                },
                quantity,
                seller: {
                    address,
                    contact
                },
                user_id
            }); 

            res.redirect('/sell'); 
        } catch (error) {
            console.error("❌ Error adding plant:", error);
            res.status(500).send("Internal Server Error");
        }
    }
});

app.post("/buy/:_id", async (req, res) => {
    try {
        const { _id } = req.params;

        const plants = await BuySell.findOne({ _id });
        if (!plants) {
            return res.status(404).send("Plant not found");
        }

        const sellerId = plants.seller.seller_id;
        const user_id = req.session.user_id;
        const { plant, price, quantity } = req.body; 
        const amount = price * quantity;


        let seller = await Seller.findOne({ seller_id: sellerId });
        if (seller) {
            seller.buyers.push({ user_id, amount, quantity });
            await seller.save();
        } else {
            await Seller.create({ seller_id: sellerId, buyers: [{ user_id, amount, quantity }] });
        }



        plants.quantity -= quantity;
        console.log(plants.quantity);
        if (plants.quantity <= 0) {
            await BuySell.deleteOne({ _id }); 
            console.log(`Plant ID ${_id} has been removed from the listing.`);
        } else {
            await plants.save(); 
        }

        const userID = req.session.user_id;
            const user = await User
                .findOne({ user_id: userID });
            if (user) {
                user.plants.push(_id);
                await user.save();
            }

        res.redirect(`/confirmation?seller_name=${encodeURIComponent(plants.seller.name)}&seller_contact=${encodeURIComponent(plants.seller.contact)}&seller_address=${encodeURIComponent(plants.seller.address)}&plant=${encodeURIComponent(plant)}&price=${price}&quantity=${quantity}`);
    } catch (err) {
        console.error(err);
        res.status(500).send(err);
    }
});

app.get("/confirmation", async (req, res) => {
    const { seller_name, seller_contact, seller_address,plant, price, quantity } = req.query;

    if (!seller_name || !seller_contact || !plant || !price || !quantity) {
        return res.status(400).send("Missing confirmation details.");
    }

    res.render('listing/confirmation', {
        seller_name, 
        seller_contact, 
        seller_address,
        plant, 
        price, 
        quantity,
        cssFile: "confirmation.css"
    });
});

app.get('/profile', async (req, res) => {
    if (!req.session.user_id) {
        res.redirect('/login');
    } else {
        try {
            const user = await User.findOne({ user_id: req.session.user_id }).populate('adoptions').populate('plants');
            if (!user) {
                return res.status(404).send("User not found");
            }

            const transactions = [];
            const generateRandomDate = () => {
                const start = new Date(2024, 0, 1);
                const end = new Date();
                return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
            };

            user.adoptions.forEach(adoption => {
                console.log("Processing Adoption:", adoption); // Debugging
                transactions.push({
                    date: generateRandomDate().toISOString().split('T')[0],
                    details: "Tree Adopted",
                    amount: adoption.adoptionPrice
                });
            });

            user.plants.forEach(plant => {
                console.log("Processing Plant:", plant); // Debugging
                transactions.push({
                    date: generateRandomDate().toISOString().split('T')[0],
                    details: "Plant Donation",
                    amount: plant.plantPrice
                });
            });

            const totalAdoptions = user.adoptions.length;
            const totalPlants = user.plants.length;
            const totalUsers = totalAdoptions + totalPlants;

            res.render('listing/profile', { user, transactions, totalUsers, cssFile: "profile.css" });
        } catch (error) {
            console.error("Error fetching user:", error);
            res.status(500).send("Internal Server Error");
        }
    }
});

app.get("/article", (req, res) => {
    res.render("adoption/article.ejs",{ articles, cssFile: "article.css" });
});

app.get("/about", async (req, res) => {
    try {
        const ngos = await Ngo.find().populate('adoptionIds'); // Populate adoptionIds with adoption details
        res.render("adoption/about.ejs", { cssFile: "about.css", ngos });
    } catch (error) {
        console.error("Error fetching NGOs:", error);
        res.status(500).send("Error fetching NGOs");
    }
});

app.listen(7000, () => {
    console.log("Server is running on port 3000");
});

app.post('/ngo/:_id', async (req, res) => {
    const ngoId = req.params._id; // Correctly access the ngoId from request parameters
    console.log("NGO ID:", ngoId);
    console.log("Request Body:", req.body); // Log the request body

    const { userName, userEmail, paymentId, totalAmount, date } = req.body;

    try {
        const ngo = await Ngo.findById(ngoId); // Fetch NGO by ObjectId from MongoDB
        if (ngo) {
            console.log("NGO found:", ngo);

            const newAdoption = new Adoption({
                adoptionId: uuidv4(), // Generate a unique ID using uuid
                transactionId: paymentId,
                adoptionDate: new Date(date),
                adoptionPrice: parseFloat(totalAmount), // Convert totalAmount to a number
                ngoId: ngoId
            });

            await newAdoption.save(); // Save the new adoption record to the database

            // Update the NGO document with the new adoption ID
            ngo.adoptionIds.push(newAdoption._id);
            await ngo.save();

            const userID = req.session.user_id;
            const user = await User
                .findOne({ user_id: userID });
            if (user) {
                user.adoptions.push(newAdoption._id);
                await user.save();
            }

            console.log("Adoption record saved:", newAdoption);
            res.redirect("/adoption"); // Redirect to the /adoption route
        } else {
            res.status(404).send('NGO not found');
        }
    } catch (error) {
        console.error("Error saving adoption record:", error);
        res.status(500).send("Error saving adoption record");
    }
});

app.post('/razorpay/create-order', async (req, res) => {
    try {
        const amount = req.body.amount;
        if (!amount) {
            return res.status(400).send({ error: "Amount is required" });
        }

        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: 'receipt#1',
            notes: {
                notes_key_1: "Vrikshami Donation",
                notes_key_2: "Plant Adoption"
            }
        };

        razorpayInstance.orders.create(options, (err, order) => {
            if (err) {
                console.error("Razorpay Order Creation Error:", err);
                return res.status(500).send({ error: "Razorpay order creation failed" });
            }
            res.json({ orderId: order.id });
        });

    } catch (error) {
        console.error("Server error in Razorpay order creation:", error);
        res.status(500).send({ error: "Internal server error" });
    }
});

const fs = require('fs'); // keep this if you were using it elsewhere in server.js
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Route to generate and serve PDF certificate - UPDATED to call exported function from certificate-generator.js
app.post('/generate-certificate', async (req, res) => {
    try {
        const userName = req.body.userName;
        const ngoName = req.body.ngoName;

        if (!userName || !ngoName) {
            return res.status(400).send({ error: "User Name and NGO Name are required to generate certificate." });
        }

        const certificateUrl = await certificateGenerator.generatePdfCertificate(userName, ngoName); // CALL the imported function

        res.json({ certificateUrl: certificateUrl });

    } catch (error) {
        console.error("Certificate generation error:", error);
        res.status(500).send({ error: "Failed to generate certificate." });
    }
});

console.log("Checking if .env loaded:", process.env.GROQ_API_KEY ? "YES" : "NO");

const groqApiKey = process.env.GROQ_API_KEY; // Use the Groq API key
console.log("groqApiKey value:", groqApiKey);
if (!groqApiKey) {
    console.error("GROQ_API_KEY is not set in the environment!");
    process.exit(1);
}

const groq = new Groq({ apiKey: groqApiKey });
console.log("Groq instance:", groq); // Initialize the Groq client USING API KEY FROM ENV VARIABLE

// Rate limiting middleware
const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 20, // Limit each IP to 20 requests per minute
    message: 'Too many requests from this IP, please try again after a minute',
});

app.use('/chat', limiter); // Apply the rate limiter to the /chat route

// System prompt to guide the chatbot
const systemPrompt = `You are a helpful chatbot assistant designed to answer questions ONLY about plant adoption, plants, the environment, and conservation.  If a user asks a question outside of these topics, respond with "I am designed to answer questions specifically about plant adoption, plants, the environment, and conservation.  Please ask a question related to these topics."`;

app.post('/chat', async (req, res) => {
    const { message } = req.body;
    console.log('Received message:', message);

    try {
        console.log('Sending to Groq:', message);

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: 'system', content: systemPrompt }, // Add the system prompt
                { role: 'user', content: message }
            ],
            model: 'mixtral-8x7b-32768', // Or another Groq model
        });
        console.log('Groq response:', chatCompletion);

        const reply = chatCompletion.choices[0].message.content.trim();

        // Check for out-of-scope responses (optional)
        if (reply.toLowerCase().includes("i am designed to answer questions specifically about plant adoption")) { // Customize this check based on what your model returns.
            res.json({ reply: "I am designed to answer questions specifically about plant adoption, plants, the environment, and conservation. Please ask a question related to these topics." });
        } else {
            res.json({ reply: reply });
        }
    } catch (error) {
        console.error('Error communicating with Groq:', error);
        res.status(500).json({ error: 'Error communicating with Groq' });
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});