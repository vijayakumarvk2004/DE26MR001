 var events = require('events');

var emiter = new events.EventEmitter();

function hiHandler() {
    console.log("this is hi handler");
}
//on fn of event emitter is used to register the event handler for the event
//usually event means some action or occurrence that happens in the system, and the event handler is a function that gets called when that event occurs.
    console.log("this is hello handler");

function whatHandler() {
    console.log("this is what handler");
}

function whenHandler() {
    console.log("this is When handler");
}

emiter.on("hi", hiHandler);
//emit fn of event emitter is used to trigger the event and call the registered event handler for that event


emiter.on("what", whatHandler);

emiter.on("when", whenHandler);
//triggering the events
emiter.emit("what");
// emiter.emit("when");
emiter.emit("hi");
// emiter.emit("hello");


