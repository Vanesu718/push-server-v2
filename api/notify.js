// api/notify.js - 推送通知端点
const { webpush, setCORS } = require('./_shared');

module.exports = async function handler(req, res) {
  // 设置 CORS
  setCORS(res);

  // 处理 OPTIONS 预检请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { title, body } = req.body;
  const payload = JSON.stringify({ title: title || '新消息', body: body || '你有一条新消息' });

  const results = [];
  const failed = [];

  for (let i = 0; i < global._pushSubscriptions.length; i++) {
    try {
      await webpush.sendNotification(global._pushSubscriptions[i], payload);
      results.push({ index: i, success: true });
    } catch (err) {
      failed.push(i);
      results.push({ index: i, success: false, error: err.message });
    }
  }

  // 移除失败的订阅（过期的）
  if (failed.length > 0) {
    global._pushSubscriptions = global._pushSubscriptions.filter((_, i) => !failed.includes(i));
  }

  return res.json({
    message: '推送完成',
    total: results.length,
    success: results.filter(r => r.success).length,
    failed: failed.length,
    results
  });
};
