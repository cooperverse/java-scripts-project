const find_player =(event)=>{
    event.preventDefault()
    const in_data = document.getElementById("srch").value
    fetch(`https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p=${in_data}`)
    .then(response => response.json())
    .then(items => {
        const productContainer = document.getElementById("card-container");
        productContainer.innerHTML=""
        card(items)
    });
}
const display_player = (event) => {
    
    const word = ['a', 'b', 'c', 'd', 'e'];

    for (let i = 0; i < word.length; i++) {
        const in_data = word[i];
        fetch(`https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p=${in_data}`)
            .then(response => response.json())
            .then(items => {
                card(items); 
            })
    }
}


const card=(items)=>{
    const productContainer = document.getElementById("card-container");
    if(!items.player)
        productContainer.innerHTML=`<h3 class="align-self-center border border-warning fw-bolder text-danger p-3">Sorry person Not Found ! </h3> `
    items.player.forEach(person => {
    const div = document.createElement("div")
    const img_src = person.strThumb ? person.strThumb : "images/blankphoto.png";
    div.innerHTML =`
    <div id="card" class="card m-2" style="width: 18rem;">
        <img src=${img_src} class="card-img-top" alt="...">
        <div class="card-body">
            <h5 class="card-title">Name: <span class="fw-normal">${person.strPlayer}</span></h5>
            <h6 class="card-text ">Team: <span class="fw-normal">${person.strTeam}</span></h6>
            <h6 class="card-text ">Sport: <span class="fw-normal">${person.strSport}</span></h6>
            <h6 class="card-text ">Nationality: <span class="fw-normal">${person.strNationality}</span></h6>
            <h6 class="card-text ">Gender: <span class="fw-normal">${person.strGender}</span></h6>
            <h6 class="card-text ">Date of Birth: <span class="fw-normal">${person.dateBorn}</span></h6>
            <div class="link" >
            <h6 class="card-link">Social Meadia: </h6>
            <a href=${person.strFacebook}target="_blank"><img src="images/facebook_logo.png" class="social_img" alt=""></a>
            <a href="${person.strInstagram}" target="_blank"><img src="images/instagram-icon.jpg" class="social_img" alt=""></a>
            </div>
                
            <button class="btn btn-info" data-bs-toggle="modal" data-bs-target="#staticBackdrop" onclick="details(${person.idPlayer})">Details</button>
            <button class="btn btn-primary" id="limited" onclick="add_group(${person.idPlayer})"data-toggle="modal" data-target="#exampleModalCenter">Add To Group</button>
        </div>
    </div>
`
    productContainer.appendChild(div) 
        
        
    });
    
};
const add_group=(id)=>{

    const cnt = document.getElementById("count").innerText
    const convert_cnt = parseInt(cnt)
    if(convert_cnt>=11)
    {
        show_warning()
        return
    }
    else
    {
        document.getElementById("count").innerText = convert_cnt+1
        const clickedButton = event.target;
        clickedButton.style.backgroundColor = "green";
        clickedButton.innerText = "Already Added";
        clickedButton.disabled = true;

        const show_card = document.getElementById("show-member")
        fetch(`https://www.thesportsdb.com/api/v1/json/123/lookupplayer.php?id=${id}`)
        .then(response => response.json())
        .then(items => {
            const player  = items.players[0]
            const member=document.createElement("div")
            member.classList.add("member")
            const img_src = player.strThumb ? player.strThumb : "images/blankphoto.png"; 
            member.innerHTML =`
                <div class="card m-0" style="width: 14rem;">
                    <img src=${img_src} class="card-img-top w-100" alt="...">
                    <div class="card-body">
                        <h5 class="card-title">Name: <span class="fw-normal">${player.strPlayer}</span></h5>
                    </div>
                </div>
            `
            show_card.appendChild(member)
        });
    
    }  
}
const show_warning=()=>{
    const modal = new bootstrap.Modal(document.getElementById("alertModal")) 
    modal.show()
}
const details=(id)=>{
    
    
    fetch(`https://www.thesportsdb.com/api/v1/json/123/lookupplayer.php?id=${id}`)
        .then(response => response.json())
        .then(items => {
            const detail = document.getElementById("details")
            const player  = items.players[0]
            const img_src = player.strThumb ? player.strThumb : "images/blankphoto.png"; 
            detail.innerHTML =`
                
                <img src=${img_src} class="card-img-top w-100" alt="...">
                <div class="card-body">
                    <h6>Name: <span class="fw-normal">${player.strPlayer}</span></h6>
                    <h6>Nationality: <span class="fw-normal">${player.strNationality}</span></h6>
                    <h6>Team: <span class="fw-normal">${player.strTeam}</span></h6>
                    <h6>Sport: <span class="fw-normal">${player.strSport}</span></h6>
                    <h6>Date of Birth: <span class="fw-normal">${player.dateBorn}</span></h6>
                    <h6>Jursy Number: <span class="fw-normal">${player.strNumber}</span></h6>
                    <h6>Description: <span class="fw-normal">${player.strDescriptionEN.slice(0,160)}.</span></h6>
                </div>
            `
        });
    
}
display_player(event)
