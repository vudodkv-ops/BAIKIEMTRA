function tinhNgay(thangNam) {
    var mang = thangNam.split("/");
    var thang = parseInt(mang[0]);
    var nam = parseInt(mang[1]);

    if (thang === 1 || thang === 3 || thang === 5 || thang === 7 || thang === 8 || thang === 10 || thang === 12) {
        return 31;
    } else if (thang === 4 || thang === 6 || thang === 9 || thang === 11) {
        return 30;
    } else if (thang === 2) {
        // Kiểm tra năm nhuận
        if ((nam % 4 === 0 && nam % 100 !== 0) || (nam % 400 === 0)) {
            return 29;
        } else {
            return 28;
        }
    } else {
        return 0;
    }
}

// Chạy thử
console.log(tinhNgay("02/2020"));