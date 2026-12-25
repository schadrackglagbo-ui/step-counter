let setps = 0
input.onGesture(Gesture.Shake, function () {
    setps += 1
    basic.showNumber(setps)
})
