import { createStore } from "./store.js";
import { createGreeting } from "./greeting.js";
import { createCounter } from "./counter.js";

const store = createStore({
  userName: "Гость",
  counter: 0,
});

const greetingRoot = document.getElementById("greeting");
const counterRoot = document.getElementById("counter");

const greeting = createGreeting({ store });
const counter = createCounter({ store });

greeting.mount(greetingRoot);
counter.mount(counterRoot);

// Для экспериментов: можно вызвать в консоли
window.demountAll = () => {
  greeting.unmount();
  counter.unmount();
};
