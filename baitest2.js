for(let i = 1; i < 50; i++){

    if( i % 3 === 0 && i % 5 ===0  ){
        console.log("BusiFizz");
    } else if ( i % 5 === 0 ){
        console.log("Buzz");
    } else if( i % 3 === 0 ){
        console.log("Fizz");;
    } else {
        console.log(i);
    }
    break;
}

let sum = 0;
for(let j =1 ; j <= 50; j++){
    if ( j % 3 === 0 && j % 5 !== 0){
        sum += j ;
        
    }
}
 console.log(`Tổng của tất cả các số đã in ra chữ "Fizz": ${sum} `);