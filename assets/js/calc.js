// Resolve uma conta como [2, '+', 3, '*', 4]: multiplicação e divisão antes de soma e subtração.
function calculate(tokens) {
    const terms = [tokens[0]];
    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const number = tokens[i + 1];
        if (operator === '*') terms.push(terms.pop() * number);
        else if (operator === '/') terms.push(terms.pop() / number);
        else if (operator === '+') terms.push(number);
        else if (operator === '-') terms.push(-number);
        else throw new Error(`Operador inválido: ${operator}`);
    }
    return terms.reduce((sum, term) => sum + term, 0);
}

function escapeHtml(text) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(text).replace(/[&<>"']/g, char => entities[char]);
}

// Permite testar com Node; no navegador as funções já são globais.
if (typeof module !== 'undefined') module.exports = { calculate, escapeHtml };
