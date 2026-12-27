
/*
  DIGITAL MACHINE
  Main application controller
  Version 0.2.0
*/

const DigitalMachine = {

  version: "0.2.0",

  initialized: false,

  init() {
    if (this.initialized) return;

    this.initialized = true;

    console.log("Digital Machine initialized.");

    this.showWelcome();
  },

  showWelcome() {
    const response = document.getElementById("response");

    if (!response) return;

    response.style.display = "block";

    response.textContent =
      "Digital Machine is ready. Your AI engine will be connected next.";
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
  response.textContent = "Analyzing your request...";

  const result = await DigitalAI.processCommand(command);

  response.textContent =
    result.success
      ? result.message
      : result.message;
}

    response.style.display = "block";

    response.textContent =
      "Your command has been received: " + command +
      ". AI connection is coming soon.";

    console.log("Command received:", command);
  }

};

function sendCommand() {
  DigitalMachine.sendCommand();
}

document.addEventListener("DOMContentLoaded", () => {
  DigitalMachine.init();
});
