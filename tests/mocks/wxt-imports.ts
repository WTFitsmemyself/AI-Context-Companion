const store = new Map<string, unknown>();
const watchers = new Map<string, Set<(value: unknown) => void>>();

export const browser = {
  tabs: { create: async () => undefined },
  runtime: { sendMessage: async () => undefined },
};

export const storage = {
  defineItem: <T>(key: string, opts: { fallback: T }) => ({
    getValue: async () => (store.has(key) ? (store.get(key) as T) : opts.fallback),
    setValue: async (value: T) => {
      store.set(key, value);
      watchers.get(key)?.forEach((cb) => cb(value));
    },
    watch: (cb: (value: T) => void) => {
      const set = watchers.get(key) ?? new Set<(value: unknown) => void>();
      const wrapped = cb as (value: unknown) => void;
      set.add(wrapped);
      watchers.set(key, set);
      return () => {
        set.delete(wrapped);
      };
    },
  }),
};
