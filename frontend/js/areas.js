async function showAreas() {
  showCards("areas", await getAreas(), areaCard);
}

showAreas();
