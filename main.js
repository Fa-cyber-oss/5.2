// 1. Berilgan boshlang'ich array
let numbers = [2, 4, 9, 10, 45, 67, 8, 90];

// 2. Juft sonlarni yig'ish uchun bo'sh array yaratamiz
let evenNumbers = [];

// 3. For tsikli yordamida har bir elementni tekshiramiz
for (let i = 0; i < numbers.length; i++) {
    // Agar son 2 ga bo'linganda qoldiq 0 bo'lsa (juft son bo'lsa)
    if (numbers[i] % 2 === 0) {
        // Uni yangi arrayga qo'shamiz
        evenNumbers.push(numbers[i]);
    }
}

// 4. Natijani konsolga chiqaramiz
console.log("Asl array:", numbers);
console.log("Juft sonlar ajratilgan array:", evenNumbers);