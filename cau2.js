function kiemTraSoHoanHao(n) {
    var tong = 0;
    
    for (var i = 1; i < n; i++) {
        if (n % i === 0) {
            tong = tong + i;
        }
    }

    if (tong === n) {
        return true;
    } else {
        return false;
    }
}

// Chạy thử
console.log(kiemTraSoHoanHao(6));