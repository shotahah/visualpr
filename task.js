"use strict";
function createUser(id, name, isActive = true, email) {
    return { id, name, email, isActive };
}
function createBook(book) {
    return book;
}
// 3
function calculateArea(shape, param) {
    if (shape === 'circle') {
        return 3.14 * param * param;
    }
    else {
        return param * param;
    }
}
function getStatusColor(status) {
    if (status === 'active')
        return 'green';
    if (status === 'inactive')
        return 'red';
    return 'blue';
}
const capitalizeFirstLetter = (str, uppercase = false) => {
    if (uppercase)
        return str.toUpperCase();
    if (str.length === 0)
        return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
};
const trimAndFormat = (str, uppercase = false) => {
    const trimmed = str.trim();
    return uppercase ? trimmed.toUpperCase() : trimmed;
};
// 6
function getFirstElement(arr) {
    return arr[0];
}
function findById(items, id) {
    for (let i = 0; i < items.length; i++) {
        if (items[i].id === id)
            return items[i];
    }
    return undefined;
}
console.log('ЗАДАНИЕ 1');
console.log(createUser(1, 'Данила'));
console.log(createUser(2, 'Алексей', true, 'alex.verhot@gmail.com'));
console.log('');
console.log('ЗАДАНИЕ 2');
console.log(createBook({ title: 'Book1', author: 'Author1', genre: 'fiction' }));
console.log(createBook({ title: 'Book2', author: 'Author2', year: 2020, genre: 'non-fiction' }));
console.log('');
console.log('ЗАДАНИЕ 3');
console.log(calculateArea('circle', 5));
console.log(calculateArea('square', 4));
console.log('');
console.log('ЗАДАНИЕ 4');
console.log(getStatusColor('active'));
console.log(getStatusColor('inactive'));
console.log(getStatusColor('new'));
console.log('');
console.log('ЗАДАНИЕ 5');
console.log(capitalizeFirstLetter('hello'));
console.log(capitalizeFirstLetter('test', true));
console.log(trimAndFormat('  hello  '));
console.log(trimAndFormat('  world  ', true));
console.log('');
console.log('ЗАДАНИЕ 6');
console.log(getFirstElement([10, 20, 30]));
console.log(getFirstElement(['a', 'b', 'c']));
console.log(getFirstElement([]));
console.log('');
console.log('ЗАДАНИЕ 7');
const products = [
    { id: 1, name: 'Ноутбук' },
    { id: 2, name: 'Мышь' },
    { id: 3, name: 'Клавиатура' }
];
console.log(findById(products, 2));
console.log(findById(products, 5));
