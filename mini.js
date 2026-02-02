


let loginattempts = 0;

do {
let username = prompt("Mời bạn nhập tài khoản:").trim();

let password = prompt("Mời bạn nhập mật khẩu:").trim();

    if (username === "admin" && password === "12345") {
        alert("Đăng nhập thành công!");
        break;
    } else {
        loginattempts++;
        let remaining = 3 - loginattempts;

        if (username !== "admin" && password !== "12345") {
            alert(`Sai cả tài khoản và mật khẩu! Bạn còn ${remaining} lần thử.`);
        } else if (username !== "admin" ) {
            alert(`Sai tài khoản! Bạn còn ${remaining} lần thử.`);
        } else {
            alert(`Sai mật khẩu! Bạn còn ${remaining} lần thử.`);
        }
    }
    
} while (loginattempts < 3 );

let choice;
  do {
    let menu =  "1. Phân loại mã số sách (Chẵn/Lẻ)\n" +
               "2. Thiết kế sơ đồ kho sách (Dạng lưới)\n" +
               "3. Dự toán phí bảo trì sách theo năm\n" +
               "4. Tìm mã số sách may mắn\n" +
               "5. Thoát\n" +
               "Vui lòng nhập lựa chọn của bạn : ";

    choice = Number(prompt(menu));

    switch (choice) {
      case 1:
        let SumBook = 0;             
        let Science = 0;          
        let Art = 0;       
        let BookId;                   

        alert("Nhập các mã số sách 'Nhập 0 để dừng' :");

        while (true) {
        let Input = prompt("Nhập mã số sách:");
        BookId = Number(Input);

    if (isNaN(BookId)) {
        alert("Vui lòng nhập số nguyên hợp lệ!");
        continue;
    }
    if (BookId === 0) {
        break;
    }
    SumBook++;
    if (BookId % 2 === 0) {
        Science++;   
    } else {
        Art++; 
    }
}
console.log(` Tổng số lượng mã sách đã nhập: ${SumBook}`);

console.log(` Số mã chẵn (Sách khoa học): ${Science}`);

console.log(` Số mã lẻ (Sách nghệ thuật): ${Art}`);


      case 2:
        let row = Number(prompt("Nhập số hàng của kho:"));

        let col = Number(prompt("Nhập số cột của kho:"));

     if (isNaN(row) || isNaN(col) || row <= 0 || col <= 0) {
         alert("Số hàng và cột phải là số dương!");
        break;
       }
         console.log(`Bản đồ kho sách (${row}  và   ${col}) `);

         for (let hang = 1; hang <= row; hang++) {
    
    let content = ""; 
    
    for (let cot = 1; cot <= col; cot++) {
        
        let pos = `[${hang}-${cot}]`;  
        
        if (hang === cot) {
            pos += "(*Kệ ưu tiên*)";
        }
        
        content += pos + " ";
    }
    
    console.log(content);
}

alert("Đã in bản đồ kho ra Console");

      case 3:
          let quantity = Number(prompt("Nhập số lượng sách hiện có:"));

          let currentcostperbook = Number(prompt("Nhập phí bảo trì cho 1 cuốn (VNĐ):"));

          let years = Number(prompt("Nhập số năm dự toán:"));

       if (isNaN(quantity) || isNaN(currentcostperbook) || isNaN(years)) {
       alert("Dữ liệu nhập vào phải là số!");
       break;
  }
     console.log("Dự toán phí bảo trì sách theo năm..... ");

      for (let year = 1; year <= years; year++) {

          totalCost = quantity * currentcostperbook;

             console.log(`Năm ${year}: ${totalCost} VNĐ (Đơn giá: ${currentcostperbook}/cuốn)`,
             );

                currentcostperbook = currentcostperbook * 1.1;
        }
            alert("Đã hoàn thành bảng dự toán tại Console.");

      case 4:
      let test = Number(prompt("Bạn muốn kiểm tra mã sách may mắn từ 1 đến bao nhiêu?"));

     if (isNaN(test) || test <= 0) {
      alert("Vui lòng nhập một số nguyên dương hợp lệ!");
       break;
    }

      let luckyNumber = 0;
      let luckyList = "";

console.log(" MÃ SÁCH MAY MẮN (Bội số của 3, KHÔNG chia hết cho 5)");

     for (let code = 1; code <= test; code++) {
    if (code % 3 === 0 && code % 5 !== 0) {
        luckyList+= code + "  ";  
        luckyNumber++;
    }
}

     if (luckyNumber=== 0) {
    console.log("Không có mã sách may mắn nào trong khoảng này");
    } else {
     console.log("Danh sách:" + luckyList);
   }
    console.log(` Tổng cộng có ${luckyNumber} mã may mắn`);

     alert(`Tìm thấy ${luckyNumber} mã may mắn.`);

      case 5:
        alert("Hệ thống đang đăng xuất... Hẹn gặp lại!");
        break;
      default:
        alert("Lựa chọn không hợp lệ, vui lòng thử lại!");
    }
  } while (choice !== 5);
