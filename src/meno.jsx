
function render () {
    let pasta = 0
    let pizza = 0
    let brger = 0
    let salad = 0
    let price = 0
    let p_sbad = document.getElementById("sbad")
    let input_title = document.getElementById("input-title")
    let input_info = document.getElementById("input-info")
    let input_cost = document.getElementById("input-cost")
    let input_img = document.getElementById("input-img")
    let body = document.getElementById("body")
    let gazajaded = []
    let fetcheddata2 = []
    let numder =0 
    let firstkh = true
    let ArraySabtSefaresh = []
    let fetchedData = []
    async function fetchdata(){
    try{
        let responce = await fetch ("./index.json")
        let data = await responce.json()
        data.forEach((item) => {
            fetchedData.push(item)
        })
    }catch(error){
        console.log(error);
    }
    finally{
        console.log("fetch data is over");
        
        }
    }
    fetchdata() 

    function fpasta(){pasta++}
    function fpizza(){pizza++}
    function fsalad(){salad++}
    function fbrger(){brger++}
    function rendertable (){
        price=fetchedData[0].cost*pasta+fetchedData[1].cost*brger+fetchedData[2].cost*pizza+fetchedData[3].cost*salad
        if(firstkh == true){
            price=price*90/100;
        }
        p_sbad.innerHTML = 
        (
            <>
            <div>
            <p>تعداد برگر ${brger}</p>
            <p>ـعداد پیتزا ${pizza}</p>
            <p> تعداد سالاد${salad}</p>
            <p>تعداد پاستا ${pasta}</p>
            <p>مجموع قیمت ${price}</p>
            </div>
            </>
        )
    }
    function sabt(){
    ArraySabtSefaresh.push(brger)
    ArraySabtSefaresh.push(pasta)
    ArraySabtSefaresh.push(pizza)
    ArraySabtSefaresh.push(salad)
    brger = 0   
    pasta = 0   
    pizza = 0   
    salad = 0
    console.log(ArraySabtSefaresh);
    ArraySabtSefaresh.splice(0,4)
    p_sbad.innerHTML=``   
    firstkh = false
    }
    
function fetchdata2(){
    let data2 = {
        title : input_title.value ,
        info : input_info.value ,
        cost : input_cost.value ,
        img : input_img.value
    }
    fetcheddata2.push(data2)
}

function rendermeno() {
    fetchdata2()
    input_cost.value = ""
    input_info.value = ""
    input_title.value = ""
    input_img.value = ""
    body.innerHTML += (
    <div style="padding:5px;" class="card">
    <div class="card-body">
    <img alt="${fetcheddata2[numder].title}" src="${fetcheddata2[numder].img}" class="card-img-top"/>
    <p class="card-title">${fetcheddata2[numder].title}</p>
    <p class="card-text">${fetcheddata2[numder].info}</p>
    <p>${fetcheddata2[numder].cost}</p>
    <button id="${fetcheddata2[numder].title}" class="btn btn-outline-secondary">افزودن به سبد خرید</button>
    </div>
    </div>
    )
    numder++
    }
    return (
        <>
        <h1 class="h1"><b>snapp food</b></h1>
        <p class="btn btn-outline-secondary">10%تخفیف برای اولین خرید</p>
        <h2 class="h2-Meno"><b>منو</b></h2>
        <div style="display: flex;" id="body">
            <div class="card">
                <div class="card-body">
                    <img src="https://tse4.mm.bing.net/th/id/OIP.t0YPQFwEFKJejqQS5OTBdQHaHT?pid=Api&P=0&h=180" class="card-img-top"/>
                    <p class="card-title"><b>پاستا الفردو</b></p>
                    <p class="card-text">سس خامه ای و قارچ و مرغ</p>
                    <p><b>330000 تومان</b></p>
                    <button class="btn btn-outline-secondary" id="btn_pasta"
                        onclick="fpasta()">افزودن به سبد خرید</button>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <img src="https://tse3.mm.bing.net/th/id/OIP.LjQlbu815e7yiA_bDeAKvQHaGL?pid=Api&P=0&h=220" class="card-img-top"/> 
                    <p class="card-title"><b>پیتزا مارگاریتا</b></p>
                    <p class="card-text">سس گوجه پنیر موزارلا</p>
                    <p><b>360000 تومان</b></p>
                    <button class="btn btn-outline-secondary " id="btn_pizza"
                        onclick="fpizza()">افزودن به سبد خرید</button>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <img src="https://tse2.mm.bing.net/th/id/OIP.Y2gBPBIV6UKE9pufxnzQ_gHaHa?pid=Api&P=0&h=220" class="card-img-top"/> 
                    <p class="card-title"><b>برگر دوبل</b></p>
                    <p class="card-text">گوشت دوبل پنیر چدار</p>
                    <p><b>280000 تومان</b></p>
                    <button class="btn btn-outline-secondary" id="btn_brger"
                        onclick="fbrger()">افزودن به سبد خرید</button>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <img src="https://tse4.mm.bing.net/th/id/OIP.PgCnNHerRLIVlhZgGweoigHaHa?pid=Api&P=0&h=180" class="card-img-top"/> 
                    <p class="card-title"><b>سالاد سزار</b></p>
                    <p class="card-text">کاهو نان تست سس سزار</p>
                    <p><b>190000 تومان</b></p>
                    <button class="btn btn-outline-secondary" id="btn_salad"
                        onclick="fsalad()">افزودن به سبد خرید</button>
                </div>
            </div>
        </div>
        <input id="input-title" type="text"/>
        <input id="input-info" type="text"/>
        <input id="input-cost" type="number"/>
        <input id="input-img" type="text"/>
        <button id="button" onclick="rendermeno()">submit</button>
        <h2>سبد خرید</h2>
        <div class="p-sbad" id="sbad">
        </div>
        <button class="btn btn-outline-secondary" onclick="sabt()">ثبت سفارش</button>
        </>
    )
}
export default render