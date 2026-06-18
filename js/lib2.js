//Khai báo một đối tượng

const products = [
    {
        id:"1",
        name:"MATCHA LATTE",
        price:30.000,
        description:"Sự hòa quyện giữa bột matcha nguyên chất và sữa tươi, tạo nên hương vị thanh mát, thơm nhẹ và giàu dinh dưỡng",
        image:"../assets/image/matcha.jpg",
        link:"chi-tiet.html"
    },
    {
        id:"2",
        name:"TRÀ SỮA ",
        price:30.000,
        description:"Thức uống đặc trưng với hương vị trà sữa đậm đà, kết hợp cùng lớp kem béo mịn, mang đến cảm giác thơm ngon và dễ thưởng thức ",
        image:"../assets/image/trasua.jpg",
        link:"chi-tiet.html"
    },
    {
        id:"3",
        name:"BẠC XỈU ",
        price:27.000,
        description:"Thức uống nổi tiếng của Sài Gòn với nhiều sữa, ít cà phê, vị ngọt béo đặc trưng và hương thơm cà phê nhẹ nhàng  ",
        image:"../assets/image/bs.jpg",
        link:"chi-tiet.html"
    },
    {
        id:"4",
        name:"CAM ÉP ",
        price:27.000,
        description:"Nước cam tươi nguyên chất giàu vitamin C, vị chua ngọt tự nhiên giúp giải khát và tăng cường sức khỏe",
        image:"../assets/image/cam.jpg",
        link:"chi-tiet.html"
    },
    {
        id:"5",
        name:"TRÀ ĐƯỜNG ",
        price:27.000,
        description:"Trà pha cùng đường theo công thức truyền thống, mang hương vị thanh mát, dễ uống và phù hợp cho mọi lứa tuổi",
        image:"../assets/image/traduong.jpg",
        link:"chi-tiet.html"
    },
    
];



function addItem(name, price, description, link, image)
{
    // tạo khung chứa container item
   const item = document.createElement("div");
   item.setAttribute("class", "container-item");

   // tạo khung chứa container img
   const containerImage = document.createElement("div");
   containerImage.setAttribute("class", "container-image");

   //tạo ảnh
   const ImageProduct = document.createElement("img");
   ImageProduct.setAttribute("src", image);//truyền tham số
   ImageProduct.setAttribute("alt", name);
   ImageProduct.setAttribute("style", "width:100%; max-width:150px;");

   // chèn đối thượng ảnh vào khung
   containerImage.appendChild(ImageProduct);

    // tạo khung chứa container info
    const containerInfo = document.createElement("div");
   containerInfo.setAttribute("class", "container-info");

   // tạo con
   const nameProduct = document.createElement("p");
   nameProduct.innerHTML = name;

   const priceProduct = document.createElement("p");
   priceProduct.innerHTML = price;

   const descProduct = document.createElement("p");
   descProduct.innerHTML = description;

   const linkProduct = document.createElement("a");
   linkProduct.innerHTML ="Xem chi tiết";
   linkProduct.setAttribute("href", link);

   //thêm con vào khung cứa info
   containerInfo.appendChild(nameProduct);
   containerInfo.appendChild(priceProduct);
   containerInfo.appendChild(descProduct);
   containerInfo.appendChild(linkProduct);

   // đưa khung vào item
   item.appendChild(containerImage);

   //đưa khung info vào item
   item.appendChild(containerInfo);

   // đưa khung chứa container peoduct list vào container
   document.getElementById("container-product-list").appendChild(item);
}
function addItemV2(obj)
{
    const list = document.getElementById("product-list");
    list.innerHTML +=`
                <div class="col">
                    <div class="card product-item">
                        <div class="product-image">
                            <img class="card-img-top" src="${obj.image}" alt="${obj.name}">
                        </div>
                        <div class="card-body bg-light product-info">
                            <h4 class="card-title">${obj.name}</h4>
                            <h5 class="card-text">${obj.price}000 ₫</h5>
                            <p class="card-text">${obj.description}</p>
                            <a class="btn btn-info" href="${obj.link}?id=${obj.id}">Xem chi tiết</a>
                        </div>
                    </div>
                </div>
    `;
}


function loadAllProducts(array)
{
    let i = 0;
    while(i<array.length)
    {
        addItemV2(array[i]);
        i++;
    }
}