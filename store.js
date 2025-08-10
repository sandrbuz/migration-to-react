export function createStore(initialState = {}) {
  const listeners = new Set();
  let state = { ...initialState };

  function get() {
    return state;
  }

  function set(partial) {
    state = { ...state, ...partial };
    listeners.forEach((l) => l(state));
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return {
    get,
    set,
    subscribe,
    get state() {
      return state;
    },
  };
}
