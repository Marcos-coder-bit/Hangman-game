function saveRanking(score) {
    let ranking = JSON.parse(localStorage.getItem("ranking")) || [];
    ranking.push(score);
    ranking.sort((a, b) => b - a);
    localStorage.setItem("ranking", JSON.stringify(ranking));
}