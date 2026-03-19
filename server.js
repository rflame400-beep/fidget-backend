const express = require("express");
const cors = require("cors");
const Stripe = require("stripe");

const app = express();
app.use(cors());
app.use(express.json());

// 🔴 REPLACE WITH YOUR REAL STRIPE SECRET KEY
const stripe = new Stripe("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");

app.post("/create-checkout-session", async (req, res) => {
  try {
    const { cart } = req.body;

    const line_items = cart.map(item => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: Math.round(
          parseFloat(item.price.replace("$", "")) * 100
        ),
      },
      quantity: 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: "http://localhost:3000",
      cancel_url: "http://localhost:3000",
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating checkout session");
  }
});

app.listen(3001, () => {
  console.log("✅ Server running on http://localhost:3001");
});