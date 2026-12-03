// let fs=require('fs')
// fs.readFile('a.txt','utf-8',(err,data)=>{
//     if(err) throw err
//     console.log(data)
// })


// fs.writeFile('b.txt',"hai poorana how are you",(err)=>{
//     if(err) throw err
//     console.log("file created")
// })

// fs.unlink('a.txt',(err,data)=>{
//     if(err) throw err
//     console.log(data)
// })




let dotenv = require('dotenv');
dotenv.config();

const { Telegraf } = require('telegraf');
const callai = require('./gemini');

let bot = new Telegraf(process.env.TOKEN);

bot.start((ctx) => {
    ctx.reply('Hi, there! I am a SECE counsellor bot');
});

bot.command('location', (ctx) => {
    ctx.replyWithLocation(10.82696, 77.0601);
});

bot.on('text', async (ctx) => {
    try {
        let response = await callai(ctx.message.text);
        await ctx.reply(response);
    } catch (error) {
        console.log(error);
        await ctx.reply('Something went wrong');
    }
});

bot.launch();
console.log('Bot started');
