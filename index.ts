import { Daytona } from "@daytonaio/sdk";

const daytona = new Daytona();

try {
  const sandbox = await daytona.create();

  const command1 = "claude plugin marketplace add https://github.com/daydreamsai/skills-market.git && claude plugin install lucid-agents-sdk@daydreams-skills";
  const command2 = "claude --dangerously-skip-permissions -p 'use the lucid-agents-sdk skills and tell me about lucid agents' --output-format stream-json --verbose";

  // Install Claude Code in the sandbox
  await sandbox.process.executeCommand("npm install -g @anthropic-ai/claude-code");

  const ptyHandle = await sandbox.process.createPty({
    id: "claude",
    onData: (data) => {
      process.stdout.write(data);
    },
  });

  await ptyHandle.waitForConnection();

  // Chain commands with && so they run sequentially
  ptyHandle.sendInput(
    `export ANTHROPIC_API_KEY=${process.env.ANTHROPIC_API_KEY} && ${command1} && ${command2}\n`
  );

  await ptyHandle.wait();

  // await sandbox.delete();
} catch (error) {
  console.error("Failed to run Claude Code in Daytona sandbox:", error);
}