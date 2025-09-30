
function render () {
    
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