const crypto = require('crypto');

function generatePayUHash({ txnid, amount, productinfo, firstname, email }) {
  const key = 'ZmoP5e'; // you can get from config
  const salt = '0zQ5gseSeo6Ey7Qab8v4sfpwtPsej1hn'; // you can get from config
  const hashString = `${key}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|||||||||||${salt}`;
  return crypto.createHash('sha512').update(hashString).digest('hex');
}

module.exports = { generatePayUHash };
