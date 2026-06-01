const spbc = sanpham.filter(item => item.loai === "bán chạy");




for (let i = 0; i < spbc.length; i++) {
    document.getElementById("spbc").innerHTML +=
        `
    <div class="col-md-3">
        <div class="card">
            <img class="card-img-top" src="./imges/${spbc[i].hinh}" alt="Card image">
            <div class="card-body">
                <h4 class="card-title">${spbc[i].ten}</h4>
                <p class="card-text">${spbc[i].gia}</p>
                <div class="d-flex justify-content-between gap-2 mt-2">

            <button class="btn-detail"
                onclick='detail(${spbc[i].id})'>
                Chi Tiết
            </button>

            <button class="btn-addcart"
                onclick='addCart(this)'>
                Thêm
            </button>

        </div>
                    </div>
                </div>
            </div>
    `
    console.log(spbc[i].id)
}

function detail(i) {
    window.location.href = `detail.html?id=${i}` // chuyển sang trang detail.html
}