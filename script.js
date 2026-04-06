const entrada = document.getElementById('entrada');
const salida = document.getElementById('salida');
let timer;

entrada.addEventListener('input', () => {
    // limpiar timer anterior
    clearTimeout(timer);

    const texto = entrada.value;

    if (texto.trim() === "") {
        salida.innerText = "La traducción aparecerá acá...";
        return;
    }

    // 500ms dsp de la últ tecla para llamar a la API
    timer = setTimeout(async () => {
        salida.innerText = "Traduciendo...";
        
        try {
            const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=es|en`;
            const res = await fetch(url);
            const data = await res.json();
            
            salida.innerText = data.responseData.translatedText;
        } catch (error) {
            salida.innerText = "Error al conectar con la API";
        }
    }, 500);
});