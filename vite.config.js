// Escape Unicode in published JavaScript while preserving mathematical symbols in the UI.
export default {
  build: { rolldownOptions: { output: { charset: "ascii" } } },
};
