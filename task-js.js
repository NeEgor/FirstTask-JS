// Выполнение 1 задания: спрашиваю информацию о пользователе
let userName = prompt('Как вас зовут?', '');
let userAge = +prompt('Сколько вам лет?');
let userFavoriteColor = prompt('Какой у вас любимый цвет?');

// Выполнение 2 задания: записываем результаты prompt в объект user
let user = {
    name: userName,
    age: userAge,
    favoriteColor: userFavoriteColor,
};

// Выполнение 3 задания: выполнение проверки на возраст
function isCorrectAge (){
if (user.age < 18){
    console.log(`Привет, ${user.name}! Тебе ещё рано на серьезный JS!`);
}
else if (user.age >= 18 && user.age <= 30){
    console.log(`Добро пожаловать в мир JavaScript, ${user.name}!`);
}
else if (user.age > 30) {
    console.log(`Ты явно серьезный человек, ${user.name}!`);
}
}

// Выполнение 4 задания: создание массива цветов
let massColors = ['red', 'green', 'blue', 'yellow']

// Продолжение 4 задания: вывод сообщения в консоль об любимом цвете пользователя, 
// а если в массиве его нет, то добавление цвета в массив и вывод сообщения в консоль
function diffColors () {
    if (!massColors.includes(user.favoriteColor)){
        
        // massColors.push(user.favoriteColor);
        massColors[massColors.length] = user.favoriteColor;
        
        let lastElement = massColors.at(-1);
        console.log(`Теперь у меня новый цвет в коллекции: ${lastElement}`);
    }
    else {
     console.log(`Ого, я тоже люблю ${user.favoriteColor} цвет!`);
    }
}

// Выполнение 5 задания: добавление в объект нового свойства со значением массива цветов
user.colorsKnown = massColors;

// Выполнение 6 задания: проходимся по массиву colorsKnown и выводим его значения в консоль
function getColor(){
    for (let i = 0; i < user.colorsKnown.length; i++){
         console.log(`Это ${i} элемент массива colorsKnown:`, user.colorsKnown[i]);
    }
}    

// Функция, выводящя результаты выполнения всех заданий с задержкой в 2 сек. 
// (это я так, просто попробовал)
function getResult(){
   let timeout1 = setTimeout( () =>  {
    isCorrectAge()
   }, 2000)
    
   let timeout2 = setTimeout( () =>  {
    diffColors()
   }, 4000)

   let timeout3 = setTimeout( () =>  {
    getColor()
   }, 6000)
   
   let timeout4 = setTimeout( () =>  {
    console.log('Объект user:', user)
   }, 8000)
}

getResult()

