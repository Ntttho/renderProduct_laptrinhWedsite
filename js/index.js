const containerProduct =
    document.getElementsByClassName("container-Product")[0];
const divPagination = document.getElementsByClassName("pagination")[0];
const products = cautrucdulieu.products;
const itemCountPerPage = 6;
let start = 0,
    end = 6;
currentPage = 0;
totalPage = Math.ceil(products.length / itemCountPerPage);

const renderingListProduct = (products) => {
    containerProduct.innerHTML = "";
    products.slice(start, end).forEach((product) => {
        let start = "";
        for (let i = 1; i <= 5; i++) {
            if (i < product.rating) start += "★";
            else start += "☆";
        }
        containerProduct.innerHTML += `
<div
    class="d-flex gap-2 border border-1 border-black"
    style="width: 350px; height: 150px"
    onclick="location.href='./html/detailProduct.html?id=${product.id}'"
>
    <img
        src="${product.images[0]}"
        class="card-img-top"
        alt="..."
        width="100%"
    />
    <div class="card-body">
        <h6 class="title">Essence Mascara Lash Princess</h6>
        <h6 class="price">${product.price}$</h6>
        <div class="text-warning" style="letter-spacing: 2px">
            ${start}
            <small class="ms-2 text-muted">${product.rating}/5</small>
        </div>
    </div>
</div>
            `;
    });
    renderPagination();
};

const renderPagination = () => {
    divPagination.innerHTML = "";
    divPagination.innerHTML += `<button class="btn btn-primary" ${
        start - itemCountPerPage < 0 ? "disabled" : ""
    } onclick = "prevPage()"><-</button>`;
    for (let i = 1; i <= totalPage; i++) {
        divPagination.innerHTML += `<button class="btn btn-primary" onclick="onPage(${i})">${i}</button>`;
    }
    divPagination.innerHTML += `<button class="btn btn-primary" ${
        end < products.length ? "" : "disabled"
    } onclick = "nextPage()">-></button>`;
};

const nextPage = () => {
    if (start < products.length - 1) {
        start += itemCountPerPage;
        end += itemCountPerPage;

        renderingListProduct(products);
    }
};

const prevPage = () => {
    if (start - itemCountPerPage >= 0) {
        start -= itemCountPerPage;
        end -= itemCountPerPage;

        renderingListProduct(products);
    }
};

const onPage = (page) => {
    start = itemCountPerPage * (page - 1);
    end = itemCountPerPage * page;

    renderingListProduct(products);
};

renderingListProduct(products);
