# Unit 7: Introduction to Factoring (self-guided)

**Student link:** https://marlokos.github.io/Math1-MK/unit7-factoring-intro/
**Teacher view:** https://marlokos.github.io/Math1-MK/unit7-factoring-intro/#teacher (class code + PIN 3109)

Students work through this on their own, one step at a time, like the "Undo It!" activity:
- Students can jump to any part with the buttons at the top. Finished parts show ✓.
- Inside a part, the next step appears only after the current one is right.
- Choice questions are buttons that check right away, with feedback for each wrong choice.
- Parts 1 and 3 use a fill-in **box (area) model**: distributing fills the boxes, and factoring fills the top and side.

 Each part opens with a **Learn** box and a worked example, then builds from small fill-in steps to full problems. Every step has **Check**, most have a **Hint**, and after two tries **Show me** reveals the answer. When students type a factored answer, the page multiplies it back out and tells them what went wrong. For example: "your answer multiplies out to x² + 6x + 8," "(4x − 2) still has a common factor of 2," or "(2x² + 5x − 3) can still be factored."

## The sequence

| Part | What students do |
| --- | --- |
| Start here | Goals, how the page works, practice typing x² and parentheses |
| 1. Multiply ↔ Factor | Box model for distributing (2(x + 5), 3(x − 4), x(x + 6), 2x(x + 3)) with "so the answer is…" buttons, one without the box, then the box backward: the products are given and students find what goes on top. Ends with checking a factored form by multiplying |
| 2. Finding the GCF | Common factors of 12 and 18, then the greatest; a short GCF practice table; x-powers one at a time (x³ and x², x² and 5…); number and x part together for seven expressions; a common-mistake question |
| 3. Factor out the GCF | Problems worked in 3 steps: find the GCF (the side), divide in the box (the top), write GCF(top). Three with the box, one without, then eight on their own |
| 4. Factor by Grouping | Splitting 4 terms into 2 terms + 2 terms (color-coded Group 1 / Group 2, shown on every problem, plus two "which split is right?" questions, one about keeping signs). A group as the common factor (three button questions). Then a color-coded lesson on what goes in the second parentheses: the terms outside the matching group, signs included, read down the side of a box. Students name the outside terms for two examples (one with a minus), do five quick "(x + 5)( ? )" questions, then type one and the warm-up problem. Then 5 problems that fade support: Problem 1 broken into every step (choose the groups, GCF of each group, take it out, check the parentheses match, what is left, write it). Problem 2 with fill-ins. Problem 3 with a negative GCF. Problems 4–5 with a number in front of x². Then 4 on their own |
| 5. Multiply & Add Puzzles | Diamond puzzles: list factor pairs, a sign-rules table, then 8 puzzles with positive and negative products and sums |
| 6. The a·c Method | Two fully guided trinomials (find a, b, c, a·c → diamond → split the middle term → group), one with less help, the a = 1 shortcut, independent problems, GCF-first (4x² + 10x − 6), and an optional challenge |
| Wrap-up | Factoring flowchart, a final "factor completely" problem, a 1–4 self-rating on each of the four skills, an optional question |

## Class codes

Students type their **first name** and their teacher's **class code** when they sign in:

| Teacher | Class code |
| --- | --- |
| Kosan | KOSA |
| Barrera | BARR |
| Crouch | CROU |
| Jones | JONE |

In the teacher view, each teacher enters **their class code and the PIN (3109)**. They see only their own students, and **Download CSV** gives just their class. Enter **ALL** as the code to see every class together (the CSV then has a Class column for sorting). **Switch class** goes back to the code screen. To add or rename a class, edit `CLASSES` near the top of the script in `index.html`.

## Results (CSV)

**Start over** (top bar) erases that student’s answers, after a confirm, and returns to the start page.

Students type their **first name** and class code, and their work saves as they go, both on their device and to the class list. Open the teacher view, enter the PIN, and you'll see each student live (Working or Turned in). Press **Download CSV** for one row per student with:

- score and steps done
- right on the first try, and Show me used
- every answer, and whether each was correct

Click a student to see all their work. **Answer key** lists every answer.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page: sign-in, checking (including the factoring checker), saving, teacher view, PIN |
| `lesson.js` | All content: Learn boxes, problems, answers, hints |

To change a problem, edit `lesson.js` and raise the `?v=` number on the `lesson.js` line in `index.html` so browsers load the new version.
