# Project Title

Dynamic Content Creation

## Description

In this lab, you will create a dynamic shopping cart application to practice and reinforce your DOM manipulation skills. The application will allow users to add, update, and remove items dynamically while keeping track of the total price. This lab focuses on modifying elements, creating and appending new elements, and updating content dynamically using JavaScript.

## Getting Started

Dynamically create and manipulate DOM elements to build interactive features.
Update the DOM to reflect changes in user input, such as quantity updates and price calculations.
Use event handling to implement interactivity for adding, updating, and removing items.
Use efficient DOM manipulation techniques to minimize performance bottlenecks.

## Reflection Questions

1. How did you dynamically create and append new elements to the DOM?
I created a container in my html to append to. In my app.js, i used the createElement method to create a li. I used innerHTML to set the content of the elements, 

2. What steps did you take to ensure accurate updates to the total price?

First: I Initialize total price variable, 
Second: I created a Function to calculate and update total price in the cart
Third: I Store the product price as a custom data attribute on the <li>, then I Get price from the data attribute
Forth: I Get quantity value from input
Fifth: Add product of price * quantity to total
Sixth: Display total price in the <span> element (rounded to 2 decimal places)
Seventh: I called the function that calculated total at the very end inside the code block that removes items. This Recalculate total price after removal of an item


3. How did you handle invalid input for product name or price?
I have an if statement to check if the price is finite or NaN, and alert the user to "enter a valid Number" or if the input fields are empty to alert the user to to "fill out all field". However, i could NOT figure out how to validate the product text input. I have the user manually put in the product and the price. This was an easier process in the given time. If i had more than 48hrs i would have used dataset to set prices and shoping list in an object that the user can pick from.

4. What challenges did you face when implementing the remove functionality?
Making sure the total price adjust with the removal of items from cart. 

## Acknowledgments
https://www.w3schools.com/jsref/event_target.asp

https://www.w3schools.com/jsref/met_element_closest.asp

https://developer.mozilla.org/en-US/docs/Web/API/Element/closest

https://www.w3schools.com/jsref/event_onchange.asp

https://www.w3schools.com/jsref/jsref_number_nan.asp

https://www.w3schools.com/jsref/jsref_isFinite.asp

https://www.youtube.com/watch?v=Pt8RyyUWCtM

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals

https://www.w3schools.com/jsref/jsref_foreach.asp

http://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset

https://developer.mozilla.org/en-US/docs/Web/API/Node/lastChild

https://www.w3schools.com/Jsref/prop_node_lastchild.asp

https://www.w3schools.com/jsref/met_node_removechild.asp
