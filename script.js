function calculateBmi() {
    let weight = document.getElementById('weight').value;
    let height = document.getElementById('height').value;

    // BMI formula (US units)
    let bmi = (weight / (height * height));

    document.getElementById('heading').innerHTML = 'Your BMI is:';
    document.getElementById('bmi-output').innerHTML = bmi.toFixed(2);

    if (bmi < 18.5) {
        document.getElementById('message').innerHTML = 'You are underweight';
    } 
    else if (bmi >= 18.5 && bmi <= 24.9) {
        document.getElementById('message').innerHTML = 'You are a healthy weight';
    } 
    else {
        document.getElementById('message').innerHTML = 'You are overweight';
    }
}

function reload() {
    window.location.reload();
}
