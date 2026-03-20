async function genWord() {
    const wordResponse = await fetch("https://random-word-api.herokuapp.com/word");
    if(!wordResponse.ok){
        console.error("error getting random word.", wordResponse);
        return genWord();
    }
    const randomWord = await wordResponse.json();
    
    console.log(randomWord);

    const result = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${randomWord}`);

    if(!result.ok){
        console.error("error fetching");
        return genWord();
    }

    const data = await result.json();
    const entry = data[0];

    const word = entry.word;
    const definition = entry.meanings[0].definitions[0].definition;
    console.log(word);
    
    document.getElementById("word").innerText = word;
    document.getElementById("definition").innerText = definition;

    return {"word": word, "definition": definition};
};

genWord();