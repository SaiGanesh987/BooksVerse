const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');

const router = express.Router();

router.get('/scrape', async (req, res) => {
  try {
    const books = [];

    for (let page = 1; page <= 50; page++) {
      const url =
        page === 1
          ? 'https://books.toscrape.com/'
          : `https://books.toscrape.com/catalogue/page-${page}.html`;

      const { data } = await axios.get(url);
      const $ = cheerio.load(data);

      $('.product_pod').each((_, element) => {
        const title = $(element).find('h3 a').attr('title');
        const price = $(element).find('.price_color').text();
        const image = $(element).find('img').attr('src').replace('../', '');

        books.push({
          title,
          price,
          image: `https://books.toscrape.com/${image}`,
        });
      });
    }

    res.json({
      totalBooks: books.length,
      books,
    });
  } catch (err) {
    res.status(500).json({ error: 'Scraping failed' });
  }
});

module.exports = router;
