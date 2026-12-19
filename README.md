# Calculi_Romani_IBM_BOB_Competition_SPM
Roman Numeral Multiplication for educators, students, mathematicians, historians and psychologists.
Link to Loom presentation: https://www.loom.com/share/0fe53d61519445f88c00c29db4a30717


# Calculi Romani

**Multiply Roman numerals the way a Roman counting board did: no converting to 1, 2, 3 and back.**

Type two numerals, press **Cast the Tokens**, and watch the board split each numeral into its symbols, drop tokens into denomination bowls, trade five I's for a V, two V's for an X and so on up, then spell the answer.

**Try it:** https://salvatoremacchia777-boop.github.io/Calculi_Romani_IBM_BOB_Competition_SPM/ · **Demo video:** https://www.loom.com/share/0fe53d61519445f88c00c29db4a30717 · **Walkthrough:** [How it works (PDF)](Calculi_Romani_How_it_Works.pdf)

![XVII x VI on the board: the answer CII read from the tokens](screenshot.png)

## Why

Roman numeral multiplication is usually taught as "convert to modern numbers, multiply, convert back." That skips the part worth seeing: how the system itself works. Calculi Romani lets teachers and students watch it happen inside the system, one step at a time or all at once, with no counting board to buy.

## Does it work?

Yes. The board was run on every product from I x I to MMMCMXCIX x MMMCMXCIX, almost 16 million of them, and got every one right. To rerun it: `node checks/check_all_products.js`.

## What's inside

- **The Board**: the calculator, in continuous or step-by-step mode
- **The Proof**: why the method always works
- **The Table**: the 7 x 7 table the trades come from
- **The Method**: the six steps, for learning it by hand
- **The History**: counting boards and calculi, the pebbles behind the word "calculate"

Also in this repo:

- [How it works (PDF)](Calculi_Romani_How_it_Works.pdf): a step-by-step walkthrough
- [Brand guidelines (PDF)](Calculi_Romani_Brand_Guidelines.pdf)
- [The Scribe's Compendium](docs/scribes-compendium.html): the full rule book for the arithmetic
- [ROMAN_NUMERAL.xlsx](ROMAN_NUMERAL.xlsx): the original multiplication table

## Credits

Method and table by Salvatore Macchia. Built with IBM Bob for the IBM AI Builders Challenge (Wildcard), 2026.
