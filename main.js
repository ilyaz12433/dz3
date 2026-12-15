// 1. Площадь круга
// function circleArea(r) {
//   return Math.PI * r ** 2;
// }

// console.log("Площадь (r=1):", circleArea(1));
// console.log("Площадь (r=5):", circleArea(5));
// console.log("Площадь (r=10):", circleArea(10));

// 2. Максимум из трёх
// function max3(a, b, c) {
//   if (a >= b && a >= c) {
//     return a;
//   } else if (b >= a && b >= c) {
//     return b;
//   } else {
//     return c;
//   }
// }

// console.log("Максимум (3, 9, 5):", max3(3, 9, 5));
// console.log("Максимум (-2, -8, -1):", max3(-2, -8, -1));
// console.log("Максимум (7, 7, 2):", max3(7, 7, 2));

// 3. Возраст
function ageGroup(age) {
  if (age < 12) {
    return "Ребёнок";
  } else if (age <= 17) {
    return "Подросток";
  } else {
    return "Взрослый";
  }
}

console.log("Возраст 8:", ageGroup(8));
console.log("Возраст 12:", ageGroup(12));
console.log("Возраст 17:", ageGroup(17));
console.log("Возраст 18:", ageGroup(18));