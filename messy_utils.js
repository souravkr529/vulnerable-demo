// CODE QUALITY ISSUES:
// 1. Bad variable names
// 2. High cyclomatic complexity (too many if/else)
// 3. Commented out code

function d(x, y) {
    // What is d? What is x and y?
    if (x) {
        if (y) {
            if (x > 10) {
                return x + y;
            } else {
                return x - y;
            }
        } else {
            return x;
        }
    } else {
        return 0;
    }
}

// function oldWay() {
//    console.log("This should be deleted not commented out");
//    return 1;
// }

var GlobalVar = "I am a global variable, which is bad";

function hugeFunction() {
    let a = 1;
    let b = 2;
    let c = 3;
    // ... imagine 100 more lines of unreadable spaghetti code here
    return a + b + c;
}

module.exports = { d, hugeFunction };
