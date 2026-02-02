
let n = Number(prompt("n = "));

if ( n % 2 === 0){
    console.log("N là số chẵn !");
} else if ( n % 2 !== 0 ){
    console.log("N là số lẻ !");
}

if ( n > 0){
    console.log("n là số dương !");
} else if ( n < 0 ){
    console.log("n là số âm !");
} else if ( n === 0){
    console.log(" n là 0 ! ");
} 

for (let i = 1; i < n ; i++){
if ( n > 0 ){
    console.log(` các số từ 1 đến n là: ${ i + 1 } `);
    
} else if ( n <= 0 ){
    console.log("Giá trị n không hợp lệ để tạo dãy số");
}
} 

 
