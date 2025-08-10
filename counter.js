// Модуль счётчика с API: mount/update/unmount

export function createCounter({ store }) {
  let root = null;
  let unsubscribe = null;

  function render(s) {
    if (!root) return;
    root.innerHTML = `
      <h2>Счётчик</h2>
      <label>Шаг: <input id="step" type="number" min="1" value="1" /></label>
      <div class="row" style="margin-top:8px;">
        <button id="dec">−</button>
        <span id="value" style="min-width:48px; text-align:center;">${s.counter}</span>
        <button id="inc">+</button>
        <span class="spacer"></span>
        <button id="reset">Сброс</button>
      </div>
    `;

    const valueEl = root.querySelector("#value");
    const stepEl = root.querySelector("#step");
    const getStep = () => {
      const n = Number(stepEl?.value || "1");
      return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
    };

    root.querySelector("#inc")?.addEventListener("click", () => {
      const step = getStep();
      store.set({ counter: store.get().counter + step });
    });
    root.querySelector("#dec")?.addEventListener("click", () => {
      const step = getStep();
      store.set({ counter: store.get().counter - step });
    });
    root.querySelector("#reset")?.addEventListener("click", () => {
      store.set({ counter: 0 });
    });

    // узкая подписка — обновляем только значение без полной перерисовки
    const updateValue = (next) => {
      if (valueEl) valueEl.textContent = String(next.counter);
    };
    updateValue(s);
    if (unsubscribe) unsubscribe();
    unsubscribe = store.subscribe(updateValue);
  }

  return {
    mount(target) {
      root = target;
      render(store.get());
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
