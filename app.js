function calculateAge() {
  const dob = document.getElementById("dob").value;

  if (!dob) {
    document.getElementById("error").textContent = "Please select your date of birth!";
    return;
  }

  const birthDate = new Date(dob);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    days += 30;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("error").textContent = "";
  document.getElementById("years").textContent = years + " Years";
  document.getElementById("months").textContent = months;
  document.getElementById("days").textContent = days;

  document.getElementById("ageCard").style.display = "block";
}