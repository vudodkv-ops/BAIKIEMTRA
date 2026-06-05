function tinhTrungBinh(arr) {
    if (arr.length > 50) {
        return "Mảng quá dài";
    }

    var tong = 0;
    var dem = 0;

    for (var i = 0; i < arr.length; i++) {
        if (arr[i] % 3 === 0) {
            tong = tong + arr[i];
            dem = dem + 1;
        }
    }

    if (dem === 0) {
        return "Không có số chia hết cho 3";
    }

    return tong / dem;
}

// Chạy thử
var mang = [3, 5, 6, 9];
console.log(tinhTrungBinh(mang));