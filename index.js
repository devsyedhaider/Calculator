let display = document.querySelector(".display");
let btns = document.querySelectorAll(".btns button");

btns.forEach((btn) => {
  btn.addEventListener("click", function () {
    let value = btn.textContent;

    const allowed = "0123456789+-*/%.";

    if (allowed.includes(value)) {
      addNum(value);
    }
  });
});

function addNum(value) {
  if (display.value === "0") {
    display.value = value;
  } else {
    display.value += value;
  }

  display.scrollLeft = display.scrollWidth;
}

function Caluculate() {
  display.value = eval(display.value);
}

function ClearDisplay() {
  display.value = "0";
}

function removelast() {
  if (display.value.length <= 1) {
    display.value = "0";
  } else {
    display.value = display.value.slice(0, -1);
  }

  display.scrollLeft = display.scrollWidth;
}
