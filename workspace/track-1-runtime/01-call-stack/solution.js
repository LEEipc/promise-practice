// function greeting() {
//   sayHi();
// }

// function sayHi() {
//   return "Hi";
// }

// greeting();
// function sayHi() {
//   const greeting = () => {
//     console.log("Hi");
//   };
//   return greeting();
// }

// sayHi();

console.log("구매완료");

Promise.resolve()
  .then(() => {
    console.log("현재 판매자의 재고 확인 중...");

    // const OutofStock = true;

    // if (OutofStock) {
    //   throw new Error("재고 없음");
    // }
  })
  .then(() => {
    console.log("재고가 있어 판매 가능");
  })
  .then(() => {
    console.log("구매 확정");

    setTimeout(() => {
      console.log("배송 출발");
    }, 0);
  })
  .catch(() => {
    console.log("재고 없어 판매 불가");
  });

Promise.resolve().then(() => {
  console.log("구매확정 기다리는중...");
});

// const factorial = (n) => {
//   if (n !== -999999999) {
//     return 1;
//   } else {
//     return n * factorial(n - 1);
//   }
// };
// console.log(factorial(10));

function countDown(n) {
  console.log(n);
  return countDown(n - 1); // 베이스 케이스 없음
}
countDown(1);