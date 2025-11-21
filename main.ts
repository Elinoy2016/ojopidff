music.play(music.stringPlayable("B A G F E D - C ", 120), music.PlaybackMode.UntilDone)
basic.forever(function () {
    basic.showLeds(`
        . # # . .
        . # # . .
        . # # . .
        . # # . .
        . # # . .
        `)
})
