// Rodar com: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const { calculate, escapeHtml } = require('../assets/js/calc.js');

test('calcula igual à matemática em toda conta de até 3 cartas', () => {
    const operators = ['+', '-', '*', '/'];
    for (let a = 1; a <= 10; a++) {
        assert.equal(calculate([a]), a);
        for (let b = 1; b <= 10; b++) {
            for (const op1 of operators) {
                assert.equal(calculate([a, op1, b]), eval(`${a}${op1}${b}`));
                for (let c = 1; c <= 10; c++) {
                    for (const op2 of operators) {
                        const expression = `${a}${op1}${b}${op2}${c}`;
                        assert.equal(calculate([a, op1, b, op2, c]), eval(expression), expression);
                    }
                }
            }
        }
    }
});

test('recusa operador desconhecido', () => {
    assert.throws(() => calculate([1, '%', 2]));
});

test('nome de jogador não vira HTML', () => {
    assert.equal(escapeHtml('<img src=x onerror="a">'), '&lt;img src=x onerror=&quot;a&quot;&gt;');
});
