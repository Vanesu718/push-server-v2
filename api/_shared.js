// api/_shared.js - 共享配置
const webpush = require('web-push');

// VAPID 密钥
const publicKey = 'BBE-89qMditQUVvjx0px0Str9iuuXjUZDoX_HijWVg6Wflbl7OOdwi5QvF5J5AN4HEgMyJyNTp0Q0IUxkfhBHvI';
const privateKey = 'WBOyIpDqrtwWH76Ut9-JTdajih9ZmL8HTc_VHfAsXBI';

webpush.setVapidDetails(
  'mailto:vanesu718@gmail.com',
  publicKey,
  privateKey
);

// 全局订阅存储（Vercel serverless 内存，冷启动会清空）
if (!global._pushSubscriptions) {
  global._pushSubscriptions = [];
}

// CORS 设置
function setCORS(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

module.exports = { webpush, setCORS };
