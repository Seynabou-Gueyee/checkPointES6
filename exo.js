
// https://www.codewars.com/kata/56747fd5cb988479af000028/train/javascript
// exo1
function getMiddle(s) {
  const n = s.length;
  const milieu = Math.floor(n / 2);

  if (n % 2 === 0) {
    // Longueur paire → 2 caractères du milieu
    return s[milieu - 1] + s[milieu];
  } else {
    // Longueur impaire → 1 caractère du milieu
    return s[milieu];
  }
}



// https://www.codewars.com/kata/54c27a33fb7da0db0100040e/train/javascript
// exo2
var isSquare = function(n){
  if (n < 0) return false; 
  const racine = Math.sqrt(n);
  return Number.isInteger(racine);
}
console.log(isSquare(-1));




// https://www.codewars.com/kata/56606694ec01347ce800001b/train/javascript
// exo3
function isTriangle(a,b,c)
{
   
  if (a <= 0 || b <= 0 || c <= 0) return false;
  
  
  return a + b > c && a + c > b && b + c > a;

}
console.log(isTriangle(1, 2, 2)); 
console.log(isTriangle(4, 2, 3)); 
console.log(isTriangle(2, 2, 2)); 
console.log(isTriangle(1, 2, 3)); 
console.log(isTriangle(-5, 1, 3));
console.log(isTriangle(0, 2, 3));
console.log(isTriangle(1, 2, 9)); 




// https://www.codewars.com/kata/55fd2d567d94ac3bc9000064/train/javascript
// exo4
function rowSumOddNumbers(n) {
	return n ** 3;
}
console.log(rowSumOddNumbers(1));
console.log(rowSumOddNumbers(2)); 
console.log(rowSumOddNumbers(3)); 
console.log(rowSumOddNumbers(4)); 
console.log(rowSumOddNumbers(5)); 





// https://www.codewars.com/kata/544aed4c4a30184e960010f4/train/javascript
// exo5
function divisors(integer) {
  const result = [];
  
  for (let i = 2; i < integer; i++) {
    if (integer % i === 0) {
      result.push(i);
    }
  }
  
  return result.length ? result : `${integer} is prime`;
  
}

console.log(divisors(12)); 
console.log(divisors(25)); 
console.log(divisors(13)); 




// https://www.codewars.com/kata/53369039d7ab3ac506000467/train/javascript
// exo6
function boolToWord( bool ){
  return bool ? "Yes" : "No"
}
console.log(boolToWord(true));  
console.log(boolToWord(false))





// https://www.codewars.com/kata/57eae20f5500ad98e50002c5/train/javascript
// exo7
function noSpace(x){
  return x.replace(/\s/g, '');

}
console.log(noSpace("8 j 8   mBliB8g  imjB8B8  jl  B"));
console.log(noSpace("8 8 Bi fk8h B 8 BB8B B B  B888 c hl8 BhB fd"));
console.log(noSpace("8aaaaa dddd r     "));






// https://www.codewars.com/kata/5a3fe3dde1ce0e8ed6000097/train/javascript
// exo8

function century(year) {
   return Math.ceil(year / 100);
}
console.log(century(1705));
console.log(century(1900)); 
console.log(century(1601))


// https://www.codewars.com/kata/582cb0224e56e068d800003c/train/javascript
// exo9
function litres(time) {
  return Math.floor(time * 0.5);
}
console.log(litres(3));  
console.log(litres(6.7));



// https://www.codewars.com/kata/514b92a657cdc65150000006/train/javascript
// exo9

function solution(number){
  if (number < 0) return 0;

  let sum = 0;
  for (let i = 1; i < number; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
      sum += i;
    }
  }
  return sum;
  
}
console.log(solution(10));  
console.log(solution(20));



// https://www.codewars.com/kata/5526fc09a1bbd946250002dc/train/javascript
// exo10
function findOutlier(integers){
  const firstThree = integers.slice(0, 3);
  const evenCount = firstThree.filter(n => n % 2 === 0).length;
  const majorityEven = evenCount >= 2;

  
  return integers.find(n => (n % 2 === 0) !== majorityEven);
}
console.log(findOutlier([2, 4, 0, 100, 4, 11, 2602, 36])); 
console.log(findOutlier([160, 3, 1719, 19, 11, 13, -21])); 


// https://www.codewars.com/kata/5266876b8f4bf2da9b000362/train/javascript
// exo11
function likes(names) {
  const count = names.length;

  if (count === 0) return "no one likes this";
  if (count === 1) return `${names[0]} likes this`;
  if (count === 2) return `${names[0]} and ${names[1]} like this`;
  if (count === 3) return `${names[0]}, ${names[1]} and ${names[2]} like this`;
  
  
  return `${names[0]}, ${names[1]} and ${count - 2} others like this`;
}
console.log(likes(["Max", "John", "Mark"])); 
console.log(likes(["Alex", "Jacob", "Mark", "Max"])); 



