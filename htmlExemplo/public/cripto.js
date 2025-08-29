var chave = 0;

function criptografar() {
    for(i=0;i<5;i++) {
        chave = Math.floor((Math.random() * 1000000000) + 1);
        pausecomp(1000)
    }
    postMessage(chave);
}

function pausecomp(millis)
{
    var date = new Date();
    var curDate = null;
    do { curDate = new Date(); }
    while(curDate-date < millis);
}

criptografar();