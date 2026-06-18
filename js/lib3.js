const products = [
  { id:"1",
    name:"NGÔ GIA",
    price:30000,
    description:"Thức uống đặc trưng với hương vị trà sữa đậm đà, kết hợp cùng lớp kem béo mịn, mang đến cảm giác thơm ngon và dễ thưởng thức",
    image:"../assets/image/trasuangogia.jpeg",
    link:"chi-tiet.html"
  },
  { id:"2",
    name:"MATCHA LATTE",
    price:30000,
    description:"Sự hòa quyện giữa bột matcha nguyên chất và sữa tươi, tạo nên hương vị thanh mát, thơm nhẹ và giàu dinh dưỡng",
    image:"../assets/image/matcha.jpg",
    link:"chi-tiet.html"
  },
  { id:"3",
    name:"BẠC XỈU",
    price:50000,
    description:"Thức uống nổi tiếng của Sài Gòn với nhiều sữa, ít cà phê, vị ngọt béo đặc trưng và hương thơm cà phê nhẹ nhàng",
    image:"../assets/image/bs.jpg",
    link:"chi-tiet.html"
  },
  { id:"4",
    name:"CAM ÉP",
    price:25000,
    description:"Nước cam tươi nguyên chất giàu vitamin C, vị chua ngọt tự nhiên giúp giải khát và tăng cường sức khỏe",
    image:"../assets/image/cam.jpg",
    link:"chi-tiet.html"
  },
  { id:"5",
    name:"TRÀ ĐƯỜNG",
    price:25000,
    description:"Trà pha cùng đường theo công thức truyền thống, mang hương vị thanh mát, dễ uống và phù hợp cho mọi lứa tuổi",
    image:"../assets/image/traduong.jpg",
    link:"chi-tiet.html"
  }
];

function addItemV2(product) {
    document.getElementById("product-list").innerHTML += `
        <div class="col">
            <div class="card product-item h-100">
                <div class="product-image">
                    <img class="card-img-top" src="${product.image}" alt="${product.name}">
                </div>
                <div class="card-body bg-light product-info">
                    <h4 class="card-title">${product.name}</h4>
                    <h5 class="card-text">${product.price.toLocaleString('vi-VN')} VNĐ</h5>
                    <p class="card-text">${product.description}</p>
                    <a class="btn btn-info" href="${product.link}">Xem chi tiết</a>
                </div>
            </div>
        </div>
    `;
}

function addItem(name, price, description, link, image)
{
    const item = document.createElement("div");
    item.setAttribute("class", "container-item");

    const containerImage = document.createElement("div");
    containerImage.setAttribute("class", "container-image");

    const imageProduct = document.createElement("img");
    imageProduct.setAttribute("src", image);
    imageProduct.setAttribute("alt", name);
    imageProduct.style.width = "100%";
    imageProduct.style.maxWidth = "200px";

    containerImage.appendChild(imageProduct);

    const containerInfo = document.createElement("div");
    containerInfo.setAttribute("class", "container-info");

    // Tên sản phẩm
    const nameProduct = document.createElement("h3");
    nameProduct.innerHTML = name;

    // Giá
    const priceProduct = document.createElement("p");
    priceProduct.innerHTML = price;

    // Mô tả
    const descProduct = document.createElement("p");
    descProduct.innerHTML = description;

    // Link
    const linkProduct = document.createElement("a");
    linkProduct.innerHTML = "Xem chi tiết";
    linkProduct.setAttribute("href", link);

    containerInfo.appendChild(nameProduct);
    containerInfo.appendChild(priceProduct);
    containerInfo.appendChild(descProduct);
    containerInfo.appendChild(linkProduct);

    item.appendChild(containerImage);
    item.appendChild(containerInfo);

    document.getElementById("container-product-list")
            .appendChild(item);
}
