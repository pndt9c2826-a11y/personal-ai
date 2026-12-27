
/*
 DIGITAL MACHINE
 Main Application Controller
 Version 0.5.0
*/

const DigitalMachine = {

  version: "0.5.0",
  initialized: false,

  init() {
    if (this.initialized) return;

    this.initialized = true;

    console.log("Digital Machine is online.");

    const response = document.getElementById("response");

    if (response) {
      response.style.display = "block";
      response.textContent =
        "Welcome to Digital Machine. Your command system is ready.";
    }

    this.showHistory();
  },

  async sendCommand() {

    const input = document.getElementById("command");
    const response = document.getElementById("response");

    if (!input || !response) return;

    const command = input.value.trim();

    if (!command) {
      response.style.display = "block";
      response.textContent = "Please enter a command.";
      return;
    }

    response.style.display = "block";
    response.textContent = "Processing your request...";

    try {

      if (typeof DigitalAI === "undefined") {
        throw new Error("AI command engine is not loaded.");
      }

      const result = await DigitalAI.processCommand(command);

      if (!result.success) {
        response.textContent = result.message;
        return;
      }

      response.textContent =
        "DIGITAL MACHINE\n\n" +
        "Request: " + command + "\n\n" +
        "Category: " + result.category + "\n\n" +
        result.message;

      if (typeof AIMemory !== "undefined") {

        AIMemory.save("last_command", command);

        AIMemory.save("last_category", result.category);

      }

      this.saveHistory(command, result);

      input.value = "";

      console.log("Command processed:", result);

    } catch (error) {

      console.error("Command error:", error);

      response.textContent =
        "Something went wrong while processing your command. " +
        "Please try again.";

    }

  },

  saveHistory(command, result) {

    try {

      const history = JSON.parse(
        localStorage.getItem("digital_machine_history") || "[]"
      );

      history.push({
        command: command,
        category: result.category,
        response: result.message,
        timestamp: new Date().toISOString()
      });

      localStorage.setItem(
        "digital_machine_history",
        JSON.stringify(history.slice(-30))
      );

    } catch (error) {

      console.error("History save error:", error);

    }

  },

  showHistory() {

    try {

      const history = JSON.parse(
        localStorage.getItem("digital_machine_history") || "[]"
      );

      console.log("Previous commands:", history);

    } catch (error) {

      console.error("History read error:", error);

    }

  }

};

function sendCommand() {
  DigitalMachine.sendCommand();
}

document.addEventListener("DOMContentLoaded", () => {
  DigitalMachine.init();
});

console.log("Digital Machine application loaded.");
