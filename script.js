//1
const student = {
    course: 3,
    grade: 'Bachelor',
    subjects: ['english', 'history', 'science'],
    name: 'John Doe',
};

const shallowCopy = Object.assign({}, student);
console.log(shallowCopy);
const shallowCopy2 = { ...student };
console.log(shallowCopy2);

shallowCopy.course = 2;
shallowCopy2.grade = 'Master';
/*
Изменения сразу отображаются, даже если введены после console.log,
измениний в оригинале нет, хотя в занятии написано, что должны быть
*/

console.log(shallowCopy);
console.log(shallowCopy2);
console.log(student);

//2
const user = {
    name: "Alice",
    age: 30,
    address: {
        city: "Wonderland",
        zip: "12345"
    },
    sayHi: () => console.log('Hello, Alice!')
};

console.log(user);
user.sayHi();

const userCopy = JSON.parse(JSON.stringify(user));
console.log(userCopy);

try {
    userCopy.sayHi();
} catch (error) {
    console.log("Ошибка при вызове метода:", error.message);
}
/*
с методами JSON копируются не все данные, например функции не копируются, 
из-за этого при попытке вызвать функцию у копии, функция не срабатывает и выводится ошибка
*/

//3
function deepCopy(obj) {                     
// Объявляем функцию deepCopy, которая должна вернуть глубокую копию элемента
if (obj === null || typeof obj !== 'object') {  
// Проверяем: если значение null или оно не объект (например, boolean, undefined) —
// то его копировать не нужно, можно вернуть "как есть", потому что примитивы копируются по значению.
return obj; }                           
// Возвращаем примитивное значение без изменений.
const copy = Array.isArray(obj) ? [] : {};   
// Если obj — массив, создаём пустой массив для копии.
// Если obj — объект, создаём пустой объект для копии.
for (let key in obj) {                     
// Перебираем все перечисляемые свойства объекта (или индексы массива).
if (obj.hasOwnProperty(key)) {          
// Проверяем, принадлежит ли свойство самому объекту, а не его прототипу.
// Это нужно, чтобы не скопировать случайно методы/свойства прототипа.
copy[key] = deepCopy(obj[key]);      
// Рекурсивно вызываем deepCopy для каждого свойства.
// Если значение примитив — вернётся сразу.Если объект или массив — будет создана их глубокая копия.
    }
}
 return copy;                               
// Возвращаем полностью скопированный объект/массив.
}

const original = { a: 1, b: { c: 2 } };        
// Создаём объект original с вложенным объектом внутри свойства "b".
const deepCopyObj = deepCopy(original);        
// Делаем глубокую копию original с помощью нашей функции.
deepCopyObj.b.c = 3;                           
// Меняем вложенное свойство "c" в копии. Так как копия глубокая, original не изменится.
console.log(original.b.c); // 2                 
// Выводим значение из оригинала — оно осталось 2.
// Это доказывает, что копия действительно глубокая, потому что вложенный объект "b" не был скопирован по ссылке, а создан заново.



