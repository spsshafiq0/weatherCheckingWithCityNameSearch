const inputValue=document.getElementById("inputCity");
const button=document.getElementById("button1");
const output=document.getElementById("ShowOutput");
const suggestionBox=document.getElementById("suggestionBox");
apiKey="850fa687f7d81896eefd1960592e120b";

button.addEventListener("click",async () =>{
    let city=inputValue.value;
    
        if(city===""){
            output.innerText="Please Enter a city Name";
            return;
        }
    output.innerText="Loading Weather data... ... ...";

    try{
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response=await fetch(url);
        if(!response.ok){
            throw new Error("City not found")
            return;
        }

        const data =await response.json();
        const temp=data.main.temp;
        const weatherDescription=data.weather[0].description;

        output.innerText=`City: ${city} \n temp: ${temp}C \n Weather:${weatherDescription}`;
        inputValue.value=""
    }catch(error ){
        output.innerText=error.message;
    }
});

inputValue.addEventListener("input",async()=>{
    const query=inputValue.value;
    if(query.length<2){
        suggestionBox.innerHTML=""
        return;
    }
    try{
        const georul=`https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`;
        const response=await fetch(georul);
        const cities=await response.json()
        suggestionBox.innerHTML=""
        cities.forEach((item)=>
        {
            const div=document.createElement("div")
            div.classList.add("suggestion-item");


            div.innerText=`${item.name},${item.country}`

            div.addEventListener("click",()=>{
                inputValue.value=item.name;
                suggestionBox.innerHTML=""
                button.click();
            })
            suggestionBox.appendChild(div)
        })
    }catch(error){
        console.log("sugg err",error);
    }
})

document.addEventListener("click",(e)=>{
    if(e.target !==inputValue){
        suggestionBox.innerHTML="";
    }
})



inputValue.addEventListener("keypress",(event)=>
    {
        if(event.key==="Enter"){
            button.click();
        }
    }
    )






