enum RadioMessage {
    message1 = 49434,
    SOS = 12905
}
input.onButtonPressed(Button.A, function () {
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 133)
    maqueen.writeLED(maqueen.LED.LEDLeft, maqueen.LEDswitch.turnOn)
    maqueen.writeLED(maqueen.LED.LEDRight, maqueen.LEDswitch.turnOn)
})
input.onButtonPressed(Button.AB, function () {
    maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CCW, 99)
})
input.onButtonPressed(Button.B, function () {
    maqueen.motorStop(maqueen.Motors.All)
    maqueen.writeLED(maqueen.LED.LEDLeft, maqueen.LEDswitch.turnOff)
    maqueen.writeLED(maqueen.LED.LEDRight, maqueen.LEDswitch.turnOff)
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    if (sleep == 0) {
        music.play(music.stringPlayable("C D C D C - - - ", 600), music.PlaybackMode.InBackground)
        basic.showLeds(`
            . # . # .
            . # . # .
            . . . . .
            # . . . #
            . # # # .
            `)
    } else {
        music.play(music.stringPlayable("C D - - - - - - ", 600), music.PlaybackMode.InBackground)
        sleep = 0
        basic.showLeds(`
            . # . # .
            . # . # .
            . . . . .
            . # # # .
            . . . . .
            `)
        basic.pause(1000)
        music.play(music.stringPlayable("C D C D C D - - ", 600), music.PlaybackMode.InBackground)
        basic.showLeds(`
            . # . # .
            . # . # .
            . . . . .
            # . . . #
            . # # # .
            `)
    }
})
radio.onReceivedMessage(RadioMessage.SOS, function () {
    music.play(music.stringPlayable("C5 - C5 - C5 - C5 C5 ", 565), music.PlaybackMode.InBackground)
    basic.showLeds(`
        . # . # .
        . # . # .
        . . . . .
        . # # # .
        . . . . .
        `)
    basic.showString("I got an SOS signal!")
})
let sleep = 0
sleep = 1
basic.showLeds(`
    . . . . .
    # # . # #
    . . . . .
    . # # # .
    . . . . .
    `)
