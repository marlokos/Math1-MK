# Unit 5 Lesson 2: Describing and Graphing Situations (self-guided)

**Student link:** https://marlokos.github.io/Math1-MK/unit5-lesson2/
**Teacher view:** https://marlokos.github.io/Math1-MK/unit5-lesson2/#teacher (PIN 3109, same as the Quadratics Review)

Students do this whole lesson on their own, without teacher instruction. Each part opens with a **Learn** box that teaches the idea with a worked example. The big questions from the printed lesson are broken into small steps, and students press **Check** after each one. A **Hint** button is on most steps. After two wrong tries a **Show me** button reveals the answer and why, so no student gets stuck. Nothing on the page shows a time.

Standards: **NC.M1.F-IF.1** and **NC.M1.F-IF.4**.

Learning targets:
- I can make sense of descriptions and graphs of functions and explain what they tell us about situations.
- I can explain when a relationship between two quantities is a function.
- I can identify independent and dependent variables in a function and use words and graphs to represent the function.

## The parts

| Part | What students do |
| --- | --- |
| Start here | Learning targets in student words, how Check, Hint and Show me work, one practice question |
| Warm-up: Bagel Shop | Find the deal combination behind each of the four totals, fill in the best-price table, then learn what a function is and decide whether "best price" and "any price paid" are functions |
| Activity 1: Be Right Back! | Learn to read a distance-time graph (up, flat, down, steep), pull the facts out of the dog story, pick a day, draw its graph on a tap-to-plot grid (two points are already placed), describe it with sentence starters, match three graphs to the three days |
| Activity 2: Talk about a Function | Learn independent and dependent variables with the "depends on" test, practice on the airplane example, then choose barks or distance walked, name the variables, write "___ is a function of ___," and graph the running total |
| Practice 1 | Parking ($3 an hour, $12 maximum): variables, sentence, table, graph, meaning of a point, why time is not a function of cost. Burger menu: list the prices, decide if it is a function. Inputs, letters and units (select all) |
| Practice 2 | Panthers score table (points gained, touchdowns and field goals, then a story), ribbon prices, the vertical line test and five function / not-a-function items, Noah's afternoon graph, the 20%-off book sale |
| Wrap-up | Lesson summary, 1–4 self-rating on each learning target, finish-the-sentence definition with examples, an optional question |

## Class codes

Students type their **first name** and their teacher's **class code** when they sign in:

| Teacher | Class code |
| --- | --- |
| Kosan | KOSA |
| Barrera | BARR |
| Crouch | CROU |
| Jones | JONE |

In the teacher view, each teacher enters **their class code and the PIN (3109)**. They see only their own students, and **Download CSV** gives just their class. Enter **ALL** as the code to see every class together (the CSV then has a Class column for sorting). **Switch class** goes back to the code screen. To add or rename a class, edit `CLASSES` near the top of the script in `index.html`.

## Getting the results (CSV)

1. Students type their **first name** and work. Their work saves as they go, both on their device and to the class list your teacher view reads (the same Firebase database as the other Math 1 activities). On the last page they press **Submit results**, which also sends a copy to the Quadratics Review's Google Form, just like that activity.
2. Open **https://marlokos.github.io/Math1-MK/unit5-lesson2/#teacher** and enter your class code and PIN **3109**. Students appear as soon as they start and update live, marked **Working** or **Submitted**.
3. Press **Download CSV**. You get one row per student: name, status, checked correct, steps done, right on first try, Show me used, then a column for every step's answer and a column saying whether it was correct.

Click a student to see every answer, with their graphs redrawn. **Answer key** lists every answer and sample written responses. At the bottom, **Backup: open a responses .csv** adds any submitted rows from the Google Sheet if a student's work didn't reach the class list.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page: start page, steps, checking, graph tool, saving, submitting, teacher view, database and Form settings, PIN |
| `lesson.js` | All lesson content, one block per part: Learn boxes, questions, answers, hints and explanations |

To change a question, edit `lesson.js`, then raise the `?v=` number on the `lesson.js` line in `index.html` (`?v=3`, and so on) so browsers load the new version. The answers are in `lesson.js`, so a student who views the page source could find them.
