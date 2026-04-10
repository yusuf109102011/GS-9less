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




//1) Создай переменную со значением "Привет мир" и выведи через console.log

// let str = "Привет мир";
// console.log(str);

// 2) Создай переменную со значением "JavaScript" и выведи первую букву
// let a = "JavaScript";
// console.log(a[0]);

// 3) Создай переменную "Hello" и выведи последнюю букву

// let a = "Hello";
// console.log(a[4]);

// 4) Создай переменную "Frontend" и выведи длину строки
// let a = "Frontend";
// console.log(a.length);

// 5) Проверь есть ли буква "a" в слове "Banana" (includes)
// let a = "Banana";
// console.log(a.includes('a'));

// 6) Найди индекс буквы "o" в строке "Hello"

// let a = "Hello";
// console.log(a.lastIndexOf("o"));


// 7) Найди последний индекс буквы "l" в строке "Hello"
// let a = "Hello";
// console.log(a.includes("l"));


// 8) Вырежи слово "мир" из строки "Привет мир" (slice)

// let a = "Привет мир";
// console.log(a.slice(6));

// 9) Вырежи "world" из строки "Hello world"
// let a = "Hello world";
// console.log(a.slice(5));

// 10) Вырежи первые 5 букв из строки "JavaScript"
// let a = "JavaScript";
// console.log(a.slice(-5));

// 11) Вырежи последние 3 буквы из строки "Hello"
// let a = "Hello";
// console.log(a.slice(-3));

// 12) Дана строка "Привет я живу в Бишкеке" — вырежи слово "Бишкеке"

// let a = "Привет я живу в Бишкеке";
// console.log(a.slice(15));

// 13) Дана строка "Я люблю JavaScript" — вырежи "JavaScript"
// let a = "Я люблю JavaScript";
// console.log(a.slice(7));

// 14) Дана строка "Frontend разработчик" — вырежи "Frontend"
// let a = "Frontend разработчик";
// console.log(a.substring(0 , 8));

// 15) Используй substring чтобы вырезать "рип" из "Скрипт"
// let a = "Скрипт";
// console.log(a.substring(2 , 5));

// 16) Замени первую букву "o" на "a" в строке "Hello"
// let a = "Hello";
// console.log(a.replace("o","a"));

// 17) Замени все буквы "o" на "a" в строке "Hello world"
// let a = "Hello world";
// console.log(a.replaceAll("o","a"));

// 18) Повтори строку "Hi " 3 раза
// let a = "Hi";
// console.log(a.repeat(3));

// 19) Проверь есть ли слово "Script" в строке "JavaScript"
// let a = "JavaScript";
// console.log(a.includes("Script"));



// 21) Дана строка "Привет Бишкек" — замени "Бишкек" на "Ош"
// let a = "Привет Бишкек";
// console.log(a.replace("Бишкек","Ош"));

// 22) Дана строка "Hello world" — вырежи "Hello"
// let a = "Hello world";
// console.log(a.slice(0,5));

// 23) Дана строка "JavaScript" — вырежи "Script"
// let a = "JavaScript";
// console.log(a.slice(4));















