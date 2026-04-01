function weather(date) {
    let d = new Date(date)
    let m = d.getMonth() + 1
    let day = d.getDate()

    if ((m == 12 && day >= 15) || m == 1 || m == 2 ||
        (m == 3 && day <= 25)) {
        return "The current weather season is Winter" }
    else if (m == 4 || m == 5) {
        return "The current weather season is Spring" }
    else if (m == 6 || m == 7 || m == 8 || 
        (m == 9 && day <= 15)) {
        return "The current weather season is Summer" }
    else if ((m == 9 && day >= 16) || m == 10 || m == 11) {
        return "The current weather season is Fall" }
    else {
        return "Please enter in this format mm/dd/yyyy" } }

function task1() {
    let inputDate = document.getElementById("date").value
    let result = weather(inputDate)

    document.getElementById("result").innerHTML = result }



function isPerfectSquare(arg) {
    let num = Number(arg)
    let root = Math.sqrt(num)

    if (Number.isInteger(root)) {
        return "Integer " + num + " is Perfect Square" }
    else {
        return "Integer " + num + " is NOT Perfect Square" } }

function task2() {
    let inputNum = document.getElementById("number").value
    let result = isPerfectSquare(inputNum)
    document.getElementById("result2").innerHTML = result }