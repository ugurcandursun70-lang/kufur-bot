const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    headless: false
  });

  const page = await browser.newPage();

  await page.goto("https://jubbio.com");

  console.log("Giriş yapman için 40 saniye var...");
  await new Promise(resolve => setTimeout(resolve, 40000));

  console.log("Bot aktif!");

  const badWords = ["salak", "aptal", "mal"];
  let lastMessage = "";

  setInterval(async () => {
    try {
      // SADECE text olan elementleri çek
      const messages = await page.$$eval("span, p, div", els =>
        els
          .map(e => e.innerText)
          .filter(t => t && t.trim().length > 0)
      );

      if (!messages || messages.length === 0) return;

      const msg = messages[messages.length - 1];

      if (!msg || msg === lastMessage) return;
      lastMessage = msg;

      console.log("Mesaj:", msg);

      // input alanı
      const inputBox = await page.$("[contenteditable='true']");

      if (!inputBox) {
        console.log("Mesaj kutusu bulunamadı!");
        return;
      }

      await inputBox.click();

      if (badWords.some(w => msg.toLowerCase().includes(w))) {
        await page.keyboard.type("⚠️ Küfür kullanma!");
        await page.keyboard.press("Enter");
      }

      if (msg.toLowerCase().includes("merhaba")) {
        await page.keyboard.type("Merhaba! 👋");
        await page.keyboard.press("Enter");
      }

    } catch (err) {
      console.log("Hata:", err.message);
    }
  }, 5000);
})();