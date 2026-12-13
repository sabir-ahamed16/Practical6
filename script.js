
async function loadRestaurants() {

    try {
        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to load restaurant data");
        }

        const restaurants = await response.json();

        const list = document.getElementById("restaurantList");

        list.innerHTML = "";

        restaurants.forEach(function(restaurant) {

            const div = document.createElement("div");

            div.className = "restaurant";

            div.innerHTML = `
                <h2>${restaurant.name}</h2>
                <p>Category: ${restaurant.category}</p>
                <p>Location: ${restaurant.location}</p>
            `;

            list.appendChild(div);

        });

    } catch (error) {

        document.getElementById("restaurantList").innerHTML =
            "<p>Error loading restaurant details!</p>";

        console.log(error);
    }
}
