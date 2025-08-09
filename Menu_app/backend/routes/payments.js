const router = require("express").Router();
const Razorpay = require("razorpay");
const crypto = require("crypto");
require('dotenv').config();

//Creating Order
router.post("/orders", async (req, res) => {
    try {
        const key_id = process.env.RAZORPAY_KEY_ID;
        const key_secret = process.env.RAZORPAY_KEY_SECRET;

        const instance = new Razorpay({
            key_id: key_id,
            key_secret: key_secret,
        });

        const options = {
            amount: req.body.amount * 100,
            currency: "INR",
            receipt: crypto.randomBytes(10).toString("hex"),
        }
        instance.orders.create(options, (error, order) => {
            if (error) {
                console.log(error);
                return res.status(500).json({ message: "Something Went Wrong!" });
            }
            res.status(200).json({ data: order });
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error!" });
    }

});

//Verifying the payment
router.post('/verify', (req, res) => {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
    
      const sign = `${razorpay_order_id}|${razorpay_payment_id}`;
      console.log('Sign:', sign);
    
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      console.log(keySecret);
      if (!keySecret) {
        return res.status(500).json({ error: 'Server configuration error' });
      }
    
      const resultSign = crypto.createHmac('sha256', keySecret)
        .update(sign)
        .digest('hex');
    if (razorpay_signature === resultSign) {
      return res.status(200).json({ message: 'Payment verified successfully',orderId:3, status:1 });
    } else {
      return res.status(400).json({ error: 'Invalid signature',orderId:null, status:0 });
    }
  });

module.exports = router;