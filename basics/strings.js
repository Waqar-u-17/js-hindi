const name = "waqar"
const repoCount = 50

//console.log(name + repoCount + "value");

console.log(`Hello my name is ${name} and my repoCount is ${repoCount}`);

const gameName = new String('waqarrsuiii')

console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(3));
console.log(gameName.indexOf('u'));

const newString = gameName.substring(0, 6)
console.log(newString);

const anotherString = gameName.slice(-11, 4)
console.log(anotherString);

const newStringOne = "     waqar    "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https:waqar.com/waqar@21ahmad"
console.log(url.replace('@21', '-'));

console.log(url.includes('ahmad'));

const newGameName = new String('warr-17-op')
console.log(newGameName.split('-'));
