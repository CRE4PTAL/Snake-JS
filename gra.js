let przegrana = false;
let cialo = false;
let timeFlow = true;

let ruchy = [" "];
let bodyTablica = [];

let snakeBodyX = [];
let snakeBodyY = [];

let char = " ";
let snakeX = 0;
let snakeY = 19;

let licznik = 1;
let dlugosc = 1;

let snake = document.getElementById("snake");
let apple = document.getElementById("apple");
let board = document.getElementById("board");

let appleX = 10;
let appleY = 19;

$(function()
{
    start();

    let timer;
    let ele = document.getElementById("sek");
    time();


    document.addEventListener("keydown", function(e)
    {
        let keyPress = e.key;
        switch(keyPress){
            case "w":
                if(ruchy[ruchy.length-1] != "s"){
                    char = "w";
                }
                break;
            case "a":
                if(ruchy[ruchy.length-1] != "d"){
                    char = "a";
                }
                break;
            case "s":
                if(ruchy[ruchy.length-1] != "w"){
                    char = "s";
                }
                break;
            case "d":
                if (ruchy[ruchy.length-1] != "a"){
                    char = "d";
                }
                break;
        }
    })
    

    function move(){

        ruchy.push(char);
        ruchy.shift();
        //console.log(ruchy);

        moveBody();
        kolizja();
        
        setTimeout(bKolizja, 1000);
        setTimeout(move, 170);

        console.log(ruchy);

        switch(char){
            case "d":
                $("#snake").css
                ({
                    "left": "+=40px"
                })
                if(!cialo){
                    $("#snake").css({
                        "background-image": "url(obrazki/czescisnake/kadlobek/glowaprawosama.png)"
                    })
                }else{
                    $("#snake").css({
                        "background-image": "url(obrazki/czescisnake/glowa/glowaprawo.png)"
                    })
                }
                ++snakeX;
                break;
            case "a":
                $("#snake").css
                ({
                    "left": "-=40px"
                })
                if(!cialo){
                    $("#snake").css({
                        "background-image": "url(obrazki/czescisnake/kadlobek/glowalewosama.png)"
                    })
                }else{
                    $("#snake").css({
                        "background-image": "url(obrazki/czescisnake/glowa/glowalewo.png)"
                    })
                }
                --snakeX;
                break;
            case "w":
                $("#snake").css
                ({
                    "top": "-=40px"
                })
                if(!cialo){
                    $("#snake").css({
                        "background-image": "url(obrazki/czescisnake/kadlobek/glowagorasama.png)"
                    })
                }else{
                    $("#snake").css({
                        "background-image": "url(obrazki/czescisnake/glowa/glowagora.png)"
                    })
                }
                ++snakeY;
                break;
            case "s":
                $("#snake").css
                ({
                    "top": "+=40px"
                })
                if(!cialo){
                    $("#snake").css({
                        "background-image": "url(obrazki/czescisnake/kadlobek/glowadolsama.png)"
                    })
                }else{
                    $("#snake").css({
                        "background-image": "url(obrazki/czescisnake/glowa/glowadol.png)"
                    })
                }
                --snakeY;
                break;
            default:
                break;
        }
    }

    function kolizja()
    {
        if (snakeX == appleX && snakeY == appleY)
        {
            let ruch = ruchy[0];
            setTimeout(() => {
                ruchy.unshift(ruch);
            }, 1);

            grow();
            
            let validSpawn = true;

            do {
                validSpawn = true;
                let losowaX = Math.floor(Math.random() * 20);
                let losowaY = Math.floor(Math.random() * 20);
                
                if(losowaX == snakeX && losowaY == snakeY){
                    validSpawn = false;
                    console.log("invalid spawn");
                }

                for (let i = 0; i<bodyTablica.length; i++){
                    if(losowaX == snakeBodyX[i] && losowaY == snakeBodyY[i]){
                        validSpawn = false;
                        console.log("invalid spawn");
                    }
                }

                $("#apple").css("left", losowaX * 40 + "px");
                $("#apple").css("bottom", losowaY * 40 + "px");
    
                appleX = losowaX;
                appleY = losowaY;
            } while (validSpawn == false);
        }
    }

    function bKolizja()
    {
        if(!przegrana){
        if(snakeX >= 20 || snakeX <= -1 || snakeY >= 20 || snakeY <= -1)
            {
                $("#snake").remove();
                $("#apple").remove();
                for (body of bodyTablica){
                    $(`#${body}`).remove();
                }
                $("body").animate({
                    opacity: 0,
                }, 1000)
                setTimeout(() => {
                    $("#board").css("opacity", "0");
                    $("#cialo").css("margin", "0 auto");
                    $("body").animate({
                        opacity: 100,
                    }, 1000)
                }, 1000)
                timeFlow = false;
                przegrana = true;
            }
            for (let i = 0; i<bodyTablica.length; i++){
                if(snakeX == snakeBodyX[i] && snakeY == snakeBodyY[i]){
                    $("#snake").remove();
                    $("#apple").remove();
                    for (body of bodyTablica){
                        $(`#${body}`).remove();
                    }
                    $("body").animate({
                        opacity: 0,
                    }, 1000)
                    setTimeout(() => {
                        $("#board").css("opacity", "0");
                        $("#cialo").css("margin", "0 auto");
                        $("body").animate({
                            opacity: 100,
                        }, 1000)
                    }, 1000)
                    timeFlow = false;
                    przegrana = true;
                }
            }
        }
    }

    function moveBody()
    {
        let i = 1;
        for (body of bodyTablica){
            ++i;
            if(ruchy[ruchy.length-i] == "d"){
                $(`#${body}`).css
                ({
                    "left": "+=40px"
                })
                if(ruchy.length-i == 0){
                    switch(ruchy[1]){
                        case "w":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecgora.png)"
                            })
                            break;
                        case "s":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecdol.png)"
                            })
                            break;
                        case "a":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/konieclewo.png)"
                            })
                            break;
                        case "d":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecprawo.png)"
                            })
                            break;
                    }
                }else if(ruchy[ruchy.length-i+1] == "d"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/wazpoziom.png)"
                    })
                }else if(ruchy[ruchy.length-i+1] == "w"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/rog/rogprawodol.png)"
                    })
                }else if(ruchy[ruchy.length-i+1] == "s"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/rog/rogprawogora.png)"
                    })
                }
                ++snakeBodyX[i-2];
            }else if (ruchy[ruchy.length-i] == "a"){
                $(`#${body}`).css
                ({
                    "left": "-=40px"
                })
                if(ruchy.length-i == 0){
                    switch(ruchy[1]){
                        case "w":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecgora.png)"
                            })
                            break;
                        case "s":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecdol.png)"
                            })
                            break;
                        case "a":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/konieclewo.png)"
                            })
                            break;
                        case "d":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecprawo.png)"
                            })
                            break;
                    }
                }else if(ruchy[ruchy.length-i+1] == "a"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/wazpoziom.png)"
                    })
                }else if(ruchy[ruchy.length-i+1] == "w"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/rog/roglewodol.png)"
                    })
                }else if(ruchy[ruchy.length-i+1] == "s"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/rog/roglewogora.png)"
                    })
                }
                --snakeBodyX[i-2];
            }else if (ruchy[ruchy.length-i] == "w"){
                $(`#${body}`).css
                ({
                    "top": "-=40px"
                })
                if(ruchy.length-i == 0){
                    switch(ruchy[1]){
                        case "w":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecgora.png)"
                            })
                            break;
                        case "s":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecdol.png)"
                            })
                            break;
                        case "a":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/konieclewo.png)"
                            })
                            break;
                        case "d":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecprawo.png)"
                            })
                            break;
                    }
                }else if(ruchy[ruchy.length-i+1] == "w"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/wazpion.png)"
                    })
                }else if(ruchy[ruchy.length-i+1] == "d"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/rog/roglewogora.png)"
                    })
                }else if(ruchy[ruchy.length-i+1] == "a"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/rog/rogprawogora.png)"
                    })
                }
                ++snakeBodyY[i-2];
            }else if (ruchy[ruchy.length-i] == "s"){
                $(`#${body}`).css
                ({
                    "top": "+=40px"
                })
                if(ruchy.length-i == 0){
                    switch(ruchy[1]){
                        case "w":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecgora.png)"
                            })
                            break;
                        case "s":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecdol.png)"
                            })
                            break;
                        case "a":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/konieclewo.png)"
                            })
                            break;
                        case "d":
                            $(`#${body}`).css({
                                "background-image": "url(obrazki/czescisnake/koniec/koniecprawo.png)"
                            })
                            break;
                    }
                }else if(ruchy[ruchy.length-i+1] == "s"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/wazpion.png)"
                    })
                }else if(ruchy[ruchy.length-i+1] == "d"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/rog/roglewodol.png)"
                    })
                }else if(ruchy[ruchy.length-i+1] == "a"){
                    $(`#${body}`).css({
                        "background-image": "url(obrazki/czescisnake/rog/rogprawodol.png)"
                    })
                }
                --snakeBodyY[i-2];
            }
        }
    }
    function grow(){
        setTimeout(() => {
            cialo = true;
        }, 170);

        let X = snakeX;//left
        let Y = snakeY;//bottom

        let id = `snakeBody${dlugosc}`;

        for (let i = ruchy.length-2; i>=0; i--){
            switch(ruchy[i]){
                case "d":
                    X-=1;
                    break;
                case "a":
                    X+=1;
                    break;
                case "w":
                    Y-=1;
                    break;
                case "s":
                    Y+=1;
                    break;
                default:
                    break;
            }
        }

        snakeBodyX.push(X);
        snakeBodyY.push(Y);

        bodyTablica.push(id);
        div = document.createElement('div');
        div.className = "snakeBody";
        div.id = id;
        div.style.left = 40*X+"px";
        div.style.bottom = 40*Y+"px";
        document.getElementById("board").appendChild(div);
        switch(ruchy.length[0]){
            case "w":
                $(`${id}`).css("background-image","url(obrazki/czescisnake/koniec/koniecgora.png)")
                break;
            case "s":
                $(`${id}`).css("background-image","url(obrazki/czescisnake/koniec/koniecdol.png)")
                break;
            case "a":
                $(`${id}`).css("background-image","url(obrazki/czescisnake/koniec/konieclewo.png)")
                break;
            case "d":
                $(`${id}`).css("background-image","url(obrazki/czescisnake/koniec/koniecprawo.png)")
                break;
        }
        delete(div);

        document.getElementById("counter").innerText = licznik++;
        document.getElementById("dlugosc").innerText = ++dlugosc;

        
    }
    function start(){
        move();
        $("#apple").css("visibility","visible");
        $("#snake").css("visibility","visible");

        let losowaX = Math.floor(Math.random() * 20);
        let losowaY = Math.floor(Math.random() * 20);
        
        snakeX = losowaX;
        snakeY = losowaY;

        $("#snake").css("left", losowaX * 40 + "px");
        $("#snake").css("bottom", losowaY * 40 + "px");

        do {
            losowaX = Math.floor(Math.random() * 20);
            losowaY = Math.floor(Math.random() * 20);
    
            $("#apple").css("left", losowaX * 40 + "px");
            $("#apple").css("bottom", losowaY * 40 + "px");
        } while (losowaX == snakeX && losowaY == snakeY);

        appleX = losowaX;
        appleY = losowaY;
    }

    function time()
        {
            let sec = 1;
            
                timer = setInterval(() => {   
                    if(timeFlow)
                    {
                        ele.innerHTML = sec;
                        sec++;
                    }
                }, 1000)
        }
})