const input = document.getElementById("input");
const ac = document.getElementById("ac");
const dot = document.getElementById("dot");
const digits = document.querySelectorAll(".digits");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const divide = document.getElementById("divide");
const multiply = document.getElementById("multiply");
const equal = document.getElementById("equal");
let count = 0;
let calculate = "";
let firstValue = 0;
let firstScreenValue = "";
let signs = [
  {
    name: plus,
    sign: "+",
  },
  {
    name: minus,
    sign: "-",
  },
  {
    name: divide,
    sign: "/",
  },
  {
    name: multiply,
    sign: "x",
  },
];
signs.forEach((item) => {
  item.name.addEventListener("click", () => {
    if (calculate == "") {
      firstValue = parseFloat(input.value);
      input.value += item.sign;
      firstScreenValue = input.value;
      calculate = item.sign;
      count = 0;
    }
    return;
  });
});
equal.addEventListener("click", () => {
  const secondValue = input.value.toString().split(calculate);
  let result;
  switch (calculate) {
    case "+":
      result = firstValue + parseFloat(secondValue[1]);
      break;
    case "-":
      result = Math.abs(firstValue - parseFloat(secondValue[1]));
    case "x":
      result = (firstValue * parseFloat(secondValue[1])).toFixed(count);
      break;
    case "/":
      result = (firstValue / parseFloat(secondValue[1])).toFixed(count)
      break;
    default:
      break;
  }

  input.value = result.toFixed(count);
  calculate = "";
  firstValue = 0;
  count = 0;
});
ac.addEventListener("click", () => {
  input.value = "0";
  count = 0;
  firstValue = 0;
  calculate = "";
});
digits.forEach((digit) => {
  digit.addEventListener("click", () => {
    let clickedDigit = digit.textContent;
    let previousValue = input.value;
    let updatedValue;
    if (calculate == "") {
      updatedValue = calculateDecimal(count, clickedDigit, previousValue);
    } else {
      let secondValue = previousValue.toString().split(calculate)[1];
      secondValue = !secondValue ? 0 : secondValue;
      updatedValue = calculateDecimal(count, clickedDigit, secondValue);
      updatedValue = firstScreenValue + updatedValue;
    }
    input.value = updatedValue;
  });
});
dot.addEventListener("click", () => {
  if (count > 0) {
    return;
  }
  const decimalValue = input.value + ".";
  input.value = decimalValue;
  count = 1;
});
const calculateDecimal = (decimalPoint, clickedDigit, previousValue) => {
  let updatedValue;
  if (decimalPoint > 0) {
    if (decimalPoint == 1) {
      clickedDigit = parseFloat("0." + clickedDigit).toFixed(decimalPoint);
      updatedValue = (
        parseInt(previousValue) + parseFloat(clickedDigit)
      ).toFixed(decimalPoint);
    } else {
      let multiply = 0.1;
      for (let i = 1; i < count; i++) {
        multiply *= 0.1;
      }
      clickedDigit =
        parseFloat(clickedDigit) * parseFloat(multiply.toFixed(count));
      updatedValue =
        parseFloat(previousValue) + parseFloat(clickedDigit.toFixed(count));
    }
    count += 1;
  } else {
    updatedValue = parseInt(previousValue) * 10 + parseInt(clickedDigit);
  }
  return updatedValue;
};
