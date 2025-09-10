var user = JSON.parse(localStorage.getItem("demo"));
document.getElementById("name").innerHTML = user.name;
function logout() {
	localStorage.removeItem("demo");
	window.location.href = "../index.html";
}