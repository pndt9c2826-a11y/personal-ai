
/*
 DIGITAL MACHINE
 AI Command Engine
 Version 0.4.0
*/

const DigitalAI = {

  version: "0.4.0",

  analyzeCommand(command) {

    if (!command || typeof command !== "string") {
      return {
        success: false,
        message: "Please enter a valid command."
      };
    }

    const text = command.toLowerCase();

    let category = "general";

    if (
      text.includes("research") ||
      text.includes("investigate") ||
      text.includes("analyze")
    ) {
      category = "research";
    }

    else if (
      text.includes("gig") ||
      text.includes("job") ||
      text.includes("work") ||
      text.includes("opportunity")
    ) {
      category = "gigs";
    }

    else if (
      text.includes("safari") ||
      text.includes("browser") ||
      text.includes("website")
    ) {
      category = "browser";
    }

    else if (
      text.includes("remember") ||
      text.includes("save")
    ) {
      category = "memory";
    }

    return {
      success: true,
      category: category,
      originalCommand: command,
      timestamp: new Date().toISOString()
    };
  },

  async processCommand(command) {

    const analysis = this.analyzeCommand(command);

    if (!analysis.success) {
      return analysis;
    }

    if (analysis.category === "memory") {
      if (typeof AIMemory !== "undefined") {
        AIMemory.save(
          "last_memory_command",
          command
        );
      }
    }

    return {
      success: true,
      category: analysis.category,
      message: this.getResponse(analysis.category),
      command: command
    };
  },

  getResponse(category) {

    const responses = {
      research:
        "Your research request has been identified. The research engine will be connected next.",

      gigs:
        "Your gig search request has been identified. The opportunity engine will be connected next.",

      browser:
        "Your browser request has been identified. Safari integration is coming next.",

      memory:
        "Your memory request has been identified.",

      general:
        "I received your instruction. Your AI intelligence engine is being developed."
    };

    return responses[category] || responses.general;
  }

};

console.log("Digital Machine AI command engine loaded.");
