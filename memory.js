
/*
 DIGITAL MACHINE
 Personal Memory System
 Version 0.3.0
*/

const AIMemory = {

  storageKey: "digital_machine_memory",

  getAll() {
    try {
      return JSON.parse(
        localStorage.getItem(this.storageKey)
      ) || {};
    } catch (error) {
      console.error("Memory read error:", error);
      return {};
    }
  },

  save(key, value) {
    if (!key || typeof key !== "string") {
      return false;
    }

    const memory = this.getAll();

    memory[key] = {
      value: value,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify(memory)
      );
      return true;
    } catch (error) {
      console.error("Memory save error:", error);
      return false;
    }
  },

  recall(key) {
    const memory = this.getAll();

    return memory[key]?.value ?? null;
  },

  remove(key) {
    const memory = this.getAll();

    delete memory[key];

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(memory)
    );
  },

  clear() {
    localStorage.removeItem(this.storageKey);
  },

  getSummary() {
    return this.getAll();
  }

};

console.log("Digital Machine memory loaded.");
