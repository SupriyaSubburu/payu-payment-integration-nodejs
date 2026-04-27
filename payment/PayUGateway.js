const PaymentGateway = require('./PaymentGateway');
const PaymentException = require('../errors/PaymentException');
const PaymentError = require('../errors/enums');
const qs = require('querystring');
const config = require('../config/config');
const logger = require('../utils/logger');
const { generatePayUHash } = require('../utils/crypto');

class PayUGateway extends PaymentGateway {
  constructor() {
    super('payu');
    this.key = config.payu.key;
    this.salt = config.payu.salt;
    this.baseUrl = config.payu.baseUrl; // Example: 'https://secure.sandbox.payu.in'
  }


  // Standard JSON response
  sendResponse(status, data = null, message = '') {
    return { status, data, message };
  }

  // Generate hash for PayU request
  generateHash(data) {
    // PayU hash format: key|txnid|amount|productinfo|firstname|email|||||||||salt
    return generatePayUHash({
      txnid: data.txnid,
      amount: data.amount,
      productinfo: data.productinfo || 'product',
      firstname: data.firstname,
      email: data.email
    });
  }

  // Process Payment: generate hash and txnid only
  async processPayment(data) {
    try {
      
      // Validate mandatory fields
      const requiredFields = ['amount', 'firstname', 'email'];
      for (const field of requiredFields) {
        if (!data[field]) {
          throw new PaymentException(
            PaymentError.PAYMENT_GATEWAY_ERROR,
            `Missing mandatory parameter: ${field}`
          );
        }
      }

      // Generate unique transaction ID
      const txnid = `txn_${Date.now()}`;

      // Prepare data for hash
      const paymentData = {
        txnid,
        amount: Number(parseFloat(data.amount).toFixed(2)),
        productinfo: data.productinfo || 'product',
        firstname: data.firstname,
        email: data.email
      };

      // Generate hash
      const hash = this.generateHash(paymentData);

      // Return only txnid and hash
      return this.sendResponse(
        'success',
        { txnid, hash },
        'Hash generated successfully'
      );
    } catch (err) {
      throw new PaymentException(PaymentError.PAYMENT_GATEWAY_ERROR, err.message);
    }
  }
}

module.exports = PayUGateway;
