const fs = require('fs')

fs.readFile('input.txt', 'utf8', (err, data) => {
    if(err) {
        console.error('error reading file', err);
        return;
    }
    console.log(data);

    const modifyFileData = data.toUpperCase();

    fs.writeFile('output.txt', modifyFileData, (err) => {
        if(err) {
            console.error('error writing file', err);
            return
        }
        console.log('data written to the new file which is output.txt');

        fs.readFile('output.txt', 'utf8', (err, data) => {
            if(err) {
                console.error('error reading output file', err);
                return
            }
            console.log(`data from output file: ${data}`);
            
        })
        
    })
    
}
)


