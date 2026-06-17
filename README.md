What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
getElementById() → Selects one element by its unique ID. getElementsByClassName() → Selects all elements with a specific class
querySelector() → Selects the first element that matches a CSS selector. querySelectorAll() → Selects all elements that match a CSS selector (returns a NodeList).

How do you create and insert a new element into the DOM?
const newElement = document.createElement("p"); 
newElement.textContent = "Hello World!";       
document.body.appendChild(newElement); 

What is Event Bubbling? And how does it work?
Event Bubbling is a JavaScript event propagation mechanism where an event starts from the target element and then moves upward through its parent elements until it reaches the document.


What is Event Delegation in JavaScript? Why is it useful?
Event Delegation is a technique where you attach a single event listener to a parent element instead of adding listeners to multiple child elements.

What is the difference between preventDefault() and stopPropagation() methods?
preventDefault() - Stops the browser's default action
stopPropagation() - Stops the event from bubbling or propagating to parent elements
