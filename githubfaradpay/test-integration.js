const FaradPay = require('./index');

// Replace with your actual API key for testing
const farad = new FaradPay('YOUR_API_KEY_HERE');

const testPayment = {
    priceAmount: 100.0,
    priceCurrency: "USDTBSC",
    payCurrency: "USDTBSC",
    orderId: "TEST_" + Date.now(),
    orderDescription: "SDK Integration Test"
};

console.log("🚀 Testing FaradPay Integration...");

farad.createPayment(testPayment)
    .then(res => {
        console.log("✅ Success! Response:", JSON.stringify(res, null, 2));
    })
    .catch(err => {
        console.error("❌ Failed! Error:", JSON.stringify(err, null, 2));
    });