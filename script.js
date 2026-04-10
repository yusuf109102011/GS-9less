//строки

// let str = "Ali" ;
// console.log(`Привет ${str}`);

//Шаблонная строка ${}

//Пример2
// let age = 16;
// let age2 = 24;
// console.log(`Первый студент старше второго студента на ${age2 - age} лет.`);


// let namber = +prompt(`напиши первое число`);
// let namber2 = +prompt(`напиши второе число`);
// console.log(`Ответ ${namber * namber2}`);


// let question = +prompt(`Сколько баллов вы получили по матиматике`);
// let question2 = +prompt(`Сколько баллов вы получили по Английский`);
// let question3 = +prompt(`Сколько баллов вы получили по Географий`);
//
// console.log(`Вы получили по матиматике ${question} баллов,
//  а по Английский ${question2} баллов,
//   и по Географий ${question3} баллов,получили`);
// console.log(`Обший бал ${question + question2 + question3} Выходит` );

//Методы строк

// let str = `Maks`;
// console.log(str.length);//.length - показывает сколька буквы в строке
// console.log(str.toUpperCase());//сделает буквы большими
// console.log(str.toLowerCase());//сделает буквы маленькими
// console.log(str.repeat(5));//Повторяет слова сколько раз мы пишем


// let str = `Hello world`;
// console.log(str.replace(`o`,`a`));//Меняет 1 букву каторый мы указали
// console.log(str.replaceAll(`o`,`a`));//еняет все букву каторый мы указали

// let str = " Max hello ";
// console.log(str.trim());//Удаляет пробелы до и после
// console.log(str.trimStart());//Удаляет пробел в начале
// console.log(str.trimEnd());//Удаляет пробел в конце





// Задания по теме: строки и методы строк

// 1
// Создай строку с именем.
// Выведи: "Привет ИМЯ"

// let name = "Ali";
// console.log("Привет " + name);

// 2
// Используй шаблонную строку.
// Выведи: "Меня зовут ИМЯ"

// let name = prompt("Как тебя зовут");
// console.log(`Меня зовут ${name}`);


// 3
// Создай переменные name и age.
// Выведи: "Меня зовут ИМЯ мне AGE лет"
//
// let name = prompt("Как тебя зовут");
// let age = +prompt("Cколько тебе лет");
// console.log(`Меня зовут ${name} мне ${age} лет`);

// 4
// Спроси имя через prompt.
// Выведи через console.log приветствие.

// let name = prompt("Как тебя зовут");
// console.log(`Привет ${name}`);

// 5
// Спроси имя и возраст.
// Выведи через шаблонную строку.
// let name = prompt("Как тебя зовут");
// let age = +prompt("Cколько тебе лет");


// 6
// Создай строку "Hello".
// Выведи её длину.

// let name = `Hello`;
// console.log(name.length);

// 7
// Создай строку "JavaScript".
// Выведи длину.
// let name = "JavaScript";
// console.log(name.length);

// 8
// Создай строку "hello".
// Сделай все буквы большими.
//  let name = "hello";
// console.log(name.toUpperCase());


// 9
// Создай строку "HELLO".
// Сделай все буквы маленькими.
//  let name = "HELLO";
// console.log(name.toLowerCase());

// 10
// Создай строку "Ali".
// Повтори её 3 раза.
// let name = "Ali";
// console.log(name.repeat(3));

// 11
// Создай строку "Hello world".
// Замени первую букву "o" на "a".
// let a = "Hello world";
// console.log(a.replace("o" , "a"));

// 12
// В той же строке замени все "o" на "a".
// let a = "Hello world";
// console.log(a.replaceAll("o" , "a"));

// 13
// Создай строку "   Hello   ".
// Удали пробелы с двух сторон.
// let name = " Hello ";
// console.log(name.trim());

// 14
// Удали пробелы только в начале строки.
// let name = " Hello ";
// console.log(name.trimStart());

// 15
// Удали пробелы только в конце строки.
// let name = " Hello ";
// console.log(name.trimEnd());

// 16
// Спроси имя.
// Выведи: "Привет, ИМЯ! Как дела?"

// let name = prompt("Как тебя зовут");
// console.log(`Привет ${name} Как дела?`);

// 17
// Создай строку "JS".
// Повтори её 5 раз.
// let a = "JS";
// console.log(a.repeat(5));

// 18
// Создай строку "Frontend".
// Выведи длину и саму строку.
// let name = "Frontend";
// console.log(name.length);



// 20
// Спроси имя.
// Сделай его большими буквами.
// let name = prompt("Как тебя зовут");
// console.log(name.toUpperCase());

// 21
// Спроси имя.
// Сделай его маленькими буквами.
// let name = prompt("Как тебя зовут");
// console.log(name.toLowerCase());




//Индексовые номера в JS - 1 способ "'  "'

// let name = "'Ali'";
// console.log(name);


//Экранирование - 2 способ \'  \'

// let name = "Ali \'Hello\' ";
// console.log(name);


// let name = "Nurbolot";
// //Индексовые номера []
// console.log(name[3]);
// console.log(name.length);

//Продолжение методов в JS

// let str = 'Hello world';
// console.log(str.includes('e'));//true .includes - ищет указаную букву или слов

// console.log(str.indexOf("o"));//.indexOf - Он будет читать начало

// console.log(str.lastIndexOf("o"));//.lastIndexOf - Он будет читать зади

// console.log(str.slice(7,9));//.slice - он будет срезать буквы каторый мы будем указывать

// console.log(str.slice(-5));//.slice - начинает с лева и срезает


// console.log(str.substring(2,5));//.substring - это брат .slice он не будет читать - ные числы
















