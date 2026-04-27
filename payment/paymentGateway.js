class PaymentGateway {
  constructor(name) {
    this.name = name;
  }

  processPayment(data) {
    throw new Error("processPayment() must be implemented by subclass");
  }

  refundPayment(data) {
    throw new Error("refundPayment() must be implemented by subclass");
  }
}

module.exports = PaymentGateway;