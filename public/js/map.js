
console.log("Map JS loaded");

if (listingCoordinates && listingCoordinates.length === 2) {

    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/streets-v12",
        center: listingCoordinates,
        zoom: 10
    });

    new mapboxgl.Marker()
        .setLngLat(listingCoordinates)
        .addTo(map);

} else {
    console.log("Listing coordinates are not available.");
}
