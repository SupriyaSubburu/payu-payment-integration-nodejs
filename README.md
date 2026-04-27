#  PayU Payment Gateway Integration (Node.js)
This project demonstrates a backend integration of the PayU payment gateway using Node.js and Express. It generates a secure transaction ID and hash required to initiate payments.

##  Features

- Generate secure hash for PayU transactions  
- Unique transaction ID creation  
- Input validation for required fields  
- REST API using Express.js  
- Environment variable support for sensitive data  
- Custom error handling  

##  Tech Stack

- Node.js  
- Express.js  
- JavaScript
- 
##  API Endpoint

### POST /payu/create-payment

#### Request Body
```json
{
  "amount": 100,
  "firstname": "Supriya",
  "email": "supriya@test.com",
  "productinfo": "Test Product"
}


#### Response
{
  "status": "success",
  "data": {
    "txnid": "txn_1714234567890",
    "hash": "generated_hash"
  },
  "message": "Hash generated successfully"
}
