class EventEmitter {
 constructor() { this._events = new Map(); }
 on(type, listener) {
 const list = this._events.get(type) ?? [];
 list.push(listener);
 this._events.set(type, list);
 return () => this.off(type, listener); // функция отписки
 }
 off(type, listener) {
 const list = this._events.get(type) ?? [];
 this._events.set(type, list.filter(l => l !== listener));
 }
 emit(type, payload) {
 (this._events.get(type) ?? []).forEach(l => l(payload));
 }
}
// Пример использования
const bus = new EventEmitter();
const unsubscribe = bus.on('tick', x => console.log('tick', x));
bus.emit('tick', 1);
unsubscribe();
bus.emit('tick', 2); // обработчиков уже нет