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

const {Telegraf}=require('telegraf')

const callai=require('./gemini')
let dotenv=require('dotenv')
dotenv.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi, there im a sece student bot')
})
bot.command('location',(ctx)=>{
    ctx.replyWithLocation(10.82696,77.06015)
})
bot.on('text',async (ctx)=>{
    let text=ctx.message.text
    let response = await callai(text)
    //console.log(response)
    await ctx.reply(response)
})
bot.launch()
console.log("bot started")