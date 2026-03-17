const fs = require('fs');

// Simple way to load the class
const code = fs.readFileSync('quadratic_solver.js', 'utf8');
eval(code);

let allPassed = true;

function assertRoots(a, b, c, expectedRoots) {
    const solver = eval('new QuadraticSolver(a, b, c)');
    const result = solver.solve();
    
    if (result.error) {
        console.log(`Failed for a=${a}, b=${b}, c=${c}. Error: ${result.error}`);
        return false;
    }

    const match = expectedRoots.every((root, i) => root === result.roots[i]) && 
                  expectedRoots.length === result.roots.length;
                  
    if (!match) {
        console.log(`Failed for a=${a}, b=${b}, c=${c}. Expected:`, expectedRoots, `Got:`, result.roots);
        return false;
    }
    
    console.log(`Passed for a=${a}, b=${b}, c=${c}. Roots:`, result.roots);
    return true;
}

// Real roots
allPassed = assertRoots(1, -3, 2, ["x₁ = 2.0000", "x₂ = 1.0000"]) && allPassed;
// Repeated real roots
allPassed = assertRoots(1, -2, 1, ["x = 1.0000"]) && allPassed;
// Complex roots
allPassed = assertRoots(1, 0, 1, ["x₁ = 1.0000i", "x₂ = -1.0000i"]) && allPassed;

if (allPassed) {
    console.log("All tests passed!");
    process.exit(0);
} else {
    console.log("Some tests failed.");
    process.exit(1);
}
