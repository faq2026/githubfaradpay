const axios = require('axios');

class FaradPay {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://faradpay.com/api/payment';
    }

    /**
     * Create a payment transaction
     * @param {Object} data - Payment details (priceAmount, priceCurrency, orderId, etc.)
     */
    async createPayment(data) {
        try {
            const response = await axios.post(this.baseUrl, data, {
                headers: {
                    'x-api-key': this.apiKey,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            });
            return response.data;
        } catch (error) {
            throw error.response ? error.response.data : new Error("Network Error");
        }
    }
}

module.exports = FaradPay;