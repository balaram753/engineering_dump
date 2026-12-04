# Code Snippets: 0 to Hero Edition

> No boring textbook walls of text. Just **simple, clear, punchy** explanations and copy-pasteable snippets taking you from **"What is a variable?"** to **"Yeah, I actually know what I'm doing"** in **C, C#, Python, Rust, and Bash**.

---

## Table of Contents

- [C — The Bare-Metal Boss](#c--the-bare-metal-boss)
- [C# — The Enterprise Speedrunner](#c--the-enterprise-speedrunner)
- [Python — Executable Pseudocode](#python--executable-pseudocode)
- [Rust — The Compiler That Loves You (Tough Love)](#rust--the-compiler-that-loves-you-tough-love)
- [Bash — Duct Tape of the Internet](#bash--duct-tape-of-the-internet)

---

## C — The Bare-Metal Boss

*C gives you a loaded shotgun aimed straight at your own foot—and the power to build operating systems and microcontrollers.*

### Level 0: Hello World & Variables
Your program starts at `main()`. No `main()`, no party.

```c
#include <stdio.h> // Gives us printf()

int main(void) {
    int level = 0;
    float gpa = 8.75f;
    char grade = 'A';

    printf("Level: %d | GPA: %.2f | Grade: %c\n", level, gpa, grade);
    return 0; // 0 means "everything went fine, boss"
}
```

### Level 1: Pointers (The Scary Part That's Actually Simple)
A variable holds a **value**. A pointer holds the **house address** of that value. `*` = "go inside that house", `&` = "give me the address of this house".

```c
#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a; // Grab value at address a
    *a = *b;       // Put b's value into a's house
    *b = temp;     // Put temp into b's house
}

int main(void) {
    int x = 10, y = 99;
    swap(&x, &y); // Pass addresses, not copies!
    printf("x = %d, y = %d\n", x, y); // x = 99, y = 10
    return 0;
}
```

### Level 2: Dynamic Memory (`malloc` & `free`)
Stack memory dies when a function ends. Heap memory (`malloc`) lives until **you** kill it (`free`). Forget `free()`, and your RAM cries.

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t n = 5;
    int *arr = (int *)malloc(n * sizeof(int)); // Rent 5 ints on the heap
    if (!arr) return 1; // Always check if the OS said "no"

    for (size_t i = 0; i < n; i++) arr[i] = (int)(i * 10);
    for (size_t i = 0; i < n; i++) printf("%d ", arr[i]);

    free(arr);  // Pay back the rent
    arr = NULL; // Burn the old key so you don't use it by mistake
    return 0;
}
```

### Level 3 (Hero): Bitwise Register Macros & Ring Buffer
Microcontrollers don't have `print("turn on LED")`. They have 8-bit/32-bit registers where **each bit is a switch**. And when UART bytes arrive faster than you read them, a **Ring Buffer** saves your life.

```c
#include <stdbool.h>
#include <stdint.h>

#define SET_BIT(reg, bit)    ((reg) |=  (1U << (bit)))
#define CLEAR_BIT(reg, bit)  ((reg) &= ~(1U << (bit)))
#define TOGGLE_BIT(reg, bit) ((reg) ^=  (1U << (bit)))
#define CHECK_BIT(reg, bit)  (((reg) >> (bit)) & 1U)

#define BUF_SIZE 16
typedef struct {
    uint8_t data[BUF_SIZE];
    uint8_t head, tail;
} RingBuffer;

bool rb_push(RingBuffer *rb, uint8_t byte) {
    uint8_t next = (rb->head + 1) % BUF_SIZE;
    if (next == rb->tail) return false; // Full!
    rb->data[rb->head] = byte;
    rb->head = next;
    return true;
}

bool rb_pop(RingBuffer *rb, uint8_t *byte) {
    if (rb->head == rb->tail) return false; // Empty!
    *byte = rb->data[rb->tail];
    rb->tail = (rb->tail + 1) % BUF_SIZE;
    return true;
}
```

---

## C# — The Enterprise Speedrunner

*Java's cooler cousin who actually went to therapy, got `LINQ`, `async/await`, and `records`, and refuses to write 40 lines of boilerplate.*

### Level 0: Top-Level Statements & String Interpolation
Modern C# doesn't even force you to write `class Program` for quick scripts. Put `$` before a string to inject variables straight in.

```csharp
string name = "Balaram";
int coffeeCups = 3;
Console.WriteLine($"{name} survived today on {coffeeCups} cups of coffee.");
```

### Level 1: `record` & Pattern Matching (Zero Boilerplate OOP)
`record` gives you a class, constructor, equality check, and `ToString()` in **one line**. `switch` expressions turn ugly `if-else` chains into art.

```csharp
record Student(string Name, string Dept, double Cgpa);

var s = new Student("Aarav", "ECE", 8.9);
string tier = s.Cgpa switch {
    >= 9.0 => "Topper Mode",
    >= 7.5 => "Solid Engineer",
    _      => "Still Graduating"
};

Console.WriteLine($"{s.Name} ({s.Dept}): {tier}");
```

### Level 2: LINQ (SQL for Your Lists)
Why write 3 nested `for` loops to filter and sort a list when you can just ask LINQ politely?

```csharp
using System;
using System.Linq;

var marks = new[] { 42, 88, 95, 67, 74, 91 };

var topAverage = marks
    .Where(m => m >= 70)          // Filter
    .OrderByDescending(m => m)    // Sort
    .Average();                   // Aggregate

Console.WriteLine($"Top average: {topAverage:F2}");
```

### Level 3 (Hero): `async` / `await` Web Requests
Never freeze your app waiting for the internet. `await` pauses your function without blocking the thread—like ordering food and checking your phone while it cooks.

```csharp
using System;
using System.Net.Http;

using var client = new HttpClient();
client.DefaultRequestHeaders.UserAgent.ParseAdd("EngineeringDump/1.0");

try {
    string zen = await client.GetStringAsync("https://api.github.com/zen");
    Console.WriteLine($"GitHub Wisdom: {zen}");
} catch (HttpRequestException ex) {
    Console.Error.WriteLine($"Wi-Fi betrayed us: {ex.Message}");
}
```

---

## Python — Executable Pseudocode

*Indentation is the law, semicolons are optional (don't), and there's probably a library for whatever you're trying to do.*

### Level 0: Variables, Loops & F-Strings
No type declarations needed. Python guesses the type—and usually guesses right.

```python
stream = "VLSI"
hours = 2
print(f"Studying {stream} for {hours} hours today.")

for i in range(1, 4):
    print(f"Pomodoro #{i} done!")
```

### Level 1: List & Dictionary Comprehensions
Turn 5 lines of `for` + `.append()` into one readable line. Looks like magic, runs faster too.

```python
nums = [1, 2, 3, 4, 5, 6]
even_squares = [x ** 2 for x in nums if x % 2 == 0]  # [4, 16, 36]

word = "embedded"
char_count = {ch: word.count(ch) for ch in set(word)}
print(even_squares, char_count)
```

### Level 2: Safe File & JSON I/O (`with` + `pathlib`)
`with` automatically closes the file even if your code crashes halfway. `pathlib` saves you from Windows/Linux slash headaches.

```python
import json
from pathlib import Path

config = {"repo": "engineering_dump", "branches": ["main", "ece", "cse"]}
file = Path("config.json")

file.write_text(json.dumps(config, indent=2), encoding="utf-8")
loaded = json.loads(file.read_text(encoding="utf-8"))
print(loaded["branches"])
```

### Level 3 (Hero): Timing Decorator & Automation
A **decorator** wraps a function to add superpowers (like timing how slow your code is) without touching the original function.

```python
import time
import subprocess
from functools import wraps

def timer(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        t0 = time.perf_counter()
        res = fn(*args, **kwargs)
        print(f"[TIMER] {fn.__name__} took {time.perf_counter() - t0:.4f}s")
        return res
    return wrapper

@timer
def check_git():
    out = subprocess.run(["git", "status", "-s"], capture_output=True, text=True)
    return out.stdout

print(check_git())
```

---

## Rust — The Compiler That Loves You (Tough Love)

*Rust won't let your code compile until it's memory-safe. You'll fight the borrow checker for 20 minutes, then your code will run bug-free for 20 years.*

### Level 0: Immutable by Default
In Rust, variables are **locked** (`let`) unless you explicitly say `let mut` ("yes, I intend to change this").

```rust
fn main() {
    let language = "Rust";       // Cannot be changed
    let mut bugs = 99;           // Can be changed
    bugs = 0;                    // Fixed them all (allegedly)
    println!("{language} bugs remaining: {bugs}");
}
```

### Level 1: Ownership & Borrowing (The Big Idea)
Every value has **one owner**. If you pass it to a function, you *move* it—unless you lend it with `&` (borrowing).

```rust
fn print_length(s: &str) { // Borrowed! Doesn't steal ownership
    println!("Length of '{}' is {}", s, s.len());
}

fn main() {
    let title = String::from("Embedded Rust");
    print_length(&title); // Lend it
    println!("I still own: {title}"); // Still works!
}
```

### Level 2: No `null`, No Exceptions — Only `Option` & `Result`
Rust deleted `null` (the billion-dollar mistake). Something either exists (`Some(val)`) or doesn't (`None`). An operation either succeeds (`Ok(val)`) or fails (`Err(e)`).

```rust
#[derive(Debug)]
enum SensorError { Disconnected, OutOfRange(i32) }

fn read_adc(raw: i32, connected: bool) -> Result<i32, SensorError> {
    if !connected { return Err(SensorError::Disconnected); }
    if !(0..=1023).contains(&raw) { return Err(SensorError::OutOfRange(raw)); }
    Ok(raw)
}

fn main() {
    match read_adc(512, true) {
        Ok(val) => println!("ADC Value: {val}"),
        Err(e)  => eprintln!("Sensor failed: {e:?}"),
    }
}
```

### Level 3 (Hero): Fearless Concurrency & Embedded Registers
In C, two threads editing the same variable = silent disaster. Rust **won't compile** unless you wrap shared data in `Arc<Mutex<T>>`. And for microcontrollers, `volatile` prevents the compiler from optimizing away hardware writes.

```rust
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let counter = Arc::new(Mutex::new(0)); // Thread-safe shared lock
    let handles: Vec<_> = (0..4).map(|_| {
        let c = Arc::clone(&counter);
        thread::spawn(move || { *c.lock().unwrap() += 1; })
    }).collect();

    for h in handles { h.join().unwrap(); }
    println!("Final count: {}", *counter.lock().unwrap());
}
```

---

## Bash — Duct Tape of the Internet

*Looks weird, hates extra spaces around `=`, and quietly runs 90% of servers, CI/CD pipelines, and Linux machines on Earth.*

### Level 0: Variables & Strict Mode
Rule #1 of Bash: **NEVER put spaces around `=`** (`NAME="ECE"`, NOT `NAME = "ECE"`). Put `set -euo pipefail` at the top so your script stops on errors instead of silently breaking everything.

```bash
#!/usr/bin/env bash
set -euo pipefail

DEPT="ECE"
echo "Welcome to $DEPT!"
```

### Level 1: Checking Arguments & Files
Always check if the user actually passed an argument before using `$1`.

```bash
#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
    echo "Usage: $0 <filename>"
    exit 1
fi

FILE="$1"
if [[ -f "$FILE" ]]; then
    echo "$FILE has $(wc -l < "$FILE") lines."
else
    echo "Nope, $FILE doesn't exist."
    exit 1
fi
```

### Level 2: Loops & Batch Compiling C Files
Stop typing `gcc file1.c`, `gcc file2.c` like a caveman. Let a loop do it.

```bash
#!/usr/bin/env bash
mkdir -p build

for src in *.c; do
    [[ -e "$src" ]] || continue # Skip if no .c files exist
    out="build/${src%.c}"       # Strip .c extension
    echo "Compiling $src -> $out"
    gcc -Wall -Wextra -O2 "$src" -o "$out"
done
```

### Level 3 (Hero): `grep`, `awk`, `sed` & Port Debugging
The holy trinity of terminal power: `grep` finds lines, `awk` slices columns, `sed` replaces text.

```bash
# 1. Find every "TODO" in the project with line numbers
grep -rn "TODO" .

# 2. Grab the 1st and 3rd columns from a CSV
awk -F',' '{print $1, $3}' data.csv

# 3. Replace "old" with "new" in all markdown files
sed -i 's/old/new/g' *.md

# 4. Find out who is hogging port 8080
lsof -i :8080 || ss -tulpn | grep 8080
```
