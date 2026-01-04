
import express from 'express';
import cors from 'cors';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load Environment Variables
dotenv.config();

// Setup for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors());

// Serve Static Files (React Build)
app.use(express.static(path.join(__dirname, 'dist')));

// --- DATABASE CONNECTION ---
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    console.warn("⚠️ MONGODB_URI missing in .env file. Database features will fail.");
}

mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- USER MODEL ---
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true, unique: true },
    centerName: { type: String },
    isPaid: { type: Boolean, default: false },
    enrolledCourse: { type: String }, // 'fttp' or 'dttp'
    courseName: { type: String },
    paymentDate: { type: Date },
    expiryDate: { type: Date },
    attemptsLeft: { type: Number, default: 30 },
    orderId: { type: String }
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

// --- API ENDPOINTS ---

// 1. CREATE ORDER (With DB Save)
app.post('/api/create-order', async (req, res) => {
    try {
        const { customerId, customerName, customerPhone, customerEmail, orderAmount, returnUrl, courseId, centerName } = req.body;

        const orderId = "ORDER_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
        const validityDays = 20;
        const expiry = new Date();
        expiry.setDate(expiry.getDate() + validityDays);

        await User.findOneAndUpdate(
            { mobile: customerPhone },
            {
                name: customerName,
                email: customerEmail,
                mobile: customerPhone,
                centerName: centerName || 'Online Student',
                isPaid: false,
                orderId: orderId,
                enrolledCourse: courseId,
                courseName: courseId === 'fttp' ? 'Soft Skills Practice' : 'Communication Skills Practice',
                paymentDate: new Date(),
                expiryDate: expiry,
                attemptsLeft: 30
            },
            { upsert: true, new: true }
        );

        const CASHFREE_APP_ID = process.env.CASHFREE_APP_ID;
        const CASHFREE_SECRET_KEY = process.env.CASHFREE_SECRET_KEY;
        const BASE_URL = 'https://api.cashfree.com/pg';

        const payload = {
            order_id: orderId,
            order_amount: orderAmount,
            order_currency: "INR",
            customer_details: {
                customer_id: customerId,
                customer_name: customerName,
                customer_email: customerEmail,
                customer_phone: customerPhone
            },
            order_meta: {
                return_url: returnUrl.replace('{order_id}', orderId)
            }
        };

        const response = await axios.post(`${BASE_URL}/orders`, payload, {
            headers: {
                'Content-Type': 'application/json',
                'x-api-version': '2023-08-01',
                'x-client-id': CASHFREE_APP_ID,
                'x-client-secret': CASHFREE_SECRET_KEY
            }
        });

        res.json(response.data);

    } catch (error) {
        console.error("Create Order Error:", error.response ? error.response.data : error.message);
        res.status(500).json({ error: error.message });
    }
});

// 2. VERIFY PAYMENT
app.post('/api/verify-payment', async (req, res) => {
    try {
        const { orderId } = req.body;
        if (!orderId) return res.status(400).json({ message: 'Order ID required' });

        const CASHFREE_APP_ID = process.env.CASHFREE_APP_ID;
        const CASHFREE_SECRET_KEY = process.env.CASHFREE_SECRET_KEY;

        const response = await axios.get(
            `https://api.cashfree.com/pg/orders/${orderId}`,
            {
                headers: {
                    'x-client-id': CASHFREE_APP_ID,
                    'x-client-secret': CASHFREE_SECRET_KEY,
                    'x-api-version': '2023-08-01'
                }
            }
        );

        if (response.data.order_status === 'PAID') {
            const user = await User.findOneAndUpdate(
                { orderId: orderId },
                { isPaid: true, paymentDate: new Date() },
                { new: true }
            );

            if (user) {
                return res.status(200).json({
                    success: true,
                    user: {
                        name: user.name,
                        mobile: user.mobile,
                        selectedSubject: user.enrolledCourse === 'fttp' ? 'CSS' : 'CLS',
                        courseName: user.courseName,
                        attemptsLeft: user.attemptsLeft
                    }
                });
            }
        }
        res.status(400).json({ success: false, message: "Payment Not Paid" });

    } catch (error) {
        console.error("Verify Error:", error);
        res.status(500).json({ message: "Verification Failed" });
    }
});

// 3. LOGIN API (Strict)
app.post('/api/login', async (req, res) => {
    const { name, mobile, email } = req.body;

    if (!name || !mobile || !email) return res.status(400).json({ message: 'Name, Mobile and Email required' });

    try {
        const user = await User.findOne({
            mobile: mobile,
            email: { $regex: new RegExp(`^${email}$`, 'i') }
        });

        if (!user) return res.status(404).json({ message: 'User not found. Check details or Enroll.' });

        // Name Match (Case Insensitive Substring)
        const dbName = user.name.toLowerCase().trim();
        const inputName = name.toLowerCase().trim();
        if (!dbName.includes(inputName) && !inputName.includes(dbName)) {
            return res.status(401).json({ message: 'Name does not match our records.' });
        }

        if (!user.isPaid) return res.status(403).json({ message: 'Payment incomplete' });

        const now = new Date();
        const expiry = new Date(user.expiryDate);
        if (now > expiry) return res.status(403).json({ message: 'Access Expired (20 Days Limit)' });

        return res.status(200).json({
            success: true,
            user: {
                name: user.name,
                mobile: user.mobile,
                email: user.email,
                centerName: user.centerName,
                selectedSubject: user.enrolledCourse === 'fttp' ? 'CSS' : 'CLS',
                courseName: user.courseName,
                attemptsLeft: user.attemptsLeft
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// 4. START EXAM
app.post('/api/start-exam', async (req, res) => {
    const { mobile } = req.body;
    try {
        const user = await User.findOne({ mobile });
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (user.attemptsLeft <= 0) return res.status(403).json({ message: 'No attempts left' });

        const updatedUser = await User.findOneAndUpdate(
            { mobile },
            { $inc: { attemptsLeft: -1 } },
            { new: true }
        );
        res.status(200).json({ success: true, attemptsLeft: updatedUser.attemptsLeft });
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: "Error" });
    }
});

// Fallback for React Router (SPA Support)
app.use((req, res) => {
    // Only serve index.html for GET requests that accept HTML
    if (req.method === 'GET' && req.accepts('html')) {
        res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    } else if (req.method === 'GET') {
        // for 404 assets
        res.status(404).send('Not Found');
    } else {
        // For other methods not handled by APIs
        res.status(404).json({ message: 'Not Found' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
