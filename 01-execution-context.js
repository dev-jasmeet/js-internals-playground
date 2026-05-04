/**
 * declaring same variable twice will lead to an error
 * let message = "This";
 *  repeated 'let' leads to an error
 * let message = "That"; // SyntaxError: 'message' has already been declared
 *
 * let 1a; // cannot start with a digit
 * let my-name; // hyphens '-' aren't allowed in the name
 *
 * A variable declared inside a function is only visible inside that function.
 *
 * The outer variable is only used if there’s no local one.
 * If a same-named variable is declared inside the function then it shadows the outer one.
 *
 * A parameter is the variable listed inside the parentheses in the function declaration (it’s a declaration time term).
 * An argument is the value that is passed to the function when it is called (it’s a call time term).
 *
 *
 */

/**
 * Nullish coalescing operator: ??
 * We can rewrite result = a ?? b using the operators that we already know, like this:
 * result = (a !== null && a !== undefined) ? a : b;
 */

/**
 * Variable scope, closure or execution context
 * https://javascript.info/closure
 *
 * In JavaScript, every running function, code block {...}, and the script as a whole have an internal (hidden) associated object known as the Lexical Environment.
 * The Lexical Environment object consists of two parts:
 * Environment Record – an object that stores all local variables as its properties (and some other information like the value of this).
 * A reference to the outer lexical environment, the one associated with the outer code.
 *
 * 1. for variables
 * When the script starts, the Lexical Environment is pre-populated with all declared variables.
 * Initially, they are in the “Uninitialized” state. That’s a special internal state, it means that the engine knows about the variable, but it cannot be referenced until it has been declared with let. It’s almost the same as if the variable didn’t exist.
 * Then let phrase definition appears. There’s no assignment yet, so its value is undefined. We can use the variable from this point forward.
 * phrase is assigned a value.
 * phrase changes the value.
 *
 * 2. for functions
 * A function is also a value, like a variable.
 * The difference is that a Function Declaration is instantly fully initialized.
 * When a Lexical Environment is created, a Function Declaration immediately becomes a ready-to-use function (unlike let, that is unusable till the declaration).
 * Naturally, this behavior only applies to Function Declarations, not Function Expressions where we assign a function to a variable, such as let say = function(name)....
 *
 * When the code wants to access a variable – the inner Lexical Environment is searched first, then the outer one, then the more outer one and so on until the global one.
 */

/**
 * A closure is a function that remembers its outer variables and can access them.
 * That is: they automatically remember where they were created using a hidden [[Environment]] property, and then their code can access outer variables.
 */

/**
 * All functions remember the Lexical Environment in which they were made. Technically, there’s no magic here: all functions have the hidden property named [[Environment]], that keeps the reference to the Lexical
 * Environment where the function was created.
 * So, counter.[[Environment]] has the reference to {count: 0} Lexical Environment. That’s how the function remembers where it was created, no matter where it’s called. The [[Environment]] reference is set once and forever at function creation time.
 * Later, when counter() is called, a new Lexical Environment is created for the call, and its outer Lexical Environment reference is taken from counter.[[Environment]]:
 * Now when the code inside counter() looks for count variable, it first searches its own Lexical Environment (empty, as there are no local variables there), then the Lexical Environment of the outer makeCounter() call, where it finds and changes it.
 */
function makeCounter() {
  let count = 0;

  return function () {
    return count++;
  };
}

let counter = makeCounter();

/**
 * A Lexical Environment object dies when it becomes unreachable (just like any other object). In other words, it exists only while there’s at least one nested function referencing it.
 * In the code below, after the nested function is removed, its enclosing Lexical Environment (and hence the value) is cleaned from memory:
 */
function f() {
  let value = 123;

  return function () {
    alert(value);
  };
}

let g = f(); // while g function exists, the value stays in memory

g = null; // ...and now the memory is cleaned up

/**
 *
 * As we’ve seen, in theory while a function is alive, all outer variables are also retained.
 * But in practice, JavaScript engines try to optimize that. They analyze variable usage and if it’s obvious from the code that an outer variable is not used – it is removed.
 * An important side effect in V8 (Chrome, Edge, Opera) is that such variable will become unavailable in debugging.
 * Try running the example below in Chrome with the Developer Tools open.
 * When it pauses, in the console type alert(value).
 */
function f() {
  let value = Math.random();

  function g() {
    debugger; // in console: type alert(value); No such variable!
  }

  return g;
}

let g = f();
g();


function func() {
  // the local variable x is known to the engine from the beginning of the function,
  // but "uninitialized" (unusable) until let ("dead zone")
  // hence the error

  console.log(x); // ReferenceError: Cannot access 'x' before initialization

  let x = 2;
}

/**
 * some very important and interesting questions are there related to closure: https://javascript.info/closure
 */