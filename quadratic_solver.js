/**
 * Quadratic Equation Solver Module
 * Calculates roots for quadratic equations in the form ax^2 + bx + c = 0
 * Supports real roots, repeated roots, and complex roots.
 */

class QuadraticSolver {
    constructor(a, b, c) {
        this.a = parseFloat(a);
        this.b = parseFloat(b);
        this.c = parseFloat(c);
        this.steps = [];
        this.roots = [];
    }

    validate() {
        if (isNaN(this.a) || isNaN(this.b) || isNaN(this.c)) {
            return { valid: false, error: "Coefficients must be valid numbers." };
        }
        if (this.a === 0) {
            return { valid: false, error: "Coefficient 'a' cannot be 0 for a quadratic equation (it would be linear)." };
        }
        return { valid: true };
    }

    formatTerm(coef, suffix, isFirst = false) {
        if (coef === 0) return '';

        let termStr = '';
        let absCoef = Math.abs(coef);
        let sign = coef < 0 ? '-' : '+';

        if (isFirst) {
            sign = coef < 0 ? '-' : '';
        } else {
            termStr += ` ${sign} `;
        }

        if (absCoef === 1 && suffix !== '') {
            termStr += sign === '-' && isFirst ? '-' + suffix : suffix;
        } else {
            termStr += (isFirst && sign === '-') ? '-' + absCoef + suffix : absCoef + suffix;
        }

        return termStr;
    }

    getEquationString() {
        let eq = '';
        eq += this.formatTerm(this.a, 'x²', true);
        eq += this.formatTerm(this.b, 'x', eq === '');
        eq += this.formatTerm(this.c, '', eq === '');
        return eq + ' = 0';
    }

    solve() {
        const validation = this.validate();
        if (!validation.valid) {
            return { error: validation.error };
        }

        this.steps = [];
        this.roots = [];

        this.steps.push(`Equation: ${this.getEquationString()}`);
        this.steps.push(`Coefficients: a = ${this.a}, b = ${this.b}, c = ${this.c}`);

        // Calculate discriminant
        const discriminant = Math.pow(this.b, 2) - (4 * this.a * this.c);
        this.steps.push(`Discriminant (Δ) = b² - 4ac`);
        this.steps.push(`Δ = (${this.b})² - 4(${this.a})(${this.c})`);
        this.steps.push(`Δ = ${discriminant}`);

        const twoA = 2 * this.a;

        if (discriminant > 0) {
            this.steps.push(`Since Δ > 0, there are two distinct real roots.`);
            const sqrtDelta = Math.sqrt(discriminant);
            const x1 = (-this.b + sqrtDelta) / twoA;
            const x2 = (-this.b - sqrtDelta) / twoA;

            this.steps.push(`x₁,₂ = (-b ± √Δ) / 2a`);
            this.steps.push(`x₁,₂ = (${-this.b} ± ${sqrtDelta.toFixed(4)}) / ${twoA}`);

            this.roots.push(`x₁ = ${x1.toFixed(4)}`);
            this.roots.push(`x₂ = ${x2.toFixed(4)}`);

        } else if (discriminant === 0) {
            this.steps.push(`Since Δ = 0, there is exactly one real root (repeated).`);
            const x = -this.b / twoA;

            this.steps.push(`x = -b / 2a`);
            this.steps.push(`x = ${-this.b} / ${twoA}`);

            this.roots.push(`x = ${x.toFixed(4)}`);

        } else {
            this.steps.push(`Since Δ < 0, there are two complex conjugate roots.`);
            const realPart = -this.b / twoA;
            const imaginaryPart = Math.sqrt(-discriminant) / twoA;

            this.steps.push(`x₁,₂ = (-b ± i√|Δ|) / 2a`);
            this.steps.push(`x₁,₂ = ${-this.b}/${twoA} ± i(${Math.sqrt(-discriminant).toFixed(4)})/${twoA}`);

            const realStr = realPart === 0 ? '' : realPart.toFixed(4);
            const imagStr = imaginaryPart.toFixed(4);

            if (realStr === '') {
                this.roots.push(`x₁ = ${imagStr}i`);
                this.roots.push(`x₂ = -${imagStr}i`);
            } else {
                this.roots.push(`x₁ = ${realStr} + ${imagStr}i`);
                this.roots.push(`x₂ = ${realStr} - ${imagStr}i`);
            }
        }

        return {
            steps: this.steps,
            roots: this.roots
        };
    }
}

// UI Handlers for the Quadratic Solver
function toggleMode() {
    const calcContainer = document.getElementById('standard-calculator');
    const quadContainer = document.getElementById('quadratic-solver');
    const modeBtn = document.getElementById('mode-toggle-btn');

    if (calcContainer.style.display === 'none') {
        calcContainer.style.display = 'block';
        quadContainer.style.display = 'none';
        modeBtn.innerText = 'Switch to Quadratic Solver';
    } else {
        calcContainer.style.display = 'none';
        quadContainer.style.display = 'block';
        modeBtn.innerText = 'Switch to Standard Calc';
    }
}

function solveQuadratic() {
    const a = document.getElementById('quad-a').value;
    const b = document.getElementById('quad-b').value;
    const c = document.getElementById('quad-c').value;

    const resultsDiv = document.getElementById('quad-results');
    resultsDiv.innerHTML = ''; // Clear previous results

    const solver = new QuadraticSolver(a, b, c);
    const result = solver.solve();

    if (result.error) {
        resultsDiv.innerHTML = `<div class="error-msg">${result.error}</div>`;
        return;
    }

    let html = '<div class="steps-container"><h3>Steps:</h3><ul>';
    result.steps.forEach(step => {
        html += `<li>${step}</li>`;
    });
    html += '</ul></div>';

    html += '<div class="roots-container"><h3>Roots:</h3>';
    result.roots.forEach(root => {
        html += `<div class="root">${root}</div>`;
    });
    html += '</div>';

    resultsDiv.innerHTML = html;
}
