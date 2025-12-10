// let i = 0

// //Infnite loop = cheksiz loop, takrorlanish 
// let gameInRunning = false
// //holat uchun
// while (gameInRunning) {
//     console.log(i)
//     if(i == 10) {
//         gameInRunning = false
//     }
//     i++              //bittaga k'paytiradi
// }
// do {
//     console.log(i)
//     if (i == 10) {
//         gameInRunning = false
//     }
//     i++
// } while (gameInRunning)

// while (j < 5) {
//     console.log(j)
//     j++
// }

// // //iteratsiya uchun, bir necha marta kodni takrorlash ucun 
// // for (let j = 0; j < 15; j++) {
// //     if (j == 7) {
// //       console.log(j)  
// //       break
// //     }
// //     console.log(j)
    
// }

let fibo = [0, 1] //5
let n = prompt('Raam kiriting') //10

function fibonacci(i) {

    for (j=2; j < i; j++) {
        fibo.push(fibo[fibo.length - 1] + fibo[fibo.length - 2])

    }
    console.log(fibo)
}

fibonacci(n)