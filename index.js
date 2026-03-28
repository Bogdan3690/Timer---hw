// Створити таймер, який буде починати відлік з 30 секунд
//  та зменшувати час кожну мілісекунду. При досягненні 
// 10 секунд, таймер повинен відтворювати якусь анімацію,
//  а при досягненні 0 секунд — виконувати
//  певну дію, наприклад, робити кнопку почати знову активною.

let timeleft = 30
let animationStart = 10
let finishTime = 0

  const timerId = setInterval(() => {

    timeleft -= 0.01;

if (timeleft > 9.9999) {
    if (timeleft < animationStart) {
      iziToast.warning({
        title: '10 seconds left!',
        message: "Timer are almost done",
        color: "red",
        position: "bottomLeft",
      })
    }
}

     if (timeleft <= finishTime) {
      iziToast.success({
        title: "30 seconds are gone!",
        message: "Timer are done",
        color: "green",
        position: "topRight",
      });
      clearInterval(timerId);
    }

    console.log(timeleft);
  }, 10)