// https://www.codewars.com/kata/53dc23c68a0c93699800041d/train/javascript
// exo12
function smash (words) {
   return words.join(' ');
};
console.log(smash(['hello', 'world', 'this', 'is', 'great']));


// https://www.codewars.com/kata/56b1f01c247c01db92000076/train/javascript
// exo12

function doubleChar(str) {
 return str.split('').map(c => c + c).join('');
}
console.log(doubleChar("String")); 
console.log(doubleChar("Hello World")); 


// https://www.codewars.com/kata/56d49587df52101de70011e4/train/javascript
// exo13
function leo(oscar){
  if (oscar === 88) {
    return "Leo finally won the oscar! Leo is happy";
  } else if (oscar === 86) {
    return "Not even for Wolf of wallstreet?!";
  } else if (oscar < 88) {
    return "When will you give Leo an Oscar?";
  } else { // oscar > 88
    return "Leo got one already!";
  }
}
console.log(leo(88)); 
console.log(leo(86));
console.log(leo(87)); 
console.log(leo(90)); 


// https://www.codewars.com/kata/56170e844da7c6f647000063/train/javascript
// exo14
function peopleWithAgeDrink(old) {
  if (old < 14) {
    return "drink toddy";
  } else if (old < 18) {
    return "drink coke";
  } else if (old < 21) {
    return "drink beer";
  } else {
    return "drink whisky";
  }
};
console.log(peopleWithAgeDrink(13)); 
console.log(peopleWithAgeDrink(17)); 
console.log(peopleWithAgeDrink(18)); 
console.log(peopleWithAgeDrink(20)); 
console.log(peopleWithAgeDrink(30)); 



// https://www.codewars.com/kata/539ee3b6757843632d00026b/train/javascript
// exo15
var capitals = function (word) {
	const result = [];
  
  for (let i = 0; i < word.length; i++) {
    if (word[i] >= 'A' && word[i] <= 'Z') {
      result.push(i);
    }
  }
  
  return result;
};
console.log(capitals("CodEWaRs"));




// https://www.codewars.com/kata/53af2b8861023f1d88000832/train/javascript
// exo16
function areYouPlayingBanjo(name) {
  if (name[0].toLowerCase() === 'r') {
    return `${name} plays banjo`;
  } else {
    return `${name} does not play banjo`;
  }
}
console.log(areYouPlayingBanjo("Robert")); 
console.log(areYouPlayingBanjo("Alice"));



// https://www.codewars.com/kata/55225023e1be1ec8bc000390/train/javascript
// exo17
function greet(name){
  if (name === "Johnny") {
    return "Hello, my love!";
  } else {
    return "Hello, " + name + "!";
  }
}
console.log(greet("Alice"));



// https://www.codewars.com/kata/597c684822bc9388f600010f/train/javascript
// exo18
class Dinglemouse{
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getFullName() {
    if (this.firstName && this.lastName) {
      return this.firstName + " " + this.lastName;
    } else if (this.firstName) {
      return this.firstName;
    } else if (this.lastName) {
      return this.lastName;
    } else {
      return "";
    }
  }
}

console.log(new Dinglemouse("John", "Doe").getFullName()); 
console.log(new Dinglemouse("Clint", "").getFullName());  
console.log(new Dinglemouse("", "Eastwood").getFullName()); 
console.log(new Dinglemouse("", "").getFullName()); 



// https://www.codewars.com/kata/563cf89eb4747c5fb100001b/train/javascript
// exo19
function removeSmallest(numbers) {
  if (numbers.length === 0) return []; 
  const copy = numbers.slice(); 

  
  const minIndex = copy.indexOf(Math.min(...copy));

  
  copy.splice(minIndex, 1);

  return copy;
}
console.log(removeSmallest([1,2,3,4,5]));     
console.log(removeSmallest([5,3,2,1,4]));      
console.log(removeSmallest([2,2,1,2,1]));      
console.log(removeSmallest([]));   


// https://www.codewars.com/kata/54e8c3e89e2ae6f4900005a1/train/javascript
// exo21
questions.forEach(q => {
  q.usersAnswer = null; 
});


console.log(questions);



// https://www.codewars.com/kata/554e4a2f232cdd87d9000038/train/javascript
// exo22
function dnaStrand(dna) {
  const complements = { A: "T", T: "A", C: "G", G: "C" };
  return dna.split("").map(nucleotide => complements[nucleotide]).join("");
}

// Examples:
console.log(dnaStrand("ATTGC")); 
console.log(dnaStrand("GTAT"));  



