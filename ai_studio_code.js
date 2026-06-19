/**
 * 1gram Telegram Mini App Bot Script
 *
 * هذا برنامج كامل وجاهز للتشغيل لبوت تليجرام بلغة Node.js
 * باستخدام مكتبة 'node-telegram-bot-api'.
 *
 * طريقة التشغيل:
 * 1. قم بتثبيت المكتبات المطلوبة على الاستضافة أو خادمك الخاص:
 *    npm install node-telegram-bot-api dotenv
 * 
 * 2. قم بإنشاء ملف باسم .env واضف فيه التوكن الخاص بك ورابط التطبيق:
 *    TELEGRAM_BOT_TOKEN=توكن_البوت_الخاص_بك_هنا
 *    MINI_APP_URL=https://ais-pre-nf4gv27co65hpmzmzl6mif-975096618449.europe-west2.run.app
 * 
 * 3. قم بتشغيل البوت:
 *    node telegram-bot.js
 */

require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

// جلب الإعدادات من المحيط البيئي أو استخدام الافتراضي
const token = process.env.TELEGRAM_BOT_TOKEN || '6900000000:AAH_XXXXXXXXXXXXX_XXXXX'; // استبدل مع توكن البوت من BotFather
const webAppUrl = process.env.MINI_APP_URL || 'https://ais-pre-nf4gv27co65hpmzmzl6mif-975096618449.europe-west2.run.app';

if (!token || token.startsWith('6900000000')) {
  console.warn("⚠️ تنبيه: يرجى استبدال TELEGRAM_BOT_TOKEN بالتوكن الحقيقي الخاص ببوتك.");
}

// بدء تشغيل البوت بنظام القنوات (Polling)
const bot = new TelegramBot(token, { polling: true });

console.log('🚀 1gram Telegram Bot يعمل بنجاح الآن...');

// الاستجابة لـ أمر تفعيل البوت الأول /start
bot.onText(/\/start(?:\s+(.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const username = msg.from.username ? `@${msg.from.username}` : msg.from.first_name || 'User';
  
  // استخراج رمز الإحالة إن وجد (مثل: "ref_123456")
  const startPayload = match[1] || '';
  let referralCode = '';
  
  if (startPayload && startPayload.startsWith('ref_')) {
    referralCode = startPayload.replace('ref_', '');
  }

  // بناء رابط الـ Web App مع تمرير رمز الإحالة
  let launchUrl = webAppUrl;
  if (referralCode) {
    launchUrl += `?start=ref_${referralCode}`;
  }

  // رسالة ترحيبية مهيأة باللغة العربية
  const arabicWelcomeText = `
👋 أهلاً بك يا ${msg.from.first_name} في بوت *1gram TON*!

💰 شاهد الإعلانات والمهام اليومية واكسب عملات TON الحقيقية بشكل فوري ومباشر!

👥 نظام الإحالات:
قم بدعوة أصدقائك واكسب هدايا ونسب مئوية على شكل عملات رقمية.

👇 اضغط على الزر أدناه لفتح التطبيق والبدء في كسب الأرباح فوراً:
`;

  // رسالة ترحيبية باللغة الإنجليزية
  const englishWelcomeText = `
👋 Welcome ${msg.from.first_name} to *1gram TON* Bot!

💰 Watch ads, perform simple daily tasks, and earn real TON coins instantly!

👥 Referral System:
Invite your friends and earn direct commissions for every task they complete!

👇 Click the button below to launch the Mini App and start earning now:
`;

  // الأزرار المرفقة أسفل الرسالة لفتح تيليجرام ويب آب مباشرة
  const opts = {
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '🚀 ابدأ الأرباح والمهام | Open App',
            web_app: { url: launchUrl }
          }
        ],
        [
          {
            text: '📢 قناة الدعم والتحديثات',
            url: 'https://t.me/OneGramTonUpdates' // استبدل برابط قناتك الإخبارية إن وجد
          }
        ]
      ]
    }
  };

  try {
    await bot.sendMessage(chatId, arabicWelcomeText, opts);
    
    // تسجيل الإحالة للمتابعة في وحدة التحكم
    if (referralCode) {
      console.log(`👤 دخل المستخدم ${username} (${chatId}) من خلال رابط الإحالة الخاص بـ: ${referralCode}`);
    } else {
      console.log(`👤 بدأ المستخدم ${username} (${chatId}) تشغيل البوت.`);
    }
  } catch (error) {
    console.error('❌ خطأ أثناء إرسال رسالة الترحيب في التيلجرام:', error.message);
  }
});

// التعامل مع أي رسائل عشوائية أخرى خارج /start للترحيب وتوجيه المستخدم لفتح التطبيق
bot.on('message', async (msg) => {
  const text = msg.text || '';
  if (text.startsWith('/start')) {
    return; // تمت معالجته بالفعل
  }
  
  const chatId = msg.chat.id;
  const replyText = `
💡 للبدء واستخدام التطبيق، يرجى النقر على زر "ابدأ الأرباح والمهام" من القائمة أدناه، أو أرسل /start مجدداً.

💡 To start gathering rewards, click the "Open App" button on your screen or send /start again.
`;

  await bot.sendMessage(chatId, replyText, {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '🚀 ابدأ كسب الأرباح | Open App',
            web_app: { url: webAppUrl }
          }
        ]
      ]
    }
  });
});