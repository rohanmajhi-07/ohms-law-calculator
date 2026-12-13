
function calculate() {

    let voltage = document.getElementById("voltage").value;
    let current = document.getElementById("current").value;
    let resistance = document.getElementById("resistance").value;

    let result = document.getElementById("result");

    let v = voltage === "" ? null : Number(voltage);
    let i = current === "" ? null : Number(current);
    let r = resistance === "" ? null : Number(resistance);

    if ([v, i, r].filter(x => x !== null).length !== 2) {
        result.innerText = "Enter exactly two values!";
        return;
    }

    if ([v, i, r].some(x => x !== null && !Number.isFinite(x))) {
        result.innerText = "Please enter valid numbers!";
        return;
    }

    if (v !== null && i !== null) {

        if (i === 0) {
            result.innerText = "Current cannot be zero to calculate resistance.";
        } else {
            result.innerText = "Resistance = " + (v / i).toFixed(2) + " Ω";
        }

    } else if (v !== null && r !== null) {

        if (r === 0) {
            result.innerText = "Resistance cannot be zero.";
        } else {
            result.innerText = "Current = " + (v / r).toFixed(2) + " A";
        }

    } else if (i !== null && r !== null) {

        result.innerText = "Voltage = " + (i * r).toFixed(2) + " V";

    }
}
