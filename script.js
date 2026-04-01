function weather(date) {
    let d = new Date(date)
    let m = d.getMonth() + 1
    let day = d.getDate()

    if ((m === 12 && day >= 15) || m === 1 || m === 2 ||
        (m === 3 && day <= 25)) {
        return "The current weather season is Winter" }
    else if (m === 4 || m === 5) {
        return "The current weather season is Spring" }
    else if (m === 6 || m === 7 || m === 8 || 
        (m === 9 && day <= 15)) {
        return "The current weather season is Summer" }
    else if ((m === 9 && day >= 16) || m === 10 || m === 11) {
        return "The current weather season is Fall" }
    else { return "Unknown" } }

function task1() {
    let inputDate = document.getElementById("date").value
    let result = weather(inputDate)

    document.getElementById("result").innerHTML = result }



function isPerfectSquare(arg) {
    let num = Number(arg)
    let root = Math.sqrt(num)

    if (root === Math.floor(root)) {
        return "Integer " + num + " is Perfect Square" }
    else {
        return "Integer " + num + " is NOT Perfect Square" } }

function task2() {
    let inputNum = document.getElementById("number").value
    let result = isPerfectSquare(inputNum)

    document.getElementById("result2").innerHTML = result }



function shiftCipher(message, key) {
    let result = ""
    let shift = Number(key)

    for (let i = 0; i < message.length; i++) {
        let char = message[i]
        if (char >= 'a' && char <= 'z') {
            let code = char.charCodeAt(0) - 97
            code = (code + shift + 26) % 26
            result += String.fromCharCode(code + 97) }
        else { result += char } }
    return result }

function task3() {
    let msg = document.getElementById("message").value
    let key = document.getElementById("key").value
    let result = shiftCipher(msg, key)

    document.getElementById("result3").innerHTML = result }