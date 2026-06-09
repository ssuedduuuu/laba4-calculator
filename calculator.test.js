import { sum, difference, product, divide } from './calculator.js';

test('sum adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
});

test('difference subtracts two numbers', () => {
    expect(difference(5, 3)).toBe(2);
});

test('product multiplies two numbers', () => {
    expect(product(2, 3)).toBe(6);
});

test('divide divides two numbers', () => {
    expect(divide(6, 2)).toBe(3);
});
