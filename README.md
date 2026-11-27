# ⚡ FaradPay | High-Performance EVM Payment Gateway

[![API Version](https://img.shields.io/badge/API-v1.0-blue)](https://faradpay.com/api/payment)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Network Support](https://img.shields.io/badge/Networks-BSC%20|%20Polygon%20|%20TRX%20|%20SUI-orange)](https://faradpay.com)

**FaradPay** is a professional, low-fee crypto payment gateway. We enable merchants to accept native tokens and stablecoins across multiple chains (BSC, Polygon, TRX, SUI) with instant settlement and a "Pure Crypto" workflow.

---

## 🛠 API Integration

### Initiate a Payment
To start a transaction, send a `POST` request to our payment endpoint.

**Endpoint:** `https://faradpay.com/api/payment`

#### Request Headers
| Header | Value |
| :--- | :--- |
| `x-api-key` | `your_api_key_here` |
| `Content-Type` | `application/json` |
| `Accept` | `application/json` |

#### Request Body (JSON)
| Parameter | Type | Description |
| :--- | :--- | :--- |
| `priceAmount` | number | The amount to be paid (e.g., `100.0`). |
| `priceCurrency` | string | Currency code: `USDTBSC`, `USDTPOLYGON`, `USDCBSC`, `SUI`, `TRX`. |
| `payCurrency` | string | Must match `priceCurrency`. |
| `orderId` | string | Your unique internal identifier for the transaction. |
| `orderDescription`| string | Context for the user (e.g., "Deposit Online"). |

#### Example Request (cURL)
```bash
curl -X POST [https://faradpay.com/api/payment](https://faradpay.com/api/payment) \
-H "x-api-key: YOUR_API_KEY" \
-H "Content-Type: application/json" \
-d '{
    "priceAmount": 100.0,
    "priceCurrency": "USDTBSC",
    "payCurrency": "USDTBSC",
    "orderId": "ORDER12345",
    "orderDescription": "Deposit (Online)"
}'
