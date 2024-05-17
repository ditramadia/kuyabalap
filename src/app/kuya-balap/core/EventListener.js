export class EventListener {
    _listeners = {};
    eventDispatcher(event) {
        console.log("Event dispatched: ", event);
        if (!this._listeners[event.type]) return;
        const listenersOfType = this._listeners[event.type].slice();
        for (let listener of listenersOfType) {
            listener.call(this, event);
        }
    }
}