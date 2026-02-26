
const EventEmiter = require('events')

const myFirstEvent = new EventEmiter();


// register a listener


myFirstEvent.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
    
})

myFirstEvent.emit('greet', 'Abdulfatai')