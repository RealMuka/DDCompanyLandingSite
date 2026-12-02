import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const PORT = Number(process.env.PORT || 3001);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const allowedRegions = new Set([
  'Могилёвская область',
  'Гродненская область',
  'Витебская область',
  'Гомельская область',
]);

app.disable('x-powered-by');
app.use(express.json({ limit: '12kb' }));

// Простое ограничение частоты отправки: не более 5 заявок за 10 минут с одного IP.
const requestsByIp = new Map();
app.use('/api/lead', (req, res, next) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const recent = (requestsByIp.get(ip) || []).filter((timestamp) => now - timestamp < 10 * 60 * 1000);
  if (recent.length >= 5) {
    return res.status(429).json({ error: 'Слишком много заявок. Попробуйте немного позже.' });
  }
  recent.push(now);
  requestsByIp.set(ip, recent);
  next();
});

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

app.post('/api/lead', async (req, res) => {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error('Telegram is not configured: TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID is missing.');
    return res.status(503).json({ error: 'Форма временно недоступна. Пожалуйста, позвоните нам.' });
  }

  const {
    name = '',
    phone = '',
    region = '',
    locality = '',
    requestTitle = 'Бесплатный расчёт',
    formType = 'Форма на странице',
    page = '',
  } = req.body || {};

  const cleanName = String(name).trim().slice(0, 100);
  const cleanPhone = String(phone).trim().slice(0, 30);
  const cleanRegion = String(region).trim();
  const cleanLocality = String(locality).trim().slice(0, 120);
  const cleanRequestTitle = String(requestTitle).trim().slice(0, 180);
  const cleanFormType = String(formType).trim().slice(0, 80);
  const cleanPage = String(page).trim().slice(0, 500);
  const phoneDigits = cleanPhone.replace(/\D/g, '');

  if (cleanName.length < 2) {
    return res.status(400).json({ error: 'Укажите имя (минимум 2 символа).' });
  }
  if (phoneDigits.length !== 12 || !phoneDigits.startsWith('375')) {
    return res.status(400).json({ error: 'Укажите корректный белорусский номер телефона.' });
  }
  if (!allowedRegions.has(cleanRegion)) {
    return res.status(400).json({ error: 'Выберите область из списка.' });
  }

  const message = [
    '<b>Новая заявка с сайта DD-Company</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(cleanName)}`,
    `<b>Телефон:</b> <a href="tel:${escapeHtml(cleanPhone.replace(/[^\d+]/g, ''))}">${escapeHtml(cleanPhone)}</a>`,
    `<b>Область:</b> ${escapeHtml(cleanRegion)}`,
    `<b>Населённый пункт:</b> ${escapeHtml(cleanLocality || 'Не указан')}`,
    `<b>Запрос:</b> ${escapeHtml(cleanRequestTitle || 'Не указан')}`,
    `<b>Форма:</b> ${escapeHtml(cleanFormType || 'Не указана')}`,
    '',
    `<i>Получено: ${new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Minsk' }).format(new Date())}</i>`,
  ].join('\n');

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(12000),
    });

    const telegramResult = await telegramResponse.json();
    if (!telegramResponse.ok || !telegramResult.ok) {
      console.error('Telegram API rejected lead:', telegramResult.description || telegramResponse.status);
      return res.status(502).json({ error: 'Не удалось передать заявку в Telegram. Попробуйте ещё раз или позвоните нам.' });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Telegram request failed:', error instanceof Error ? error.message : error);
    return res.status(502).json({ error: 'Сервис отправки временно недоступен. Попробуйте ещё раз или позвоните нам.' });
  }
});

// Production: backend also serves the built frontend.
const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));
app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(distPath, 'index.html'), (error) => {
    if (error) next();
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`DD-Company server is running on http://localhost:${PORT}`);
});
