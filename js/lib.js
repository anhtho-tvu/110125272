/*javascrip*/
function inBCC (n)
{
        let result ="";
        let i = 1;
        while(i <= 10)
        { 
            result += `${n} x ${i} = ${n*i} <br> `; 
            i++;
        }
        document.getElementById("result").innerHTML = result; 
}
function addItem(name, price, description, link, image)
{ 
    // TẠO KHUNG CHỨA CONTAINER-ITEM 
    const item = document.createElement("div");
 
    item.setAttribute("class", "container-item");

    //trong một tem có khung chứa container-item và container-info

    //tạo khung chứa CONTAINER-Image 
    const containerImage = document.createElement("div");
    containerImage.setAttribute("class", "container-image");

    // tạo 1 ảnh
    const imageProduct = document.createElement("img");
    imageProduct.setAttribute("src",image); //truyền tham số img 
    imageProduct.setAttribute("alt",name); 
    imageProduct.setAttribute("style","width:100%; max-width:150px;"); 

    //chèn đối tượng ảnh vào khung chứa 
     containerImage.appendChild(imageProduct);

     // TẠO 4 ĐỨA CON 
     const nameProduct = document.createElement("p");
     nameProduct.innerHTML = name;

     const priceProduct = document.createElement("p");
     priceProduct.innerHTML = price;

     const descProduct = document.createElement("p");
     descProduct.innerHTML = description;

     const linkProduct = document.createElement("p");
     linkProduct.innerHTML ="Xem chi tiết";
     linkProduct.setAttribute("href", link);

     //them con vào khung chứa info

     containerInfo.appendChild(nameProduct);
     containerInfo.appendChild(priceProduct);
     containerInfo.appendChild(descProduct);
     containerInfo.appendChild(linkProduct);
  
      //thêm con vào khung chứa info 
      item.appendChild(containerImage);
      //đưa khung ảnh và item
      item.appendChild(containerInfo);
      //đưa khung chưa container-product-list và container
      document.getElementById("container-product-list").appendChild(item);

}