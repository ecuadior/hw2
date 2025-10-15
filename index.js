const express = require('express');
const fs = require('fs');
const path = require('path');
const server = express();
const port =3000;
server.use(express.static("public"))
//load public folder statically
server.use(express.static('public'));

function updateHitCounter()
{
    const filePath = "hits.txt";
    let hits =0;
    if(fs.existsSync(filePath))
    {
        const data = fs.readFileSync(filePath, "utf-8");
        hits = parseInt(data);
    }
    
    hits++;
    fs.writeFileSync(filePath, hits.toString());
    return hits;
}
//API end point that retirns unfo on hoiw mNY VIST THER HAVE BEEN   
function getRandomWord()
{
    //read the file
    const filePath = "allwords.txt";
    if(fs.existsSync(filePath))
    {
        const data = fs.readFileSync(filePath, "utf-8");
        //break up the line
        const lines = data.split("\n");
        // get a radom word
        const randomLine = lines[Math.floor(Math.random()* lines.length)];
        //seperate the partrs
        const [word,part, defn] = randomLine.split("\t");
        return {word:word, part:part, definition: defn};
    }
}
server.get('/word', (req, res)=>
{
    const wordInfo = getRandomWord();
    //response
    res.json({wordInfo});
}
);

server.get('/hits', (req, res)=>
{
    const hits = updateHitCounter();
    res.json({hits});
});



server.get('/hello', function(req, res){ //input : http://localhost:3000/hello 
    res.send('<h1>Hello World</h1>');
});

server.listen(port, function(){
    console.log(`Listening at http://localhost:${port}`);
});
