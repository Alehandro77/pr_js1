// console.log("Йоу");

const users = [
    { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
    { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
    { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
    { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

// // -----------------------------------------------------------------------------------------
// Задание номер 1
// // -----------------------------------------------------------------------------------------

function getActiveUsers(users) {
    return users.filter(({isActive}) => isActive);
}

console.log(getActiveUsers(users));

// // -----------------------------------------------------------------------------------------
// Задание номер 2
// // -----------------------------------------------------------------------------------------

let getUserNames = (users) => users.map(({name}) => name);
console.log(getUserNames(users));

// // -----------------------------------------------------------------------------------------
// Задание номер 3
// // -----------------------------------------------------------------------------------------

function findUserById(users, id) {
    const user = users.find(function (user) {
        return user.id === id;
    });

    return user || null;
}

console.log(findUserById(users, id=2)); // id=2  выбрано просто так, не бейте пожалйста, можно сделать через let id = promt("Введите id: ") :) ;

// // -----------------------------------------------------------------------------------------
// Задание номер 4
// // -----------------------------------------------------------------------------------------

function getUsersStatistics(users) {
    const active = users.filter(user => user.isActive).length;
    const inactive = users.filter(user => !user.isActive).length;
    return {
        total: users.length,
        active: active,
        inactive: inactive,
    }
}

console.log(getUsersStatistics(users));

// // -----------------------------------------------------------------------------------------
// Задание номер 5
// // -----------------------------------------------------------------------------------------

function getAverageAge(users) {

    const agesArray = users.map(user => user.age);

    let sum = agesArray.reduce(function (total, age) {
        return total + age;
    }, 0);

    return sum / agesArray.length;
}

console.log(getAverageAge(users));

// // -----------------------------------------------------------------------------------------
// Задание номер 6
// // -----------------------------------------------------------------------------------------

function groupUsersByCity(users) {
    const result = {};
    
    users.forEach(user => {
        const city = user.city;
        
        if (!result[city]) {
            result[city] = [];
        }
        
        result[city].push(user);
    });
    
    return result;
}

console.log(groupUsersByCity(users));