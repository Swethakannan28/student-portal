const claculatebtn = document.getElementById("calculateBtn");
const backBtn = document.getElementById("backBtn");

claculatebtn.addEventListener("click", function(){
    const sem1 = parseFloat(document.getElementById("sem1").value) || 0;
    const sem2 = parseFloat(document.getElementById("sem2").value) || 0;
    const sem3 = parseFloat(document.getElementById("sem3").value) || 0;
    const sem4 = parseFloat(document.getElementById("sem4").value) || 0;
    const sem5 = parseFloat(document.getElementById("sem5").value) || 0;
    const sem6 = parseFloat(document.getElementById("sem6").value) || 0;
    const sem7 = parseFloat(document.getElementById("sem7").value) || 0;
    const sem8 = parseFloat(document.getElementById("sem8").value) || 0;

    const cgpa = (sem1 + sem2 + sem3 + sem4) / 8;

    document.getElementById("cgpaResult").textContent = cgpa.toFixed(2);

})

backBtn.addEventListener("click", function () {
    window.location.href = "dashboard.html";
});