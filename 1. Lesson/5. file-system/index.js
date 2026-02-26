// const { error } = require('console');
const fs = require('fs');
const path = require('path');

const dataFolder = path.join(__dirname, 'data');


if(!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder)
}

console.log('data folder created');


//synchronously way of creating and writing to a file

const filePath = path.join(dataFolder, 'example.txt');

fs.writeFileSync(filePath, 'Hello, this is a sample text file.')

console.log('File created and data written');

const readContent = fs.readFileSync(filePath, 'utf8')

console.log('File Content: readContent from file', readContent);

fs.appendFileSync(filePath, '\nThis is an new line.')

console.log('New file content added to the file');


// Asynchronously way of reading from a file

const asyncFilePath = path.join(dataFolder, 'asyncExample.txt') 

fs.writeFile(asyncFilePath, 'Hello, async node js', (err)=> {
    if(err) throw err;
    console.log('async file is created successfully and data is written');

    fs.readFile(asyncFilePath, 'utf8', (err, data) => {
        if(err) throw err;
        console.log('Async file content:', data);

        fs.appendFile(asyncFilePath, '\nThis is a new line added asynchronously', (err) => {
            if(err) throw err;
            console.log(('New line added to async file successfully'));
            fs.readFile(asyncFilePath, 'utf8', (err, updatedData) => {
                if(err) throw err;
                console.log('Updated async file content:', updatedData);
                
            })
            
        })
        
    })
    
})






