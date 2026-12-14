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

## How results reach you

This works the same way as the Quadratics Review.

1. Students type their **first name** on the start page. Their work saves on their own device as they go, so they can close the page and come back on the same device with the same name.
2. On the last page they press **Submit results**. That sends their name, score and every answer to the same Google Form, so the row lands in the same response Sheet. Each row's Results starts with `Lesson: U5L2`, which is how the two lessons tell their rows apart. They can press **Submit again** after fixing answers, and **Download a copy** if the internet is down.
3. To see results, open the Sheet and choose **File → Download → Comma-separated values (.csv)**. Open the teacher view, enter the PIN, and choose **Open responses .csv**. It shows only this lesson's students (latest submission for each, unless you uncheck that), with every answer, graph, "correct / not yet," and whether they used Show me.
4. **Download CSV** saves a clean spreadsheet with one row per student and one column per step. **Answer key** lists every answer and sample written responses.

To have the teacher view load results by itself, publish the response Sheet to the web as CSV and paste that link into `resultsCsv` near the top of the script in `index.html`.

The Quadratics Review's teacher view was updated to skip rows that start with `Lesson:`, so its results stay the same.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page: start page, steps, checking, graph tool, submitting, teacher view, Form settings and PIN |
| `lesson.js` | All lesson content, one block per part: Learn boxes, questions, answers, hints and explanations |

To change a question, edit `lesson.js`, then change the `?v=1` on the `lesson.js` line in `index.html` (to `?v=2`, and so on) so browsers load the new version. The answers are in `lesson.js`, so a student who views the page source could find them.
