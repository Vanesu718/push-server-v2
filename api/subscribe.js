// api/subscribe.js - 订阅端点
const { webpush, setCORS } = require('./_shared');

module.exports = async function handler(req, res) {
  // 设置 CORS
  setCORS(res);

  // 处理 OPTIONS 预检请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    const sub = req.body;
    // 避免重复订阅
    const existing = global._pushSubscriptions.find(s => s.endpoint === sub.endpoint);
    if (!existing) {
      global._pushSubscriptions.push(sub);
    }
    return res.status(201).json({ 
      message: '订阅成功', 
      count: global._pushSubscriptions.length 
    });
  }

  // GET 健康检查
  if (req.method === 'GET') {
    return res.json({ 
      status: 'ok', 
      endpoint: 'subscribe',
      subscriptions: global._pushSubscriptions.length 
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
};
