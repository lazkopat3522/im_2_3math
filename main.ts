let x = 0
let y = 0
radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
})
input.onButtonPressed(Button.A, function () {
    x = 5 * 6
    y = x - 10
    x = x + 6
    y = x / 5
    x = x / 6
    y = y * 8
    x = x ** 2
    y = y * 8
    radio.sendNumber(x)
})
