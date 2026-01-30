#!/usr/bin/env node

const commands = {
  'ls': {
    description: 'List directory contents',
    usage: 'ls [OPTIONS] [FILE]',
    commonFlags: {
      '-l': 'Use long listing format (detailed view)',
      '-a': 'Show hidden files (files starting with .)',
      '-h': 'Human-readable file sizes (with -l)',
      '-R': 'List subdirectories recursively',
      '-t': 'Sort by modification time, newest first'
    }
  },
  'cd': {
    description: 'Change directory',
    usage: 'cd [DIRECTORY]',
    examples: [
      'cd /home/user - Change to /home/user',
      'cd .. - Go up one directory',
      'cd ~ - Go to home directory',
      'cd - - Go to previous directory'
    ]
  },
  'rm': {
    description: 'Remove files or directories',
    usage: 'rm [OPTIONS] FILE...',
    commonFlags: {
      '-r': 'Remove directories recursively',
      '-f': 'Force removal without prompting',
      '-i': 'Prompt before every removal',
      '-rf': 'Recursively force remove (dangerous!)'
    },
    warning: '⚠️  Be careful! rm -rf can permanently delete files without recovery'
  },
  'cp': {
    description: 'Copy files and directories',
    usage: 'cp [OPTIONS] SOURCE DEST',
    commonFlags: {
      '-r': 'Copy directories recursively',
      '-i': 'Prompt before overwrite',
      '-v': 'Verbose mode (show what is being copied)',
      '-u': 'Copy only when source is newer than destination'
    }
  },
  'mv': {
    description: 'Move or rename files and directories',
    usage: 'mv [OPTIONS] SOURCE DEST',
    commonFlags: {
      '-i': 'Prompt before overwrite',
      '-v': 'Verbose mode',
      '-n': 'Do not overwrite existing file'
    }
  },
  'mkdir': {
    description: 'Create directories',
    usage: 'mkdir [OPTIONS] DIRECTORY...',
    commonFlags: {
      '-p': 'Create parent directories as needed',
      '-v': 'Print a message for each created directory'
    }
  },
  'pwd': {
    description: 'Print working directory',
    usage: 'pwd',
    examples: ['Displays the full path of the current directory']
  },
  'cat': {
    description: 'Concatenate and display file contents',
    usage: 'cat [OPTIONS] [FILE]...',
    commonFlags: {
      '-n': 'Number all output lines',
      '-b': 'Number non-empty output lines',
      '-s': 'Squeeze multiple blank lines into one'
    }
  },
  'grep': {
    description: 'Search for patterns in files',
    usage: 'grep [OPTIONS] PATTERN [FILE]...',
    commonFlags: {
      '-i': 'Case-insensitive search',
      '-r': 'Recursively search directories',
      '-n': 'Show line numbers',
      '-v': 'Invert match (show non-matching lines)',
      '-c': 'Count matching lines'
    }
  },
  'chmod': {
    description: 'Change file permissions',
    usage: 'chmod [OPTIONS] MODE FILE...',
    examples: [
      'chmod 755 file - rwxr-xr-x (owner: all, group/others: read+execute)',
      'chmod +x file - Add execute permission',
      'chmod -w file - Remove write permission'
    ]
  },
  'chown': {
    description: 'Change file owner and group',
    usage: 'chown [OPTIONS] OWNER[:GROUP] FILE...',
    commonFlags: {
      '-R': 'Recursively change ownership'
    }
  },
  'ps': {
    description: 'Report process status',
    usage: 'ps [OPTIONS]',
    commonFlags: {
      'aux': 'Show all processes in detailed format',
      '-ef': 'Show all processes in full format'
    }
  },
  'kill': {
    description: 'Send signal to a process',
    usage: 'kill [OPTIONS] PID...',
    commonFlags: {
      '-9': 'Force kill (SIGKILL)',
      '-15': 'Terminate gracefully (SIGTERM, default)'
    }
  },
  'tar': {
    description: 'Archive files',
    usage: 'tar [OPTIONS] FILE...',
    commonFlags: {
      '-c': 'Create archive',
      '-x': 'Extract archive',
      '-v': 'Verbose output',
      '-f': 'Specify archive file name',
      '-z': 'Compress with gzip'
    },
    examples: [
      'tar -czf archive.tar.gz folder/ - Create compressed archive',
      'tar -xzf archive.tar.gz - Extract compressed archive'
    ]
  },
  'find': {
    description: 'Search for files in directory hierarchy',
    usage: 'find [PATH] [OPTIONS]',
    examples: [
      'find . -name "*.txt" - Find all .txt files',
      'find /home -type d - Find all directories',
      'find . -mtime -7 - Find files modified in last 7 days'
    ]
  },
  'sudo': {
    description: 'Execute command as superuser',
    usage: 'sudo COMMAND',
    warning: '⚠️  Be careful! Running commands with sudo has full system privileges'
  }
};

function explainCommand(commandName) {
  const cmd = commands[commandName];
  
  if (!cmd) {
    console.log(`❌ Command "${commandName}" not found in database.`);
    console.log(`\nTry 'explain list' to see all available commands.`);
    return;
  }

  console.log(`\n📖 ${commandName.toUpperCase()}`);
  console.log('─'.repeat(50));
  console.log(`\n${cmd.description}\n`);
  console.log(`Usage: ${cmd.usage}\n`);

  if (cmd.commonFlags) {
    console.log('Common Flags:');
    for (const [flag, desc] of Object.entries(cmd.commonFlags)) {
      console.log(`  ${flag.padEnd(10)} ${desc}`);
    }
    console.log();
  }

  if (cmd.examples) {
    console.log('Examples:');
    cmd.examples.forEach(example => {
      console.log(`  • ${example}`);
    });
    console.log();
  }

  if (cmd.warning) {
    console.log(`${cmd.warning}\n`);
  }
}

function listCommands() {
  console.log('\n📚 Available Commands:\n');
  console.log('─'.repeat(50));
  
  const sorted = Object.entries(commands).sort();
  sorted.forEach(([name, data]) => {
    console.log(`  ${name.padEnd(12)} ${data.description}`);
  });
  
  console.log('\n💡 Usage: explain <command-name>');
  console.log('   Example: explain rm\n');
}

function showHelp() {
  console.log(`
Linux Command Explainer
━━━━━━━━━━━━━━━━━━━━━━━

A simple CLI tool to explain common Linux commands.

Usage:
  explain <command>     Show explanation for a command
  explain list          List all available commands
  explain --help        Show this help message

Examples:
  explain rm            Explain the 'rm' command
  explain ls            Explain the 'ls' command
  `);
}

// Main
const args = process.argv.slice(2);

if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
  showHelp();
} else if (args[0] === 'list') {
  listCommands();
} else {
  explainCommand(args[0]);
}
