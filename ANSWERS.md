
# React Quiz Arena: Answers

Name:
GitHub username:

## Part B · Predict, then run

Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1:– I think there will be two requests because React StrictMode can run the effect twice during development.


P2– I think the application will show an error message because the requested file does not exist.



P3: I think the page will show an error because the reducer does not recognize the incorrect action type `strat`.



P4:I think I will get zero points because A string of HTML is the wrong answer. The selected option will turn red, while the correct answer turns green.



P5: I think the Next button will appear but will not receive focus because the button does not exist yet when the click handler tries to access its reference.


P6:I think React will stop the interval when the game finishes because the Timer component will be removed and its cleanup function will run.

P7: I think two seconds will disappear for every real second because removing the cleanup allows multiple intervals to run at the same time
P8: I think each component will have its own state even if they use the same localStorage key. They will not automatically share updates with each other.
P9: I think Hooks should only be called at the top level of a React component or custom Hook. This keeps the order of Hooks consistent whenever the component renders.
P10:I think the page will go blank because Header uses useContext to get the difficulty, but moving it outside SettingsContext means it cannot access the provided value. This could cause an error when reading difficulty.

## Part C · Bug hunt

For each bug: what you saw, why it happened, and how you fixed it.

Bug 1 – The page is blank

What I saw:
When I added the PlayerCard component, the application displayed a blank page.

Why it happened:
The giveBonus() function was called immediately during rendering because of onClick={giveBonus()}. This caused repeated state updates and too many re-renders.

Fix:
Change onClick={giveBonus()} to onClick={giveBonus} so the function only executes when the button is clicked.

Bug 2 – The name box loses focus

What I saw:

When I typed my name, the input field lost focus after every letter.

Why it happened:

The NameField component was declared inside PlayerCard. React treated it as a new component during every render, causing the input to be recreated.

Fix:

I moved NameField outside PlayerCard and passed name and setName through props. This prevents the component from being recreated during every render.Bug 2 – The name box loses focus

What I saw:

When I typed my name, the input field lost focus after every letter.

Why it happened:

The NameField component was declared inside PlayerCard. React treated it as a new component during every render, causing the input to be recreated.

Fix:

I moved NameField outside PlayerCard and passed name and setName through props. This prevents the component from being recreated during every render.
Bug 3 – Bonus adds only 1 XP
What I saw:

When I clicked Bonus +5 XP, the XP increased by only 1 instead of 5.

Why it happened:

The loop used setXp(xp + 1). All updates used the same old state value because React batches state updates.

Fix:

I used a functional state update: setXp((currentXp) => currentXp + 1). This allows React to apply all five updates correctly.
Bug 4 – Badges appear late

What I saw:

When I clicked Earn a badge, the badge did not appear immediately.

Why it happened:

The push() method directly modified the existing badges array instead of creating a new array. React did not properly detect the state change.

Fix:

I used the spread operator to create a new array and added the new badge using a functional state update.
Bug 5 – A lone 0 appears

What I saw:

A zero appeared below the buttons even though I had not earned any badges.

Why it happened:

The expression badges.length && (...) returned zero when the array was empty. React rendered that zero on the page.

Fix:

I changed the condition to badges.length > 0 && (...) so the badge list only appears when badges exist.
