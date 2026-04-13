#!/usr/bin/env node

const path = require('path');
const os = require('os');
const fs = require('fs-extra');
const { Select } = require('enquirer');
const chalk = require('chalk');
const ora = require('ora');

const asciiArt = `
      ___             ___             ___
     [o o]           [o o]           [o o]
    /|[=]|\\         /|[=]|\\         /|[=]|\\
     |_|_|           |_|_|           |_|_|
 _____________________________________________
|                                             |
|         AGENT COUNCIL INSTALLATION          |
|_____________________________________________|
`;

async function main() {
  console.clear();
  console.log(chalk.cyan(asciiArt));
  console.log(chalk.bold.white('Welcome to the Agent Council Skill Installer!\\n'));

  const HOME = os.homedir();
  const CWD = process.cwd();

  const choices = [
    { name: 'local-claude', message: 'Local Project (.claude/skills)', hint: './.claude/skills/agent-council' },
    { name: 'local-agents', message: 'Local Project (.agents/skills)', hint: './.agents/skills/agent-council' },
    { name: 'global-claude', message: 'Global Claude Dir (~/.claude/skills)', hint: '~/.claude/skills/agent-council' },
    { name: 'global-agents', message: 'Global Agents Dir (~/.agents/skills)', hint: '~/.agents/skills/agent-council' }
  ];

  const targetMapping = {
    'local-claude': path.join(CWD, '.claude/skills/agent-council'),
    'local-agents': path.join(CWD, '.agents/skills/agent-council'),
    'global-claude': path.join(HOME, '.claude/skills/agent-council'),
    'global-agents': path.join(HOME, '.agents/skills/agent-council')
  };

  const prompt = new Select({
    name: 'target',
    message: 'Where would you like to install the Agent Council skill?',
    choices: choices
  });

  try {
    const answer = await prompt.run();
    const targetPath = targetMapping[answer];
    
    console.log(); // Spacing
    const spinner = ora('Installing Agent Council skill...').start();

    // The skill source is expected to be adjacent to 'bin' in the package
    const sourcePath = path.join(__dirname, '../skill');

    if (!fs.existsSync(sourcePath)) {
      spinner.fail(chalk.red(`Source skill directory not found at: ${sourcePath}`));
      console.log(chalk.yellow('Make sure the NPM package is structured correctly.'));
      process.exit(1);
    }

    try {
      // Ensure target directory exists and copy contents recursively
      await fs.ensureDir(targetPath);
      await fs.copy(sourcePath, targetPath, { overwrite: true });

      spinner.succeed(chalk.green(`Successfully installed to ${targetPath}`));

      console.log('\\n' + chalk.bold.blue('Next Steps:'));
      console.log('1. Open your terminal where you run AI queries.');
      console.log('2. Type ' + chalk.magenta.bold('/council') + ' to run a deliberation.');
      console.log('3. Example: ' + chalk.magenta('/council "How should we architect the notifications?"'));
      console.log();

    } catch (err) {
      spinner.fail(chalk.red('Failed to copy files.'));
      console.error(err);
      process.exit(1);
    }

  } catch (err) {
    if (err === '') {
      console.log(chalk.gray('\\nInstallation cancelled.'));
    } else {
      console.error(chalk.red('An error occurred during prompt:'), err);
    }
  }
}

main().catch(console.error);
