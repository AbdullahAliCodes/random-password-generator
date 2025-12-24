// Arrays for different options: All Characters, No Numbers, No Symbols, Only Letter

let allCharsArr = [letters = [ "A","B","C","D","E","F","G","H","I","J","K","L","M", "N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"], numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], symbols = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]]

let noNumbersArr = [letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"], symbols = ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]]

let noSymbolsArr = [letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"], numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]]

let onlyLettersArr = [letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]]

let passwordString1 = ""
let passwordString2 = ""

let passBox1 = document.getElementById("password-one")
let passBox2 = document.getElementById("password-two")

function genRandomPassword() {
    let passwordString1 = ""
    let passwordString2 = ""

    let length = document.getElementById("password-length").value
    let boolNumbers = document.getElementById("numbers-toggle").checked
    let boolSymbols = document.getElementById("symbols-toggle").checked

    if (length > 20) {
        length = 20
        document.getElementById("password-length").value = 20 // This updates the UI so the user sees the correction
    } else if (length < 8) {
        length = 8
        document.getElementById("password-length").value = 8
    }

    // Logic for No Symbols
    if (boolNumbers && !boolSymbols) {
        for (let i = 0; i < length; i++) {
            let randIndex1 = Math.floor(Math.random()*noSymbolsArr.length)
            let randIndex2 = Math.floor(Math.random()*noSymbolsArr[randIndex1].length)
            let randChar = noSymbolsArr[randIndex1][randIndex2]
            passwordString1 += randChar
        }
        for (let i = 0; i < length; i++) {
            let randIndex1 = Math.floor(Math.random()*noSymbolsArr.length)
            let randIndex2 = Math.floor(Math.random()*noSymbolsArr[randIndex1].length)
            let randChar = noSymbolsArr[randIndex1][randIndex2]
            passwordString2 += randChar
        }
    }
    // Logic for No Numbers
    else if (!boolNumbers && boolSymbols) {
        for (let i = 0; i < length; i++) {
            let randIndex1 = Math.floor(Math.random()*noNumbersArr.length)
            let randIndex2 = Math.floor(Math.random()*noNumbersArr[randIndex1].length)
            let randChar = noNumbersArr[randIndex1][randIndex2]
            passwordString1 += randChar
        }
        for (let i = 0; i < length; i++) {
            let randIndex1 = Math.floor(Math.random()*noNumbersArr.length)
            let randIndex2 = Math.floor(Math.random()*noNumbersArr[randIndex1].length)
            let randChar = noNumbersArr[randIndex1][randIndex2]
            passwordString2 += randChar
        }
    }
    // Logic for No Numbers & No Symbols
    else if (!boolNumbers && !boolSymbols) {
        for (let i = 0; i < length; i++) {
            let randIndex1 = Math.floor(Math.random()*onlyLettersArr.length)
            let randIndex2 = Math.floor(Math.random()*onlyLettersArr[randIndex1].length)
            let randChar = onlyLettersArr[randIndex1][randIndex2]
            passwordString1 += randChar
        }
        for (let i = 0; i < length; i++) {
            let randIndex1 = Math.floor(Math.random()*onlyLettersArr.length)
            let randIndex2 = Math.floor(Math.random()*onlyLettersArr[randIndex1].length)
            let randChar = onlyLettersArr[randIndex1][randIndex2]
            passwordString2 += randChar
        }
    }
    // Logic for all Characters
    else {
        for (let i = 0; i < length; i++){
            let randIndex1 = Math.floor(Math.random()*allCharsArr.length)
            let randIndex2 = Math.floor(Math.random()*allCharsArr[randIndex1].length)
            let randChar = allCharsArr[randIndex1][randIndex2]
            passwordString1 += randChar
        }
        for (let i = 0; i < length; i++){
            let randIndex1 = Math.floor(Math.random()*allCharsArr.length)
            let randIndex2 = Math.floor(Math.random()*allCharsArr[randIndex1].length)
            let randChar = allCharsArr[randIndex1][randIndex2]
            passwordString2 += randChar
        }
    }
    
    // Password to appear on their containers
    passBox1.textContent = passwordString1
    passBox2.textContent = passwordString2
}

function copyPassword(elementID) {
    let text = document.getElementById(elementID).textContent
    let statusMessage = document.getElementById("status-" + elementID)

    navigator.clipboard.writeText(text).then(() => {
        statusMessage.classList.add("visible")
        
        setTimeout(function() {
            statusMessage.classList.remove("visible")
        }, 2000)
    })
}

