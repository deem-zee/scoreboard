const scoreHome = document.querySelector("#score-home");
const scoreGuest = document.querySelector("#score-guest");
const score = {
	home: 0,
	guest: 0
}



function reset() {
	score.home = 0;
	score.guest = 0;
	render();
}

function add(points, side) {
	if(side === "home") {
		score.home += points
	} else {
		score.guest += points
	}
	render()
}

function render() {
	scoreHome.textContent = score.home;
	scoreGuest.textContent = score.guest;
}