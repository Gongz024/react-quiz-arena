
# React Quiz Arena: Answers

Name:
GitHub username:

## Part B · Predict, then run

Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1:– I think there will be two requests because React StrictMode can run the effect twice during development.

Actually: Two requests for `questions.json` appeared in the Network tab because of React StrictMode.

P2– I think the application will show an error message because the requested file does not exist.

Actually: The page displayed "Could not load the questions." because the fetch request failed.

P3: I think the page will show an error because the reducer does not recognize the incorrect action type `strat`.

Actually: The application produced an error because the reducer received an unknown action type.

P4:I think I will get zero points because A string of HTML is the wrong answer. The selected option will turn red, while the correct answer turns green.

Actually: The score remained 0/120. The selected wrong answer turned red, the correct answer turned green, and the other choices faded.

P5: I think the Next button will appear but will not receive focus because the button does not exist yet when the click handler tries to access its reference.

Actually: The Console showed an error because `nextRef.current` was null when `.focus()` was called. The button needs to be focused after React renders it.
P6:I think React will stop the interval when the game finishes because the Timer component will be removed and its cleanup function will run.

P7: I think two seconds will disappear for every real second because removing the cleanup allows multiple intervals to run at the same time
P8:
P9:
P10:

## Part C · Bug hunt

For each bug: what you saw, why it happened, and how you fixed it.

Bug 1:
Bug 2:
Bug 3:
Bug 4:
Bug 5:
