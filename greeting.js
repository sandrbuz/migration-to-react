// Модуль приветствия с API: mount/update/unmount

export function createGreeting({ store }) {
  let root = null;
  let unsubscribe = null;

  function handleInput(e) {
    store.set({ userName: e.target.value });
  }

  function render(s) {
    if (!root) return;
    root.innerHTML = `
      <h2>Приветствие</h2>
      <label>
        Имя пользователя:
        <input id="greet-name" type="text" value="${s.userName}" />
      </label>
      <p>Здравствуйте, <strong>${s.userName}</strong>!</p>
      <p style="color:#666">Счётчик сейчас: ${s.counter}</p>
    `;
    const input = root.querySelector("#greet-name");
    input?.addEventListener("input", handleInput);
  }

  return {
    mount(target) {
      root = target;
      render(store.get());
      unsubscribe = store.subscribe(render);
    },
    update() {
      render(store.get());
    },
    unmount() {
      if (!root) return;
      root.innerHTML = "";
      if (unsubscribe) unsubscribe();
      unsubscribe = null;
      root = null;
    },
  };
}
