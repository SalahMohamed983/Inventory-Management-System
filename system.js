let title = document.querySelector("input[ placeholder=title]");
let ads = document.querySelector("input[placeholder=ads]");
let discount = document.querySelector("input[placeholder=discount]");
let taxes = document.querySelector("input[placeholder=taxes]");
let price = document.querySelector("input[placeholder=price]");
let category = document.querySelector("input[placeholder=category]");
let search = document.querySelector("input[placeholder=search]");
let count = document.querySelector("input[placeholder=count]");
let total = document.querySelector(".total");
let create = document.querySelector(".button");
let title2 = document.querySelector(".title");
let category2 = document.querySelector(".category");
let deleteAll = document.querySelector(".deleteAll");
let deleteAllSpan = document.querySelector(".deleteAll span");
let tbody = document.querySelector("table tbody");
let update = document.querySelectorAll(".update");
let inputs = document.querySelectorAll("input");
let inputArray = [...inputs];
let updateArray = [...update];
let mood = "create";
//..............................
let calclator = document.querySelectorAll(".number");
let calcArray = [...calclator];
let temp;
// console.log(calcArray)

calcArray.forEach((calc) => {
    calc.addEventListener("input", totaler)
})
function totaler() {
    if(calclator[0].value == "") {
        total.innerHTML = "Enter Price";
        total.style.backgroundColor= "#a00d02";
    }else{
            let result = eval(+calcArray[0].value + +calcArray[1].value + +calcArray[2].value - +calcArray[3].value);
            total.innerHTML = `Total: ${result}`;
    total.style.backgroundColor= "#040";
    
    }
}
//..............................
let arry;
if(localStorage.product != null) {
    arry = JSON.parse(localStorage.product);
    // console.log(JSON.parse(localStorage.product))
}else{
    arry = [];
}
function remove() {
    inputArray.map((ele) => {
        ele.value = "";
    })
    total.innerHTML = "total";
    total.style.backgroundColor= "#a00d02";
}
//.........................

for (let loop = 0; loop < 2; loop++) {
    let tex = document.createTextNode("validation input is empty");
    let elem = document.createElement("div");
    elem.classList.add(`elem`);
    elem.appendChild(tex);
    
    if (loop === 0) {
        count.after(elem);
    } else if (loop === 1) {
        title.after(elem);
    }
}

create.onclick = clicked;
window.addEventListener("keyup", (e) => {
    if(e.key == "Enter") {
    create.click(); 
}
})
function clicked() {
    let dataPro = {
        title1: title.value,
        price1: price.value,
        taxes1: taxes.value,
        ads1: ads.value,
        discount1: discount.value, 
        total1: total.innerHTML,
        count1: count.value,
        category1: category.value
    }
    if(mood == "create") {
        if(count.value <= 0 && title.value.length > 0) {
            document.querySelectorAll(".elem")[1].classList.add("delrem");
        }
        if(count.value > 0 && title.value.length == 0) {
            document.querySelectorAll(".elem")[0].classList.add("delrem");
            
        }
        if(count.value > 0 && title.value.length > 0 && price.value.length > 0) {
            document.querySelectorAll(".elem")[1].classList.remove("delrem")
            document.querySelectorAll(".elem")[0].classList.remove("delrem")
            for(let n= 0; n < count.value; n++) {
                arry.push(dataPro);
            }
            remove()
        }
    }else {
        count.style.display= "block";
        create.innerHTML = "Create"
        arry[temp] = dataPro;
        remove()
        mood = "create";
    }
    
    window.localStorage.setItem("product", JSON.stringify(arry));
    show()
}

//..............................

//..................
//..................
function show() {
    reload()
    tab = ""
    for(let i= 1; i < arry.length; i++) {
        deleteAllSpan.innerHTML = arry.length;
        tab += `
        <tr id="true">
        <td>${i + 1}</td>
        <td>${arry[i].title1}</td>
        <td>${arry[i].price1}</td>
        <td>${arry[i].taxes1}</td>
        <td>${arry[i].ads1}</td>
        <td>${arry[i].discount1}</td>
        <td>${arry[i].total1}</td>
        <td>${arry[i].category1}</td>
        <td><span onclick = "updateDate(${i})" class="update upt blue"> update </span></td>
        <td><span onclick= "deleteDate(${i})" class="delete del blue"> delete </span></td>
        </tr>`;  
        tbody.innerHTML = tab;
        //.........................
    }
}
show()

// console.log(deleteAll)
function reload() {
    
    if(window.localStorage.length == 0) {
        deleteAll.classList.add("apper");
    }else {
        deleteAll.classList.remove("apper");      
    }
}
deleteAll.onclick = deleteall;

function deleteall() {
    arry.splice(0);
    window.localStorage.clear();
    tbody.innerHTML = ""
    reload()
}
//..........................

function deleteDate(i) {
    arry.splice(i, 1)
    window.localStorage.product = JSON.stringify(arry);
    show();
}
// console.log(count)
function updateDate(ii) {
    mood = "update";
    count.style.display= "none";
    create.innerHTML = "Update"
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    })
    title.value =  arry[ii].title1;
    price.value = arry[ii].price1;
    taxes.value = arry[ii].taxes1;
    ads.value = arry[ii].ads1;
    discount.value =  arry[ii].discount1;
    total.innerHTML = arry[ii].total1;
    count.value = arry[ii].count1;
    category.value = arry[ii].category1;
    //..........................
    totaler()
    temp = ii;
}
    //.........................
    let moodSearch = "title";
    function getSearchId(id) {
        show()
        search.focus()
        if(id == "title"){
        moodSearch = "title";
    }
    else {
        moodSearch = "category";
    }
    search.placeholder = "Search by " + moodSearch;
    search.value = "";
}

function searchDate(val) {
    
    tab = ``
    for(let i = 0; i < arry.length; i++) {
 if(moodSearch == "title") {
         if(arry[i].title1.includes(val.toLocaleLowerCase())) {
            tab += `
            <tr id="true">
            <td>${i + 1}</td>
            <td>${arry[i].title1}</td>
            <td>${arry[i].price1}</td>
            <td>${arry[i].taxes1}</td>
            <td>${arry[i].ads1}</td>
            <td>${arry[i].discount1}</td>
            <td>${arry[i].total1}</td>
            <td>${arry[i].category1}</td>
            <td><span onclick = "updateDate(${i})" class="update upt blue"> update </span></td>
            <td><span onclick= "deleteDate(${i})" class="delete del blue"> delete </span></td>
            </tr>`;  
         }}
else {
    if(arry[i].category1.includes(val.toLocaleLowerCase())) {
       tab += `
       <tr id="true">
       <td>${i + 1}</td>
       <td>${arry[i].title1}</td>
       <td>${arry[i].price1}</td>
       <td>${arry[i].taxes1}</td>
       <td>${arry[i].ads1}</td>
       <td>${arry[i].discount1}</td>
       <td>${arry[i].total1}</td>
       <td>${arry[i].category1}</td>
       <td><span onclick = "updateDate(${i})" class="update upt blue"> update </span></td>
       <td><span onclick= "deleteDate(${i})" class="delete del blue"> delete </span></td>
       </tr>`;  
    }}}
    
tbody.innerHTML = tab;

}
//.........................