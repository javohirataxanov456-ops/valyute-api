let uzs = document.querySelector(".uzs")
let usd = document.querySelector(".usd")
let data = []

async function getValyuta() {
    let response = await fetch("https://cbu.uz/uz/arkhiv-kursov-valyut/json/")
    console.log(response)
    data = await response.json()
    console.log(data)

    let valyuta = data.find((item)=> item.Ccy ).Rate
    console.log(valyuta);

    usd.addEventListener('input',()=>{
        uzs.value = Math.floor(valyuta * usd.value)
    })
}
getValyuta()