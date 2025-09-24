let userName = prompt('Как вас зовут?', '');
let userAge = +prompt('Сколько вам лет?');
let userFavoriteColor = prompt('Какой у вас любимый цвет?');

let user = {
    name: userName,
    age: userAge,
    favoriteColor: userFavoriteColor,
};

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

let massColors = ['red', 'green', 'blue', 'yellow']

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

user.colorsKnown = massColors;

function getColor(){
    for (let i = 0; i < massColors.length; i++){
         console.log(`Это ${i} элемент массива colorsKnown:`, massColors[i]);
    }
}    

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

