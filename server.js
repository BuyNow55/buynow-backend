// ======== 1️⃣ Importy ========
const express = require("express");
const stripe = require("stripe")("sk_test_51SejmE3ZEdQe6LQt7LXNFmZL5mgaliXormZiBS4T9N22XYJUkhaT25UqUWqoHlMQoPDyqm50z1gbbJxyLNUyvaCP00G675KTrP"); // <-- Twój secret key Stripe
const cors = require("cors");
const bodyParser = require("body-parser");

// ======== 2️⃣ Konfiguracja Express ========
const app = express();
app.use(cors());
app.use(bodyParser.json());

// ======== 3️⃣ Endpoint Stripe Checkout ========
app.post("/create-checkout-session", async (req, res) => {
    const { cart } = req.body;

    if (!cart || cart.length === 0) {
        return res.status(400).json({ error: "Koszyk jest pusty!" });
    }

    // Tworzymy line_items dla Stripe
    const line_items = cart.map(item => ({
        price_data: {
            currency: "pln",
            product_data: { name: item.name },
            unit_amount: item.price * 100, // kwota w groszach
        },
        quantity: 1,
    }));

    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card", "blik"], // karta + BLIK
            line_items,
            mode: "payment",
            success_url: "http://localhost:5500/success.html",
            cancel_url: "http://localhost:5500/cart.html",
        });

        res.json({ id: session.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// ======== 4️⃣ Start serwera ========
const PORT = 4242;
app.listen(PORT, () => {
    console.log(`Serwer działa na porcie ${PORT}`);
});
