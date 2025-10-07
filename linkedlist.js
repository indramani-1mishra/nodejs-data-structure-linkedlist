import readline from 'readline/promises';
import chalk from 'chalk';
import figlet from 'figlet';

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.start = null;
    this.size = 0;
  }

  addFromLast(value) {
    const newNode = new Node(value);
    if (!this.start) {
      this.start = newNode;
    } else {
      let temp = this.start;
      while (temp.next !== null) temp = temp.next;
      temp.next = newNode;
    }
    this.size++;
    console.log(chalk.greenBright(`✅ ${value} added at the end.`));
  }

  addFromStart(value) {
    const newNode = new Node(value);
    newNode.next = this.start;
    this.start = newNode;
    this.size++;
    console.log(chalk.greenBright(`✅ ${value} added at the start.`));
  }

  show() {
    if (!this.start) {
      console.log(chalk.red("⚠️ List is empty"));
      return;
    }
    let temp = this.start;
    let result = chalk.cyanBright("List: ");
    while (temp !== null) {
      result += chalk.yellow(`${temp.value} -> `);
      temp = temp.next;
    }
    console.log(result + chalk.gray("null"));
  }

  remove(value) {
    if (!this.start) {
      console.log(chalk.red("⚠️ List is empty"));
      return;
    }
    if (this.start.value === value) {
      this.start = this.start.next;
      this.size--;
      console.log(chalk.green(`🗑️ ${value} removed`));
      return;
    }

    let temp = this.start;
    while (temp.next !== null && temp.next.value !== value) temp = temp.next;

    if (temp.next === null) {
      console.log(chalk.red(`❌ Value '${value}' not found`));
      return;
    }

    temp.next = temp.next.next;
    this.size--;
    console.log(chalk.green(`🗑️ ${value} removed`));
  }

  searchValue(value) {
    let temp = this.start;
    while (temp !== null) {
      if (temp.value === value) {
        console.log(chalk.greenBright(`🔍 ${value} is present in the list`));
        return true;
      }
      temp = temp.next;
    }
    console.log(chalk.redBright(`🔎 ${value} is not present in the list`));
    return false;
  }

  clear() {
    this.start = null;
    this.size = 0;
    console.log(chalk.magentaBright("🧹 List cleared successfully"));
  }

  getSize() {
    console.log(chalk.blueBright(`📏 Size of the list: ${this.size}`));
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const list = new SinglyLinkedList();

console.log(chalk.yellow(figlet.textSync("Linked List App", { horizontalLayout: 'full' })));

// 👇 main function with async/await
async function takeInput() {
  while (true) {
    console.log(chalk.bold.cyanBright(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${chalk.yellow("Choose an operation:")}
1️⃣  Add from last
2️⃣  Add from front
3️⃣  Remove node
4️⃣  Search value
5️⃣  Display
6️⃣  Clear list
7️⃣  Get size
8️⃣  Exit
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`));

    const choice = Number(await rl.question(chalk.bold("👉 Enter your choice: ")));

    if (choice === 8) {
      console.log(chalk.greenBright("👋 Exiting program..."));
      rl.close();
      break;
    }

    let element;
    if ([1, 2, 3, 4].includes(choice)) {
      element = await rl.question(chalk.yellow("✍️  Enter the element: "));
    }

    handleChoice(choice, element);
  }
}

function handleChoice(cho, element) {
  switch (cho) {
    case 1:
      list.addFromLast(element);
      break;
    case 2:
      list.addFromStart(element);
      break;
    case 3:
      list.remove(element);
      break;
    case 4:
      list.searchValue(element);
      break;
    case 5:
      list.show();
      break;
    case 6:
      list.clear();
      break;
    case 7:
      list.getSize();
      break;
    default:
      console.log(chalk.red("❌ Invalid choice. Try again."));
  }
}

takeInput();
