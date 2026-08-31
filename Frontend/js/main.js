/* =========================================================
   INCREDIBLE INDIA
   ========================================================= */

/* =========================================================
   GLOBAL STATE
   ========================================================= */

let currentPage = "home";
let currentHeroSlide = 0;
let heroSearchType = "destinations";
let currentBookingType = "flights";
let currentBookingSearch = {};
let currentPlannerStep = 1;
let travellerCount = 2;
let currentDestination = null;
let currentTripDraft = null;

let eventRegistrations = JSON.parse(
    localStorage.getItem("tourismEventRegistrations") || "[]"
);

let savedDestinations = JSON.parse(
    localStorage.getItem("savedDestinations") || "[]"
);

let bookings = JSON.parse(
    localStorage.getItem("tourismBookings") || "[]"
);

let savedTrips = JSON.parse(
    localStorage.getItem("tourismTrips") || "[]"
);

let currentUser = JSON.parse(
    localStorage.getItem("tourismUser") || "null"
);


/* =========================================================
   DESTINATION DATA
   ========================================================= */

const destinations = [

    {
        id: 1,
        name: "Taj Mahal",
        state: "Uttar Pradesh",
        category: "Heritage",
        location: "Agra",
        description:
            "A timeless symbol of love and one of India's most iconic heritage monuments.",
        image:
            "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg",
        rating: "4.9",
        bestTime: "October – March",
        duration: "2–3 Days",
        type: "Monument",
        attractions: [
            "Taj Mahal",
            "Agra Fort",
            "Mehtab Bagh"
        ]
    },

    {
        id: 2,
        name: "Jaipur",
        state: "Rajasthan",
        category: "Heritage",
        location: "Rajasthan",
        description:
            "The Pink City is famous for royal palaces, forts, colourful bazaars and rich traditions.",
        image:
            "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=85",
        rating: "4.8",
        bestTime: "October – March",
        duration: "3–4 Days",
        type: "Royal Heritage",
        attractions: [
            "Amber Fort",
            "Hawa Mahal",
            "City Palace"
        ]
    },

    {
        id: 3,
        name: "Kerala",
        state: "Kerala",
        category: "Nature",
        location: "Kerala",
        description:
            "Experience serene backwaters, lush landscapes, beaches and the unique culture of God's Own Country.",
        image:
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85",
        rating: "4.9",
        bestTime: "September – March",
        duration: "5–7 Days",
        type: "Nature & Backwaters",
        attractions: [
            "Alleppey Backwaters",
            "Munnar",
            "Kovalam"
        ]
    },

    {
        id: 4,
        name: "Goa",
        state: "Goa",
        category: "Beach",
        location: "Goa",
        description:
            "Relax on beautiful beaches, explore Portuguese heritage and experience vibrant coastal culture.",
        image:
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
        rating: "4.7",
        bestTime: "November – February",
        duration: "3–5 Days",
        type: "Beach & Culture",
        attractions: [
            "Baga Beach",
            "Old Goa",
            "Dudhsagar Falls"
        ]
    },

    {
        id: 5,
        name: "Varanasi",
        state: "Uttar Pradesh",
        category: "Spiritual",
        location: "Uttar Pradesh",
        description:
            "One of India's oldest living cities, known for sacred ghats, temples and spiritual traditions.",
        image:
            "https://images.unsplash.com/photo-1561361058-c24cecae35ca?auto=format&fit=crop&w=1000&q=85",
        rating: "4.8",
        bestTime: "October – March",
        duration: "2–3 Days",
        type: "Spiritual",
        attractions: [
            "Dashashwamedh Ghat",
            "Kashi Vishwanath",
            "Sarnath"
        ]
    },

    {
        id: 6,
        name: "Manali",
        state: "Himachal Pradesh",
        category: "Adventure",
        location: "Himachal Pradesh",
        description:
            "A mountain destination offering scenic valleys, adventure sports and Himalayan experiences.",
        image:
            "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85",
        rating: "4.7",
        bestTime: "March – June",
        duration: "4–5 Days",
        type: "Mountain Adventure",
        attractions: [
            "Solang Valley",
            "Rohtang Pass",
            "Old Manali"
        ]
    },

    {
        id: 7,
        name: "Mumbai",
        state: "Maharashtra",
        category: "Food",
        location: "Maharashtra",
        description:
            "India's vibrant financial capital blends colonial heritage, modern culture, food and entertainment.",
        image:
            "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1000&q=85",
        rating: "4.6",
        bestTime: "October – February",
        duration: "2–4 Days",
        type: "City & Culture",
        attractions: [
            "Gateway of India",
            "Marine Drive",
            "Elephanta Caves"
        ]
    },

    {
        id: 8,
        name: "Kaziranga",
        state: "Assam",
        category: "Nature",
        location: "Assam",
        description:
            "A remarkable wildlife destination known for the greater one-horned rhinoceros and rich biodiversity.",
        image:
            "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=85",
        rating: "4.8",
        bestTime: "November – April",
        duration: "2–3 Days",
        type: "Wildlife",
        attractions: [
            "Jeep Safari",
            "Rhino Safari",
            "Bird Watching"
        ]
    },

    {
        id: 9,
        name: "Hampi",
        state: "Karnataka",
        category: "Heritage",
        location: "Karnataka",
        description:
            "Explore the spectacular ruins and monuments of the Vijayanagara Empire.",
        image:
            "https://images.unsplash.com/photo-1600100397608-f0109f4e2d0c?auto=format&fit=crop&w=1000&q=85",
        rating: "4.8",
        bestTime: "October – February",
        duration: "2–3 Days",
        type: "UNESCO Heritage",
        attractions: [
            "Virupaksha Temple",
            "Vittala Temple",
            "Hampi Bazaar"
        ]
    },

    {
        id: 10,
        name: "Rishikesh",
        state: "Uttarakhand",
        category: "Adventure",
        location: "Uttarakhand",
        description:
            "A riverside destination famous for yoga, spirituality, rafting and Himalayan adventures.",
        image:
            "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1000&q=85",
        rating: "4.7",
        bestTime: "February – May",
        duration: "2–4 Days",
        type: "Adventure & Yoga",
        attractions: [
            "River Rafting",
            "Laxman Jhula",
            "Ganga Aarti"
        ]
    },

    {
        id: 11,
        name: "Udaipur",
        state: "Rajasthan",
        category: "Heritage",
        location: "Rajasthan",
        description:
            "The City of Lakes combines royal architecture, lakeside views and traditional Rajasthani culture.",
        image:
            "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=85",
        rating: "4.9",
        bestTime: "October – March",
        duration: "3–4 Days",
        type: "Royal City",
        attractions: [
            "City Palace",
            "Lake Pichola",
            "Sajjangarh"
        ]
    },

    {
        id: 12,
        name: "Ooty",
        state: "Tamil Nadu",
        category: "Nature",
        location: "Tamil Nadu",
        description:
            "A scenic hill station surrounded by tea plantations, forests and rolling Nilgiri hills.",
        image:
            "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1000&q=85",
        rating: "4.6",
        bestTime: "October – June",
        duration: "2–3 Days",
        type: "Hill Station",
        attractions: [
            "Ooty Lake",
            "Nilgiri Railway",
            "Botanical Gardens"
        ]
    }

];


/* =========================================================
   EVENTS DATA
   ========================================================= */

const events = [

    {
        id: 1,
        name: "Surajkund International Crafts Mela",
        location: "Delhi",
        date: "2026-10-15",
        month: "OCT",
        day: "15",
        category: "Culture",
        image:
            "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85",
        description:
            "A celebration of Indian handicrafts, traditions, food and performing arts."
    },

    {
        id: 2,
        name: "Pushkar Cultural Festival",
        location: "Rajasthan",
        date: "2026-11-08",
        month: "NOV",
        day: "08",
        category: "Culture",
        image:
            "https://images.unsplash.com/photo-1532664189809-02133fee698d?auto=format&fit=crop&w=1000&q=85",
        description:
            "Experience the vibrant culture, traditions and heritage of Rajasthan."
    },

    {
        id: 3,
        name: "Kerala Tourism Festival",
        location: "Kerala",
        date: "2026-12-05",
        month: "DEC",
        day: "05",
        category: "Tourism",
        image:
            "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85",
        description:
            "Celebrate Kerala's unique food, art, culture and tourism experiences."
    },

    {
        id: 4,
        name: "Goa Heritage Week",
        location: "Goa",
        date: "2027-01-12",
        month: "JAN",
        day: "12",
        category: "Heritage",
        image:
            "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
        description:
            "Explore Goa's architectural, culinary and cultural heritage."
    },

    {
        id: 5,
        name: "Taj Mahotsav",
        location: "Uttar Pradesh",
        date: "2027-02-18",
        month: "FEB",
        day: "18",
        category: "Festival",
        image:
            "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg",
        description:
            "A colourful celebration of Indian art, crafts, culture and cuisine."
    },

    {
        id: 6,
        name: "National Tourism Day Programme",
        location: "Delhi",
        date: "2027-01-25",
        month: "JAN",
        day: "25",
        category: "Government",
        image:
            "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=85",
        description:
            "A national tourism programme highlighting India's diverse travel experiences."
    }

];


/* =========================================================
   BOOKING OPTIONS
   ========================================================= */

const bookingData = {

    flights: [
        {
            company: "Air India",
            code: "AI 101",
            from: "DEL",
            to: "BOM",
            time: "08:10 – 10:25",
            duration: "2h 15m",
            price: 5499
        },
        {
            company: "IndiGo",
            code: "6E 204",
            from: "DEL",
            to: "BOM",
            time: "11:20 – 13:30",
            duration: "2h 10m",
            price: 4999
        },
        {
            company: "Vistara",
            code: "UK 955",
            from: "DEL",
            to: "BOM",
            time: "18:15 – 20:25",
            duration: "2h 10m",
            price: 6299
        }
    ],

    trains: [
        {
            company: "Rajdhani Express",
            code: "12952",
            from: "New Delhi",
            to: "Mumbai Central",
            time: "16:55 – 08:35",
            duration: "15h 40m",
            price: 2450
        },
        {
            company: "August Kranti Rajdhani",
            code: "12954",
            from: "New Delhi",
            to: "Mumbai Central",
            time: "17:15 – 09:45",
            duration: "16h 30m",
            price: 2290
        },
        {
            company: "Duronto Express",
            code: "12268",
            from: "New Delhi",
            to: "Mumbai",
            time: "15:55 – 11:30",
            duration: "19h 35m",
            price: 1980
        }
    ],

    buses: [
        {
            company: "IntrCity SmartBus",
            code: "ISB 210",
            from: "Delhi",
            to: "Jaipur",
            time: "22:00 – 03:30",
            duration: "5h 30m",
            price: 799
        },
        {
            company: "RSRTC Volvo",
            code: "RJ 45",
            from: "Delhi",
            to: "Jaipur",
            time: "21:30 – 03:00",
            duration: "5h 30m",
            price: 699
        },
        {
            company: "ZingBus",
            code: "ZB 81",
            from: "Delhi",
            to: "Jaipur",
            time: "23:15 – 04:30",
            duration: "5h 15m",
            price: 749
        }
    ],

    hotels: [
        {
            company: "Taj Palace",
            code: "Premium Hotel",
            from: "New Delhi",
            to: "",
            time: "Check-in 14:00",
            duration: "1 Night",
            price: 8999
        },
        {
            company: "ITC Grand",
            code: "Luxury Hotel",
            from: "New Delhi",
            to: "",
            time: "Check-in 14:00",
            duration: "1 Night",
            price: 7499
        },
        {
            company: "The Fern",
            code: "Business Hotel",
            from: "New Delhi",
            to: "",
            time: "Check-in 14:00",
            duration: "1 Night",
            price: 4299
        }
    ],

    activities: [
        {
            company: "Agra Heritage Walk",
            code: "Cultural Experience",
            from: "Agra",
            to: "",
            time: "09:00 – 12:00",
            duration: "3 Hours",
            price: 999
        },
        {
            company: "Kerala Backwater Cruise",
            code: "Nature Experience",
            from: "Alleppey",
            to: "",
            time: "10:00 – 14:00",
            duration: "4 Hours",
            price: 1799
        },
        {
            company: "Rishikesh River Rafting",
            code: "Adventure",
            from: "Rishikesh",
            to: "",
            time: "08:00 – 12:00",
            duration: "4 Hours",
            price: 1299
        }
    ]

};


/* =========================================================
   INITIALIZATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    if (!history.state?.page) {
        history.replaceState({ page: "home" }, "", "#home");
    }

    const initialPage = location.hash.replace("#", "");
    if (document.getElementById((initialPage || "home") + "Page")) {
        navigate(initialPage || "home", { fromHistory: true });
    }

    setTimeout(() => {

        const loader =
            document.getElementById("appLoader");

        if (loader) {
            loader.style.display = "none";
        }

    }, 650);

    renderHomeDestinations();
    renderHomeEvents();
    initializeBooking("flights");
    updateUserInterface();
    initializeHeroSlider();

    setDefaultPlannerDates();

});


/* =========================================================
   NAVIGATION
   ========================================================= */

function navigate(page, options = {}) {

    const pages = document.querySelectorAll(".page");
    const pageElement = document.getElementById(page + "Page");

    if (!pageElement) {
        console.error("Page element not found:", page + "Page");
        return;
    }

    pages.forEach(section => section.classList.remove("active-page"));
    pageElement.classList.add("active-page");
    currentPage = page;

    const backButton = document.querySelector(".page-back-btn");
    if (backButton) backButton.hidden = page === "home";

    if (!options.fromHistory) {
        const current = history.state?.page;
        if (current !== page) {
            history.pushState({ page }, "", "#" + page);
        }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (page === "explore") renderDestinations();
    if (page === "events") renderEventsPage();
    if (page === "bookings") initializeBooking(currentBookingType);
    if (page === "dashboard") updateDashboard();

    // When a destination is supplied, open the planner with it already selected.
    if (page === "planner" && options.destination) {
        setTimeout(() => {
            const plannerDestination = document.getElementById("plannerDestination");
            if (plannerDestination) {
                const value = options.destination;
                const matchingOption = Array.from(plannerDestination.options).find(
                    option => option.value.toLowerCase() === value.toLowerCase()
                );

                if (!matchingOption) {
                    const option = document.createElement("option");
                    option.value = value;
                    option.textContent = value;
                    plannerDestination.appendChild(option);
                }

                plannerDestination.value = value;
            }

            currentPlannerStep = 1;
            updatePlannerStep();
        }, 0);
    }
}

function goBack() {
    if (currentPage === "home") return;
    if (history.state?.page) {
        history.back();
    } else {
        navigate("home");
    }
}


window.addEventListener("popstate", event => {
    const page = event.state?.page || location.hash.replace("#", "") || "home";
    if (document.getElementById(page + "Page")) {
        navigate(page, { fromHistory: true });
    }
});

/* =========================================================
   HOME DESTINATIONS
   ========================================================= */

function renderHomeDestinations() {

    const container =
        document.getElementById("homeDestinationGrid");

    if (!container) {
        return;
    }

    const featured =
        destinations.slice(0, 8);

    container.innerHTML =
        featured
            .map(destination =>
                createDestinationCard(destination)
            )
            .join("");
}


/* =========================================================
   DESTINATION CARD
   ========================================================= */

function createDestinationCard(destination) {

    const isSaved =
        savedDestinations.includes(destination.id);

    return `
        <article
            class="destination-card"
            onclick="openDestination(${destination.id})"
        >

            <div class="destination-card-image">

                <img
                    src="${destination.image}"
                    alt="${destination.name}"
                    loading="lazy"
                >

                <div class="destination-card-overlay"></div>

                <div class="destination-card-info">

                    <h3>${destination.name}</h3>

                    <span>
                        ${destination.location},
                        ${destination.state}
                    </span>

                </div>

            </div>

            <div class="destination-card-bottom">

                <span>
                    <i
                        class="fa-solid fa-star"
                        style="color:#f4a623"
                    ></i>

                    ${destination.rating}
                    ·
                    ${destination.category}
                </span>

                <button
                    type="button"
                    class="save-btn ${isSaved ? "saved" : ""}"
                    onclick="
                        event.stopPropagation();
                        toggleSave(${destination.id});
                    "
                    title="Save destination"
                >

                    <i class="${
                        isSaved
                            ? "fa-solid"
                            : "fa-regular"
                    } fa-heart"></i>

                </button>

            </div>

        </article>
    `;
}


/* =========================================================
   EXPLORE DESTINATIONS
   ========================================================= */

function renderDestinations() {

    const container =
        document.getElementById("destinationGrid");

    if (!container) {
        return;
    }

    const search =
        (
            document.getElementById(
                "destinationSearch"
            )?.value || ""
        )
        .toLowerCase()
        .trim();

    const state =
        document.getElementById(
            "stateFilter"
        )?.value || "all";

    const category =
        document.getElementById(
            "categoryFilter"
        )?.value || "all";

    const filtered =
        destinations.filter(destination => {

            const matchesSearch =
                !search ||
                destination.name
                    .toLowerCase()
                    .includes(search) ||
                destination.state
                    .toLowerCase()
                    .includes(search) ||
                destination.location
                    .toLowerCase()
                    .includes(search);

            const matchesState =
                state === "all" ||
                destination.state === state;

            const matchesCategory =
                category === "all" ||
                destination.category === category;

            return (
                matchesSearch &&
                matchesState &&
                matchesCategory
            );
        });

    if (!filtered.length) {

        container.innerHTML = `
            <div
                class="empty-state"
                style="grid-column:1/-1"
            >

                <i class="fa-solid fa-location-dot"></i>

                <h2>No destinations found</h2>

                <p>
                    Try changing your search or filters.
                </p>

            </div>
        `;

        return;
    }

    container.innerHTML =
        filtered
            .map(destination =>
                createDestinationCard(destination)
            )
            .join("");
}


/* =========================================================
   FILTER FROM CATEGORY
   ========================================================= */

function filterDestinations(category) {

    navigate("explore");

    setTimeout(() => {

        const categoryFilter =
            document.getElementById(
                "categoryFilter"
            );

        if (categoryFilter) {
            categoryFilter.value = category;
        }

        renderDestinations();

    }, 100);
}


/* =========================================================
   OPEN DESTINATION
   ========================================================= */

function openDestination(id) {

    const destination =
        destinations.find(
            item => item.id === id
        );

    if (!destination) {
        console.error(
            "Destination not found:",
            id
        );
        return;
    }

    currentDestination =
        destination;

    const page =
        document.getElementById(
            "destinationDetailsPage"
        );

    if (!page) {
        console.error(
            "Element #destinationDetailsPage not found."
        );
        return;
    }

    const isSaved =
        savedDestinations.includes(
            destination.id
        );

    page.innerHTML = `

        <div
            class="destination-details-hero"
            style="
                background-image:url('${destination.image}')
            "
        >

            <div class="destination-details-overlay"></div>

            <div
                class="container destination-details-content"
            >

                <div>

                    <span
                        class="eyebrow light-eyebrow"
                    >
                        ${destination.category.toUpperCase()}
                    </span>

                    <h1>
                        ${destination.name}
                    </h1>

                    <p>
                        <i
                            class="fa-solid fa-location-dot"
                        ></i>

                        ${destination.location},
                        ${destination.state}
                    </p>

                </div>

            </div>

        </div>


        <div class="destination-detail-body">

            <div class="container">

                <div class="detail-layout">

                    <div class="detail-main">

                        <span class="eyebrow">
                            ABOUT THE DESTINATION
                        </span>

                        <h2>
                            Discover ${destination.name}
                        </h2>

                        <p>
                            ${destination.description}
                        </p>


                        <div class="detail-feature-grid">

                            <div class="detail-feature">

                                <i class="fa-solid fa-star"></i>

                                <strong>
                                    ${destination.rating}/5
                                </strong>

                                <span>
                                    Traveller rating
                                </span>

                            </div>


                            <div class="detail-feature">

                                <i class="fa-regular fa-calendar"></i>

                                <strong>
                                    ${destination.bestTime}
                                </strong>

                                <span>
                                    Best time to visit
                                </span>

                            </div>


                            <div class="detail-feature">

                                <i class="fa-solid fa-clock"></i>

                                <strong>
                                    ${destination.duration}
                                </strong>

                                <span>
                                    Suggested stay
                                </span>

                            </div>

                        </div>


                        <span class="eyebrow">
                            TOP EXPERIENCES
                        </span>

                        <h2>
                            Places to Explore
                        </h2>


                        <div class="attraction-mini-grid">

                            ${destination.attractions
                                .map(
                                    attraction => `
                                        <div class="mini-attraction">

                                            <img
                                                src="${destination.image}"
                                                alt="${attraction}"
                                                loading="lazy"
                                            >

                                            <div>

                                                <strong>
                                                    ${attraction}
                                                </strong>

                                                <p class="muted">
                                                    Explore this popular attraction.
                                                </p>

                                            </div>

                                        </div>
                                    `
                                )
                                .join("")}

                        </div>

                    </div>


                    <aside class="detail-side-card">

                        <h3>
                            Start Your Journey
                        </h3>

                        <p class="muted">
                            Add this destination to your plans
                            or start booking your trip.
                        </p>


                        <button
                            type="button"
                            class="primary-btn"
                            onclick="navigate('planner', { destination: currentDestination?.name || '' })"
                        >

                            <i class="fa-solid fa-route"></i>

                            Plan Trip Here

                        </button>


                        <button
                            type="button"
                            class="secondary-btn"
                            onclick="toggleSave(${destination.id})"
                        >

                            <i class="${
                                isSaved
                                    ? "fa-solid"
                                    : "fa-regular"
                            } fa-heart"></i>

                            ${
                                isSaved
                                    ? "Saved"
                                    : "Save Destination"
                            }

                        </button>


                        <button
                            type="button"
                            class="secondary-btn"
                            onclick="openBookingType('hotels')"
                        >

                            <i class="fa-solid fa-hotel"></i>

                            Find Hotels

                        </button>


                        <button
                            type="button"
                            class="secondary-btn"
                            onclick="openBookingType('activities')"
                        >

                            <i class="fa-solid fa-person-hiking"></i>

                            Explore Activities

                        </button>


                        <button
                            type="button"
                            class="secondary-btn"
                            onclick="navigate('assistance')"
                        >

                            <i class="fa-solid fa-headset"></i>

                            Tourist Assistance

                        </button>

                    </aside>

                </div>

            </div>

        </div>

    `;

    navigate("destinationDetails");
}


/* =========================================================
   SAVE DESTINATION
   ========================================================= */

function toggleSave(id) {

    const index =
        savedDestinations.indexOf(id);

    if (index >= 0) {

        savedDestinations.splice(
            index,
            1
        );

        showToast(
            "Destination removed from saved places"
        );

    } else {

        savedDestinations.push(id);

        showToast(
            "Destination saved successfully",
            "success"
        );
    }

    localStorage.setItem(
        "savedDestinations",
        JSON.stringify(savedDestinations)
    );

    renderHomeDestinations();
    renderDestinations();
    updateDashboardStats();

    if (
        currentDestination &&
        currentDestination.id === id
    ) {
        openDestination(id);
    }
}


/* =========================================================
   HOME EVENTS
   ========================================================= */

function renderHomeEvents() {

    const container =
        document.getElementById(
            "homeEventsGrid"
        );

    if (!container) {
        return;
    }

    container.innerHTML =
        events
            .slice(0, 3)
            .map(event =>
                createEventCard(event)
            )
            .join("");
}


/* =========================================================
   EVENT CARD
   ========================================================= */

function createEventCard(event) {

    return `
        <article class="event-card">

            <div class="event-image">

                <img
                    src="${event.image}"
                    alt="${event.name}"
                    loading="lazy"
                >

                <div class="event-date">

                    <strong>
                        ${event.day}
                    </strong>

                    <span>
                        ${event.month}
                    </span>

                </div>

            </div>


            <div class="event-content">

                <span class="eyebrow">
                    ${event.category}
                </span>

                <h3>
                    ${event.name}
                </h3>

                <p>
                    ${event.description}
                </p>


                <div class="event-meta">

                    <span>
                        <i
                            class="fa-solid fa-location-dot"
                        ></i>

                        ${event.location}
                    </span>

                    <span>
                        <i
                            class="fa-regular fa-calendar"
                        ></i>

                        ${formatDate(event.date)}
                    </span>

                </div>


                <button
                    type="button"
                    class="text-btn"
                    style="
                        padding-left:0;
                        margin-top:12px
                    "
                    onclick="openEvent(${event.id})"
                >

                    View Event

                    <i class="fa-solid fa-arrow-right"></i>

                </button>

            </div>

        </article>
    `;
}


/* =========================================================
   EVENTS PAGE
   ========================================================= */

function renderEventsPage() {

    const container =
        document.getElementById(
            "eventsPageGrid"
        );

    if (!container) {
        return;
    }

    const search =
        (
            document.getElementById(
                "eventSearch"
            )?.value || ""
        )
        .toLowerCase()
        .trim();

    const state =
        document.getElementById(
            "eventStateFilter"
        )?.value || "all";

    const filtered =
        events.filter(event => {

            const matchesSearch =
                !search ||
                event.name
                    .toLowerCase()
                    .includes(search) ||
                event.category
                    .toLowerCase()
                    .includes(search);

            const matchesState =
                state === "all" ||
                event.location === state;

            return (
                matchesSearch &&
                matchesState
            );
        });

    if (!filtered.length) {

        container.innerHTML = `
            <div
                class="empty-state"
                style="grid-column:1/-1"
            >

                <i class="fa-solid fa-calendar-xmark"></i>

                <h2>No events found</h2>

                <p>
                    Try another search or location.
                </p>

            </div>
        `;

        return;
    }

    container.innerHTML =
        filtered
            .map(event =>
                createEventCard(event)
            )
            .join("");
}


/* =========================================================
   EVENT DETAILS
   ========================================================= */

function openEvent(id) {

    const event =
        events.find(
            item => item.id === id
        );

    if (!event) {
        return;
    }

    const modalContent =
        document.getElementById(
            "infoModalContent"
        );

    if (!modalContent) {
        console.error(
            "Element #infoModalContent not found."
        );
        return;
    }

    modalContent.innerHTML = `

        <span class="eyebrow">
            ${event.category}
        </span>

        <h2>
            ${event.name}
        </h2>

        <div
            class="booking-detail-box"
            style="margin-top:18px"
        >

            <h3>
                <i class="fa-solid fa-calendar"></i>

                ${formatDate(event.date)}
            </h3>

            <p>
                <i class="fa-solid fa-location-dot"></i>

                ${event.location}
            </p>

        </div>

        <p class="muted">
            ${event.description}
        </p>

        <button
            type="button"
            class="primary-btn full-btn"
            onclick="registerEvent(${event.id})"
        >

            Register for Event

            <i class="fa-solid fa-arrow-right"></i>

        </button>

    `;

    openModal("infoModal");
}


/* =========================================================
   EVENT REGISTRATION
   ========================================================= */

function registerEvent(id) {

    const event = events.find(item => item.id === id);

    if (!event) {
        return;
    }

    const existing = eventRegistrations.find(item => item.eventId === event.id);
    if (existing) {
        showToast("You are already registered for this event", "error");
        return;
    }

    const defaultName = currentUser?.name || "";
    const defaultEmail = currentUser?.email || "";

    const modalContent = document.getElementById("infoModalContent");
    if (!modalContent) return;

    modalContent.innerHTML = `
        <span class="eyebrow">EVENT REGISTRATION</span>
        <h2>Register for ${event.name}</h2>
        <div class="booking-detail-box" style="margin-top:18px">
            <p><i class="fa-solid fa-calendar"></i> ${formatDate(event.date)}</p>
            <p><i class="fa-solid fa-location-dot"></i> ${event.location}</p>
        </div>

        <form id="eventRegistrationForm" onsubmit="submitEventRegistration(event, ${event.id})" style="margin-top:20px">
            <div class="form-grid">
                <div class="form-group">
                    <label for="eventRegName">Full Name</label>
                    <input id="eventRegName" name="name" type="text" value="${defaultName}" placeholder="Enter your full name" required>
                </div>
                <div class="form-group">
                    <label for="eventRegEmail">Email</label>
                    <input id="eventRegEmail" name="email" type="email" value="${defaultEmail}" placeholder="Enter your email" required>
                </div>
                <div class="form-group">
                    <label for="eventRegPhone">Phone Number</label>
                    <input id="eventRegPhone" name="phone" type="tel" placeholder="Enter your phone number" required>
                </div>
                <div class="form-group">
                    <label for="eventRegAttendees">Number of Attendees</label>
                    <input id="eventRegAttendees" name="attendees" type="number" min="1" max="20" value="1" required>
                </div>
            </div>

            <div class="form-group" style="margin-top:16px">
                <label for="eventRegNotes">Additional Information</label>
                <textarea id="eventRegNotes" name="notes" rows="3" placeholder="Any accessibility needs or additional information"></textarea>
            </div>

            <button type="submit" class="primary-btn full-btn" style="margin-top:18px">
                Complete Registration <i class="fa-solid fa-check"></i>
            </button>
        </form>
    `;

    openModal("infoModal");
}

function submitEventRegistration(formEvent, eventId) {

    formEvent.preventDefault();

    const event = events.find(item => item.id === eventId);
    if (!event) return;

    const form = formEvent.target;
    const data = new FormData(form);

    const registration = {
        id: `event-${Date.now()}`,
        eventId: event.id,
        eventName: event.name,
        eventDate: event.date,
        location: event.location,
        name: String(data.get("name") || "").trim(),
        email: String(data.get("email") || "").trim(),
        phone: String(data.get("phone") || "").trim(),
        attendees: Number(data.get("attendees") || 1),
        notes: String(data.get("notes") || "").trim(),
        registeredAt: new Date().toISOString()
    };

    if (!registration.name || !registration.email || !registration.phone) {
        showToast("Please complete all required fields", "error");
        return;
    }

    eventRegistrations.push(registration);
    localStorage.setItem(
        "tourismEventRegistrations",
        JSON.stringify(eventRegistrations)
    );

    closeModal("infoModal");
    renderDashboardEvents();
    showToast("Event registration completed", "success");
}

function renderDashboardEvents() {

    const container = document.getElementById("dashboardEvents");
    if (!container) return;

    if (!eventRegistrations.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-calendar-check"></i>
                <h2>Event Registrations</h2>
                <p>Your registered government and cultural events will appear here.</p>
                <button type="button" class="primary-btn" onclick="navigate('events')">Browse Events</button>
            </div>`;
        return;
    }

    container.innerHTML = `
        <div class="dashboard-section-card">
            <div class="card-section-header">
                <div><span class="eyebrow">EVENT REGISTRATIONS</span><h2>My Event Registrations</h2></div>
                <button class="text-btn" onclick="navigate('events')">Browse events</button>
            </div>
            <div class="dashboard-list">
                ${eventRegistrations.map(registration => `
                    <div class="dashboard-booking">
                        <div>
                            <h3>${registration.eventName}</h3>
                            <p>${formatDate(registration.eventDate)} · ${registration.location}</p>
                            <p class="muted">${registration.name} · ${registration.attendees} attendee${registration.attendees === 1 ? "" : "s"} · ${registration.email}</p>
                            <p class="muted">Phone: ${registration.phone}</p>
                        </div>
                        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:flex-end">
                            <span class="eyebrow">REGISTERED</span>
                            <button type="button" class="secondary-btn" onclick="deleteEventRegistration('${registration.id}')">Delete</button>
                        </div>
                    </div>`).join("")}
            </div>
        </div>`;
}

function deleteEventRegistration(id) {

    const registration = eventRegistrations.find(item => item.id === id);
    if (!registration) return;

    eventRegistrations = eventRegistrations.filter(item => item.id !== id);
    localStorage.setItem(
        "tourismEventRegistrations",
        JSON.stringify(eventRegistrations)
    );

    renderDashboardEvents();
    showToast("Event registration deleted", "success");
}


/* =========================================================
   HERO SLIDER
   ========================================================= */

function initializeHeroSlider() {

    setInterval(() => {

        const slides =
            document.querySelectorAll(
                ".hero-slide"
            );

        if (!slides.length) {
            return;
        }

        currentHeroSlide =
            (currentHeroSlide + 1) %
            slides.length;

        setHeroSlide(
            currentHeroSlide,
            false
        );

    }, 6000);
}


function setHeroSlide(
    index,
    manual = true
) {

    const slides =
        document.querySelectorAll(
            ".hero-slide"
        );

    const dots =
        document.querySelectorAll(
            ".hero-dots button"
        );

    if (!slides.length) {
        return;
    }

    if (
        index < 0 ||
        index >= slides.length
    ) {
        index = 0;
    }

    currentHeroSlide = index;

    slides.forEach((slide, i) => {

        slide.style.opacity =
            i === index
                ? "1"
                : "0";

    });

    dots.forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === index
        );

    });
}


/* =========================================================
   HERO SEARCH
   ========================================================= */

function setHeroSearchType(
    button,
    type
) {

    document
        .querySelectorAll(
            ".search-tabs button"
        )
        .forEach(item => {

            item.classList.remove(
                "active"
            );

        });

    if (button) {
        button.classList.add("active");
    }

    heroSearchType = type;

    const input =
        document.getElementById(
            "heroSearchInput"
        );

    if (!input) {
        return;
    }

    const placeholders = {
        destinations:
            "Where do you want to go?",
        hotels:
            "Search hotels or destinations...",
        activities:
            "Search activities...",
        events:
            "Search events..."
    };

    input.placeholder =
        placeholders[type] ||
        "Search...";
}


function performHeroSearch() {

    const input =
        document.getElementById(
            "heroSearchInput"
        );

    if (!input) {
        return;
    }

    const value =
        input.value.trim();

    if (!value) {

        if (
            heroSearchType ===
            "destinations"
        ) {

            navigate("explore");

        } else if (
            heroSearchType ===
            "events"
        ) {

            navigate("events");

        } else {

            openBookingType(
                heroSearchType
            );
        }

        return;
    }


    if (
        heroSearchType ===
        "destinations"
    ) {

        navigate("explore");

        setTimeout(() => {

            const destinationInput =
                document.getElementById(
                    "destinationSearch"
                );

            if (destinationInput) {

                destinationInput.value =
                    value;

                renderDestinations();
            }

        }, 100);
    }


    if (
        heroSearchType ===
        "events"
    ) {

        navigate("events");

        setTimeout(() => {

            const eventInput =
                document.getElementById(
                    "eventSearch"
                );

            if (eventInput) {

                eventInput.value =
                    value;

                renderEventsPage();
            }

        }, 100);
    }


    if (
        heroSearchType === "hotels" ||
        heroSearchType === "activities"
    ) {

        openBookingType(
            heroSearchType
        );
    }
}


/* =========================================================
   GLOBAL SEARCH
   ========================================================= */

function openSearch() {

    openModal("searchModal");

    setTimeout(() => {

        document
            .getElementById("globalSearch")
            ?.focus();

    }, 100);
}


function globalSearchHandler(event) {

    if (event.key !== "Enter") {
        return;
    }

    const input =
        document.getElementById(
            "globalSearch"
        );

    if (!input) {
        return;
    }

    const query =
        input.value.trim();

    if (!query) {
        return;
    }

    closeModal("searchModal");

    navigate("explore");

    setTimeout(() => {

        const destinationInput =
            document.getElementById(
                "destinationSearch"
            );

        if (destinationInput) {

            destinationInput.value =
                query;

            renderDestinations();
        }

    }, 100);
}


function searchSuggestion(value) {

    closeModal("searchModal");

    navigate("explore");

    setTimeout(() => {

        const input =
            document.getElementById(
                "destinationSearch"
            );

        if (input) {

            input.value = value;

            renderDestinations();
        }

    }, 100);
}


/* =========================================================
   AUTH
   ========================================================= */

function openAuth() {

    if (currentUser) {

        navigate("dashboard");

        return;
    }

    openModal("authModal");

    showLogin();
}


function showLogin() {

    const loginForm =
        document.getElementById(
            "loginForm"
        );

    const signupForm =
        document.getElementById(
            "signupForm"
        );

    const loginTab =
        document.getElementById(
            "loginTab"
        );

    const signupTab =
        document.getElementById(
            "signupTab"
        );

    const authTitle =
        document.getElementById(
            "authTitle"
        );

    if (loginForm) {
        loginForm.style.display =
            "block";
    }

    if (signupForm) {
        signupForm.style.display =
            "none";
    }

    if (loginTab) {
        loginTab.classList.add(
            "active"
        );
    }

    if (signupTab) {
        signupTab.classList.remove(
            "active"
        );
    }

    if (authTitle) {
        authTitle.textContent =
            "Welcome Back";
    }
}


function showSignup() {

    const loginForm =
        document.getElementById(
            "loginForm"
        );

    const signupForm =
        document.getElementById(
            "signupForm"
        );

    const loginTab =
        document.getElementById(
            "loginTab"
        );

    const signupTab =
        document.getElementById(
            "signupTab"
        );

    const authTitle =
        document.getElementById(
            "authTitle"
        );

    if (loginForm) {
        loginForm.style.display =
            "none";
    }

    if (signupForm) {
        signupForm.style.display =
            "block";
    }

    if (signupTab) {
        signupTab.classList.add(
            "active"
        );
    }

    if (loginTab) {
        loginTab.classList.remove(
            "active"
        );
    }

    if (authTitle) {
        authTitle.textContent =
            "Create Your Account";
    }
}


/* =========================================================
   LOGIN
   ========================================================= */

function changeLoginType() {

    const loginType =
        document.getElementById(
            "loginType"
        );

    if (!loginType) {
        return;
    }

    const type =
        loginType.value;

    const emailGroup =
        document.getElementById(
            "loginEmailGroup"
        );

    const phoneGroup =
        document.getElementById(
            "loginPhoneGroup"
        );

    const emailInput =
        document.getElementById(
            "loginEmail"
        );

    const phoneInput =
        document.getElementById(
            "loginPhone"
        );

    if (emailGroup) {

        emailGroup.style.display =
            type === "email"
                ? "block"
                : "none";
    }

    if (phoneGroup) {

        phoneGroup.style.display =
            type === "phone"
                ? "block"
                : "none";
    }

    if (emailInput) {

        emailInput.required =
            type === "email";
    }

    if (phoneInput) {

        phoneInput.required =
            type === "phone";
    }
}


function login(event) {

    event.preventDefault();

    const emailInput =
        document.getElementById(
            "loginEmail"
        );

    if (!emailInput) {

        showToast(
            "Email field not found.",
            "error"
        );

        return;
    }

    const email =
        emailInput.value.trim();

    if (!email) {

        showToast(
            "Please enter your email.",
            "error"
        );

        return;
    }

    const name =
        email
            .split("@")[0]
            .replace(
                /[._-]/g,
                " "
            )
            .replace(
                /\b\w/g,
                char =>
                    char.toUpperCase()
            );

    currentUser = {

        name:
            name || "Traveller",

        email:

            email,

        citizenship:
            "Indian"
    };

    localStorage.setItem(
        "tourismUser",
        JSON.stringify(
            currentUser
        )
    );

    closeModal("authModal");

    updateUserInterface();

    showToast(
        "Login successful",
        "success"
    );

    navigate("dashboard");
}


/* =========================================================
   SIGNUP
   ========================================================= */

function signup(event) {

    event.preventDefault();

    const password =
        document.getElementById(
            "signupPassword"
        )?.value || "";

    const confirmPassword =
        document.getElementById(
            "confirmPassword"
        )?.value || "";

    if (
        password &&
        password !== confirmPassword
    ) {

        showToast(
            "Passwords do not match",
            "error"
        );

        return;
    }

    const name =
        document.getElementById(
            "signupName"
        )?.value.trim() || "Traveller";

    const email =
        document.getElementById(
            "signupEmail"
        )?.value.trim() || "";

    if (!email) {

        showToast(
            "Please enter your email.",
            "error"
        );

        return;
    }

    currentUser = {

        name,

        email,

        citizenship:
            "Indian"
    };

    localStorage.setItem(
        "tourismUser",
        JSON.stringify(
            currentUser
        )
    );

    closeModal("authModal");

    const detailsModal =
        document.getElementById(
            "detailsModal"
        );

    if (detailsModal) {

        detailsModal.classList.add(
            "show"
        );
    }

    const nameInput =
        document.getElementById("name");

    if (nameInput) {
        nameInput.value = name;
    }

    showToast(
        "Account created. Complete your profile.",
        "success"
    );
}


/* =========================================================
   PROFILE
   ========================================================= */

function calculateAge() {

    const dobInput =
        document.getElementById(
            "dob"
        );

    const ageInput =
        document.getElementById(
            "age"
        );

    if (
        !dobInput ||
        !ageInput
    ) {
        return;
    }

    const value =
        dobInput.value;

    if (!value) {

        ageInput.value = "";

        return;
    }

    const dob =
        new Date(value);

    const today =
        new Date();

    let age =
        today.getFullYear() -
        dob.getFullYear();

    const month =
        today.getMonth() -
        dob.getMonth();

    if (
        month < 0 ||
        (
            month === 0 &&
            today.getDate() <
                dob.getDate()
        )
    ) {
        age--;
    }

    ageInput.value =
        age >= 0
            ? age + " years"
            : "";
}


function citizenFields() {

    const citizenInput =
        document.getElementById(
            "citizen"
        );

    if (!citizenInput) {
        return;
    }

    const value =
        citizenInput.value;

    const indian =
        document.getElementById(
            "indian"
        );

    const foreign =
        document.getElementById(
            "foreign"
        );

    if (indian) {

        indian.style.display =
            value === "yes"
                ? "block"
                : "none";
    }

    if (foreign) {

        foreign.style.display =
            value === "no"
                ? "block"
                : "none";
    }
}


function createAccount(event) {

    event.preventDefault();

    const nameInput =
        document.getElementById(
            "name"
        );

    const citizenInput =
        document.getElementById(
            "citizen"
        );

    const interestInput =
        document.getElementById(
            "tourismInterest"
        );

    const name =
        nameInput?.value.trim() ||
        "Traveller";

    const citizen =
        citizenInput?.value || "";

    const interest =
        interestInput?.value || "";

    if (!currentUser) {
        currentUser = {};
    }

    currentUser.name =
        name;

    currentUser.citizenship =
        citizen === "no"
            ? "International Visitor"
            : "Indian";

    currentUser.interest =
        interest;


    const indianState =
        document.getElementById(
            "indianState"
        );

    if (
        citizen === "yes" &&
        indianState
    ) {

        currentUser.state =
            indianState.value;
    }


    const foreignCountry =
        document.getElementById(
            "foreignCountry"
        );

    if (
        citizen === "no" &&
        foreignCountry
    ) {

        currentUser.country =
            foreignCountry.value;
    }


    localStorage.setItem(
        "tourismUser",
        JSON.stringify(
            currentUser
        )
    );

    closeModal(
        "detailsModal"
    );

    updateUserInterface();

    showToast(
        "Welcome to Incredible India, " +
        name +
        "!",
        "success"
    );

    navigate("dashboard");
}


/* =========================================================
   UPDATE USER UI
   ========================================================= */

function updateUserInterface() {

    const navUserName =
        document.getElementById(
            "navUserName"
        );

    if (!currentUser) {

        if (navUserName) {

            navUserName.textContent =
                "Login";
        }

        return;
    }

    const name =
        currentUser.name ||
        "Traveller";

    if (navUserName) {

        navUserName.textContent =
            name.split(" ")[0];
    }


    const dashboardName =
        document.getElementById(
            "dashboardUserName"
        );

    if (dashboardName) {

        dashboardName.textContent =
            name;
    }


    const avatar =
        document.getElementById(
            "dashboardAvatar"
        );

    if (avatar) {

        avatar.textContent =
            name
                .charAt(0)
                .toUpperCase();
    }


    const profileInitial =
        document.getElementById(
            "profileInitial"
        );

    if (profileInitial) {

        profileInitial.textContent =
            name
                .charAt(0)
                .toUpperCase();
    }


    const profileName =
        document.getElementById(
            "profileName"
        );

    if (profileName) {

        profileName.textContent =
            name;
    }


    const profileEmail =
        document.getElementById(
            "profileEmail"
        );

    if (profileEmail) {

        profileEmail.textContent =
            currentUser.email ||
            "traveller@example.com";
    }


    const profileCitizenship =
        document.getElementById(
            "profileCitizenship"
        );

    if (profileCitizenship) {

        profileCitizenship.textContent =
            currentUser.citizenship ||
            "Indian";
    }

    updateDashboardStats();
}


/* =========================================================
   LOGOUT
   ========================================================= */

function logout() {

    currentUser = null;

    localStorage.removeItem(
        "tourismUser"
    );

    updateUserInterface();

    showToast(
        "You have been logged out"
    );

    navigate("home");
}


/* =========================================================
   DASHBOARD
   ========================================================= */

function updateDashboard() {

    updateUserInterface();

    updateDashboardStats();

    renderDashboardBookings();
    renderDashboardTrips();
    renderDashboardSaved();
    renderDashboardEvents();
}


function updateDashboardStats() {

    const bookingCount =
        document.getElementById(
            "bookingCount"
        );

    const savedCount =
        document.getElementById(
            "savedCount"
        );

    const tripCount =
        document.querySelector("#dashboardOverview .stat-card:first-child strong");

    const eventCount =
        document.getElementById("eventCount");

    if (bookingCount) {

        bookingCount.textContent =
            bookings.length;
    }

    if (savedCount) {
        savedCount.textContent = savedDestinations.length;
    }

    if (tripCount) {
        tripCount.textContent = savedTrips.length;
    }

    if (eventCount) {
        eventCount.textContent = eventRegistrations.length;
    }
}


function switchDashboardTab(
    button,
    tab
) {

    document
        .querySelectorAll(
            ".dashboard-sidebar button"
        )
        .forEach(item => {

            item.classList.remove(
                "active"
            );

        });

    if (button) {

        button.classList.add(
            "active"
        );
    }


    document
        .querySelectorAll(
            ".dashboard-tab"
        )
        .forEach(item => {

            item.classList.remove(
                "active"
            );

        });


    const target =
        document.getElementById(
            "dashboard" +
            tab
                .charAt(0)
                .toUpperCase() +
            tab.slice(1)
        );

    if (target) {

        target.classList.add(
            "active"
        );
    }


    if (tab === "bookings") {

        renderDashboardBookings();
    }


    if (tab === "saved") {

        renderDashboardSaved();
    }

    if (tab === "events") {

        renderDashboardEvents();
    }
}


function renderDashboardTrips() {
    const container = document.getElementById("dashboardTrips");
    if (!container) return;

    if (!savedTrips.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-route"></i>
                <h2>Your Trips</h2>
                <p>Your saved and upcoming itineraries will appear here.</p>
                <button class="primary-btn" onclick="navigate('planner')">Create a Trip</button>
            </div>`;
        return;
    }

    container.innerHTML = `
        <div class="dashboard-section-card">
            <div class="card-section-header">
                <div><span class="eyebrow">SAVED ITINERARIES</span><h2>Your Trips</h2></div>
                <button class="text-btn" onclick="navigate('planner')">Plan another</button>
            </div>
            <div class="dashboard-list">
                ${savedTrips.map(trip => `
                    <div class="dashboard-booking">
                        <div>
                            <h3>${trip.destination} · ${trip.days} Days</h3>
                            <p>${formatDate(trip.startDate)} – ${formatDate(trip.endDate)} · ${trip.travellers} Traveller${trip.travellers === 1 ? "" : "s"}</p>
                            <p class="muted">${trip.style} · ${trip.interests}</p>
                        </div>
                        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:flex-end">
                            <strong>₹${Number(trip.estimatedCost).toLocaleString("en-IN")}</strong>
                            <button type="button" class="secondary-btn" onclick="deleteTrip('${trip.id}')">Delete</button>
                        </div>
                    </div>`).join("")}
            </div>
        </div>`;
}

function deleteTrip(id) {
    const trip = savedTrips.find(item => item.id === id);
    if (!trip) return;
    savedTrips = savedTrips.filter(item => item.id !== id);
    localStorage.setItem("tourismTrips", JSON.stringify(savedTrips));
    updateDashboardStats();
    renderDashboardTrips();
    showToast(`Trip to ${trip.destination} deleted`, "success");
}

function renderDashboardBookings() {

    const container =
        document.getElementById(
            "dashboardBookingList"
        );

    if (!container) {
        return;
    }


    if (!bookings.length) {

        container.innerHTML = `

            <div class="empty-state">

                <i class="fa-solid fa-ticket"></i>

                <h2>
                    No Bookings Yet
                </h2>

                <p>
                    Your travel bookings will appear here.
                </p>

                <button
                    type="button"
                    class="primary-btn"
                    onclick="openBookingType('flights')"
                >

                    Start Booking

                </button>

            </div>

        `;

        return;
    }


    container.innerHTML = `
        <div class="dashboard-section-card">
            <div class="card-section-header">
                <div><span class="eyebrow">TRAVEL BOOKINGS</span><h2>My Bookings</h2></div>
                <button class="text-btn" onclick="openBookingType(currentBookingType)">New booking</button>
            </div>
            <div class="dashboard-list">
        ${bookings.map(
                booking => `

                    <div class="dashboard-booking">

                        <div>

                            <h3>
                                ${booking.name}
                            </h3>

                            <p>
                                ${String(
                                    booking.type
                                ).toUpperCase()}

                                ·

                                ${booking.date}
                            </p>

                        </div>

                        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:flex-end">
                            <strong>
                                ₹${Number(booking.price).toLocaleString("en-IN")}
                            </strong>
                            <button type="button" class="secondary-btn" onclick="deleteBooking('${booking.id}')">Delete</button>
                        </div>

                    </div>

                `
            )
            .join("")}
            </div>
        </div>`;
}


function deleteBooking(id) {
    const booking = bookings.find(item => item.id === id);
    if (!booking) return;
    bookings = bookings.filter(item => item.id !== id);
    localStorage.setItem("tourismBookings", JSON.stringify(bookings));
    updateDashboardStats();
    renderDashboardBookings();
    showToast("Booking deleted", "success");
}

function renderDashboardSaved() {

    const container =
        document.getElementById(
            "dashboardSavedList"
        );

    if (!container) {
        return;
    }


    const saved =
        destinations.filter(
            destination =>
                savedDestinations.includes(
                    destination.id
                )
        );


    if (!saved.length) {

        container.innerHTML = `

            <div
                class="empty-state"
                style="grid-column:1/-1"
            >

                <i class="fa-regular fa-heart"></i>

                <h2>
                    No Saved Places
                </h2>

                <p>
                    Save destinations while exploring India.
                </p>

                <button
                    type="button"
                    class="primary-btn"
                    onclick="navigate('explore')"
                >

                    Explore India

                </button>

            </div>

        `;

        return;
    }


    container.innerHTML =
        saved
            .map(destination =>
                createDestinationCard(
                    destination
                )
            )
            .join("");
}


/* =========================================================
   PLANNER
   ========================================================= */

function changeTraveller(amount) {

    travellerCount += amount;

    if (travellerCount < 1) {
        travellerCount = 1;
    }

    if (travellerCount > 20) {
        travellerCount = 20;
    }

    const count =
        document.getElementById(
            "travellerCount"
        );

    if (count) {

        count.textContent =
            travellerCount;
    }
}


function plannerNextStep() {

    const destinationInput =
        document.getElementById(
            "plannerDestination"
        );

    const startInput =
        document.getElementById(
            "plannerStartDate"
        );

    const endInput =
        document.getElementById(
            "plannerEndDate"
        );

    const destination =
        destinationInput?.value || "";

    const startDate =
        startInput?.value || "";

    const endDate =
        endInput?.value || "";


    if (
        !destination ||
        !startDate ||
        !endDate
    ) {

        showToast(
            "Please complete all fields",
            "error"
        );

        return;
    }


    if (
        new Date(endDate) <
        new Date(startDate)
    ) {

        showToast(
            "End date must be after start date",
            "error"
        );

        return;
    }


    currentPlannerStep = 2;

    updatePlannerStep();
}


function plannerPreviousStep() {

    currentPlannerStep = 1;

    updatePlannerStep();
}


function updatePlannerStep() {

    document
        .querySelectorAll(
            ".planner-step"
        )
        .forEach(
            (step, index) => {

                step.classList.toggle(
                    "active",
                    index + 1 ===
                    currentPlannerStep
                );

            }
        );


    document
        .querySelectorAll(
            ".progress-step"
        )
        .forEach(
            (step, index) => {

                step.classList.toggle(
                    "active",
                    index + 1 <=
                    currentPlannerStep
                );

            }
        );
}


function generatePlan(event) {

    event.preventDefault();

    const destination =
        document.getElementById(
            "plannerDestination"
        )?.value || "";

    const startDate =
        document.getElementById(
            "plannerStartDate"
        )?.value || "";

    const endDate =
        document.getElementById(
            "plannerEndDate"
        )?.value || "";


    const interests =
        Array.from(
            document.querySelectorAll(
                'input[name="interest"]:checked'
            )
        ).map(
            input => input.value
        );


    const budget =
        document.querySelector(
            'input[name="budget"]:checked'
        )?.value || "budget";


    const style =
        document.getElementById(
            "travelStyle"
        )?.value || "Comfortable";


    if (
        !destination ||
        !startDate ||
        !endDate
    ) {

        showToast(
            "Please complete your trip details.",
            "error"
        );

        return;
    }


    const dateDifference =
        (
            new Date(endDate) -
            new Date(startDate)
        ) /
        (1000 * 60 * 60 * 24);


    const days =
        Math.max(
            2,
            Math.ceil(
                dateDifference
            ) + 1
        );


    const selectedInterests =
        interests.length
            ? interests.join(", ")
            : "Culture, Nature";


    const planDays =
        Math.min(days, 7);


    const dailyPlans =
        generateDailyPlan(
            destination,
            selectedInterests,
            planDays
        );


    const estimatedCost =
        budget === "budget"
            ? 22000 *
              travellerCount

            : budget === "comfort"
                ? 42000 *
                  travellerCount

                : 75000 *
                  travellerCount;


    currentTripDraft = {
        destination,
        startDate,
        endDate,
        days: planDays,
        travellers: travellerCount,
        interests: selectedInterests,
        budget,
        style,
        estimatedCost,
        dailyPlans
    };

    const container =
        document.getElementById(
            "generatedPlan"
        );


    if (!container) {

        showToast(
            "Planner result area not found.",
            "error"
        );

        return;
    }


    container.innerHTML = `

        <div class="plan-header">

            <span class="eyebrow light-eyebrow">
                YOUR PERSONALIZED ITINERARY
            </span>

            <h2>
                ${destination}
                —
                ${planDays}
                Day Journey
            </h2>

            <p>
                ${style}
                travel ·
                ${selectedInterests}
            </p>

        </div>


        <div class="plan-summary">

            <div class="plan-summary-item">

                <span>
                    DESTINATION
                </span>

                <strong>
                    ${destination}
                </strong>

            </div>


            <div class="plan-summary-item">

                <span>
                    DURATION
                </span>

                <strong>
                    ${planDays} Days
                </strong>

            </div>


            <div class="plan-summary-item">

                <span>
                    TRAVELLERS
                </span>

                <strong>
                    ${travellerCount}
                </strong>

            </div>


            <div class="plan-summary-item">

                <span>
                    ESTIMATED BUDGET
                </span>

                <strong>
                    ₹${estimatedCost.toLocaleString("en-IN")}
                </strong>

            </div>

        </div>


        ${dailyPlans
            .map(
                (day, index) => `

                    <div class="day-plan">

                        <h3>

                            <i
                                class="fa-solid fa-calendar-day"
                                style="color:var(--primary)"
                            ></i>

                            Day ${index + 1}

                        </h3>


                        ${day
                            .map(
                                item => `

                                    <div class="timeline-item">

                                        <time>
                                            ${item.time}
                                        </time>

                                        <div>

                                            <strong>
                                                ${item.title}
                                            </strong>

                                            <p class="muted">
                                                ${item.description}
                                            </p>

                                        </div>

                                    </div>

                                `
                            )
                            .join("")}

                    </div>

                `
            )
            .join("")}


        <div
            style="
                display:flex;
                gap:10px;
                justify-content:flex-end;
                margin-top:20px;
                flex-wrap:wrap;
            "
        >

            <button
                type="button"
                class="secondary-btn"
                onclick="saveItinerary()"
            >

                <i class="fa-regular fa-bookmark"></i>

                Save Itinerary

            </button>


            <button
                type="button"
                class="secondary-btn"
                onclick="shareItinerary()"
            >

                <i class="fa-solid fa-share-nodes"></i>

                Share

            </button>


            <button
                type="button"
                class="primary-btn"
                onclick="openBookingType('hotels')"
            >

                Book Accommodation

                <i class="fa-solid fa-arrow-right"></i>

            </button>

        </div>

    `;


    container.classList.add(
        "visible"
    );


    container.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });


    showToast(
        "Your personalized itinerary is ready!",
        "success"
    );


    currentPlannerStep = 3;


    document
        .querySelectorAll(
            ".progress-step"
        )
        .forEach(step => {

            step.classList.add(
                "active"
            );

        });
}


function generateDailyPlan(
    destination,
    interests,
    days
) {

    const plans = {

        "Rajasthan": [

            [
                {
                    time: "09:00",
                    title: "Amber Fort",
                    description:
                        "Explore Jaipur's magnificent hilltop fort."
                },
                {
                    time: "14:00",
                    title: "City Palace",
                    description:
                        "Discover royal architecture and museums."
                },
                {
                    time: "18:00",
                    title: "Local Bazaar",
                    description:
                        "Explore handicrafts and traditional markets."
                }
            ],

            [
                {
                    time: "09:00",
                    title: "Hawa Mahal",
                    description:
                        "Visit the iconic Palace of Winds."
                },
                {
                    time: "13:00",
                    title: "Rajasthani Lunch",
                    description:
                        "Experience traditional regional cuisine."
                },
                {
                    time: "17:00",
                    title: "Jodhpur Heritage",
                    description:
                        "Continue your royal Rajasthan journey."
                }
            ],

            [
                {
                    time: "08:00",
                    title: "Jodhpur Fort",
                    description:
                        "Explore the historic Mehrangarh Fort."
                },
                {
                    time: "15:00",
                    title: "Blue City Walk",
                    description:
                        "Discover traditional neighbourhoods."
                },
                {
                    time: "19:00",
                    title: "Cultural Evening",
                    description:
                        "Enjoy folk music and local performances."
                }
            ]

        ],

        "Kerala": [

            [
                {
                    time: "09:00",
                    title: "Alleppey Backwaters",
                    description:
                        "Begin your journey through Kerala's backwaters."
                },
                {
                    time: "13:00",
                    title: "Houseboat Lunch",
                    description:
                        "Enjoy traditional Kerala cuisine."
                },
                {
                    time: "17:00",
                    title: "Sunset Cruise",
                    description:
                        "Relax while watching the backwater sunset."
                }
            ],

            [
                {
                    time: "08:00",
                    title: "Munnar Journey",
                    description:
                        "Travel through lush mountain landscapes."
                },
                {
                    time: "14:00",
                    title: "Tea Plantation",
                    description:
                        "Explore the famous tea-growing regions."
                },
                {
                    time: "18:00",
                    title: "Local Dinner",
                    description:
                        "Experience authentic Kerala food."
                }
            ]

        ],

        "Goa": [

            [
                {
                    time: "09:00",
                    title: "Old Goa",
                    description:
                        "Explore historic churches and heritage."
                },
                {
                    time: "14:00",
                    title: "Beach Time",
                    description:
                        "Relax along Goa's beautiful coastline."
                },
                {
                    time: "18:00",
                    title: "Sunset",
                    description:
                        "Enjoy a peaceful coastal sunset."
                }
            ],

            [
                {
                    time: "09:00",
                    title: "Dudhsagar Region",
                    description:
                        "Explore Goa's spectacular natural landscapes."
                },
                {
                    time: "15:00",
                    title: "Portuguese Quarter",
                    description:
                        "Discover Goa's colourful architectural heritage."
                },
                {
                    time: "19:00",
                    title: "Goan Cuisine",
                    description:
                        "Taste local coastal specialities."
                }
            ]

        ]

    };


    let selected =
        plans[destination] ||
        [
            [
                {
                    time: "09:00",
                    title: "Local Sightseeing",
                    description:
                        `Explore the highlights of ${destination}.`
                },
                {
                    time: "13:00",
                    title: "Local Cuisine",
                    description:
                        "Enjoy regional food and culture."
                },
                {
                    time: "17:00",
                    title: "Cultural Experience",
                    description:
                        "Discover local traditions and experiences."
                }
            ]
        ];


    const result = [];


    for (
        let i = 0;
        i < days;
        i++
    ) {

        result.push(
            selected[
                i % selected.length
            ]
        );
    }


    return result;
}


function saveItinerary() {

    if (!currentUser) {
        showToast("Please login to save your itinerary", "error");
        openAuth();
        return;
    }

    if (!currentTripDraft) {
        showToast("Create an itinerary first", "error");
        return;
    }

    const trip = {
        ...currentTripDraft,
        id: "TRIP" + Date.now(),
        createdAt: new Date().toISOString()
    };

    savedTrips.unshift(trip);
    localStorage.setItem("tourismTrips", JSON.stringify(savedTrips));
    renderDashboardTrips();
    updateDashboardStats();
    showToast("Itinerary saved to My Trips", "success");
}


function shareItinerary() {

    if (
        navigator.clipboard &&
        navigator.clipboard.writeText
    ) {

        navigator.clipboard
            .writeText(
                window.location.href
            )
            .then(() => {

                showToast(
                    "Share link copied",
                    "success"
                );

            })
            .catch(() => {

                showToast(
                    "Share link copied"
                );

            });

    } else {

        showToast(
            "Share link copied"
        );
    }
}


/* =========================================================
   BOOKINGS
   ========================================================= */

function openBookingType(type) {

    if (!bookingData[type]) {

        console.error(
            "Invalid booking type:",
            type
        );

        return;
    }

    currentBookingType =
        type;

    navigate("bookings");

    setTimeout(() => {

        initializeBooking(
            type
        );

    }, 100);
}


function switchBookingTab(
    button,
    type
) {

    document
        .querySelectorAll(
            ".booking-tabs-large button"
        )
        .forEach(item => {

            item.classList.remove(
                "active"
            );

        });


    if (button) {

        button.classList.add(
            "active"
        );
    }


    currentBookingType =
        type;

    initializeBooking(
        type
    );
}


function initializeBooking(type) {

    const area =
        document.getElementById(
            "bookingSearchArea"
        );

    if (!area) {
        return;
    }


    if (!bookingData[type]) {

        console.error(
            "Booking type not found:",
            type
        );

        return;
    }


    currentBookingType =
        type;
    currentBookingSearch = {};


    activateBookingTab(
        type
    );


    const titles = {

        flights:
            "Search Flights",

        trains:
            "Search Trains",

        buses:
            "Search Buses",

        hotels:
            "Find Hotels",

        activities:
            "Find Activities"

    };


    const icons = {

        flights:
            "fa-plane",

        trains:
            "fa-train",

        buses:
            "fa-bus",

        hotels:
            "fa-hotel",

        activities:
            "fa-person-hiking"

    };


    area.innerHTML = `

        <div class="booking-search-card">

            <div class="booking-modal-header">

                <i
                    class="fa-solid ${icons[type]}"
                ></i>

                <div>

                    <h2>
                        ${titles[type]}
                    </h2>

                    <p class="muted">
                        Find the best options for your journey.
                    </p>

                </div>

            </div>


            <form
                onsubmit="
                    searchBooking(event,'${type}')
                "
            >

                <div class="booking-form-grid">

                    ${createBookingFields(type)}

                    <button
                        type="submit"
                        class="primary-btn"
                    >

                        Search

                        <i
                            class="fa-solid fa-magnifying-glass"
                        ></i>

                    </button>

                </div>

            </form>

        </div>

    `;


    renderBookingResults(
        type
    );
}


/* =========================================================
   BOOKING SEARCH FIELDS
   ========================================================= */

function createBookingFields(type) {

    if (type === "hotels") {

        return `

            <div class="booking-form-field">

                <label>
                    Destination
                </label>

                <input
                    id="bookingDestination"
                    type="text"
                    placeholder="e.g. Jaipur"
                    value="${
                        currentDestination?.name ||
                        ""
                    }"
                    required
                >

            </div>


            <div class="booking-form-field">

                <label>
                    Check-in
                </label>

                <input
                    id="bookingStartDate"
                    type="date"
                    required
                >

            </div>


            <div class="booking-form-field">

                <label>
                    Check-out
                </label>

                <input
                    id="bookingEndDate"
                    type="date"
                    required
                >

            </div>

        `;
    }


    if (type === "activities") {

        return `

            <div class="booking-form-field">

                <label>
                    Destination
                </label>

                <input
                    id="bookingDestination"
                    type="text"
                    placeholder="e.g. Kerala"
                    value="${
                        currentDestination?.name ||
                        ""
                    }"
                    required
                >

            </div>


            <div class="booking-form-field">

                <label>
                    Date
                </label>

                <input
                    id="bookingStartDate"
                    type="date"
                    required
                >

            </div>


            <div class="booking-form-field">

                <label>
                    Participants
                </label>

                <select
                    id="bookingTravellers"
                >

                    <option>
                        1
                    </option>

                    <option selected>
                        2
                    </option>

                    <option>
                        3
                    </option>

                    <option>
                        4
                    </option>

                    <option>
                        5+
                    </option>

                </select>

            </div>

        `;
    }


    return `

        <div class="booking-form-field">

            <label>
                From
            </label>

            <input
                id="bookingFrom"
                type="text"
                placeholder="${
                    type === "flights"
                        ? "Delhi (DEL)"
                        : "Delhi"
                }"
                required
            >

        </div>


        <div class="booking-form-field">

            <label>
                To
            </label>

            <input
                id="bookingTo"
                type="text"
                placeholder="${
                    type === "flights"
                        ? "Mumbai (BOM)"
                        : type === "trains"
                            ? "Mumbai"
                            : "Jaipur"
                }"
                required
            >

        </div>


        <div class="booking-form-field">

            <label>
                Date
            </label>

            <input
                id="bookingStartDate"
                type="date"
                required
            >

        </div>

    `;
}


/* =========================================================
   SEARCH BOOKING
   ========================================================= */

function searchBooking(
    event,
    type
) {

    event.preventDefault();

    const value = id => document.getElementById(id)?.value.trim() || "";

    currentBookingSearch = {
        from: value("bookingFrom"),
        to: value("bookingTo"),
        destination: value("bookingDestination"),
        date: value("bookingStartDate"),
        endDate: value("bookingEndDate"),
        travellers: value("bookingTravellers")
    };

    renderBookingResults(type);

    showToast("Search completed", "success");
}


/* =========================================================
   BOOKING RESULTS
   ========================================================= */

function renderBookingResults(
    type
) {

    const container =
        document.getElementById(
            "bookingResults"
        );

    if (!container) {
        return;
    }


    const allData = bookingData[type] || [];
    const search = currentBookingSearch;

    const normalize = value => String(value || "").toLowerCase().trim();
    const matches = (value, query) => !query || normalize(value).includes(normalize(query));

    const data = allData.filter(item => {
        if (type === "hotels" || type === "activities") {
            const destination = search.destination;
            return matches(item.from, destination) || matches(item.to, destination) || matches(item.company, destination);
        }
        return matches(item.from, search.from) && matches(item.to, search.to);
    });


    const titles = {

        flights:
            "Available Flights",

        trains:
            "Available Trains",

        buses:
            "Available Buses",

        hotels:
            "Available Hotels",

        activities:
            "Available Activities"

    };


    const iconMap = {

        flights:
            "fa-plane",

        trains:
            "fa-train",

        buses:
            "fa-bus",

        hotels:
            "fa-hotel",

        activities:
            "fa-person-hiking"

    };


    if (!data.length) {

        container.innerHTML = `

            <div class="empty-state">

                <h2>
                    No options found
                </h2>

                <p>Try different cities or clear your search.</p>

            </div>

        `;

        return;
    }


    container.innerHTML = `

        <div class="booking-results-heading">

            <h2>
                ${titles[type]}
            </h2>

            <span class="result-count">
                ${data.length} options found
            </span>

        </div>


        ${data
            .map(
                (item, index) => `

                    <div class="booking-result">

                        <div class="result-main">

                            <div class="result-logo">

                                <i
                                    class="fa-solid ${iconMap[type]}"
                                ></i>

                            </div>


                            <div>

                                <h3>
                                    ${item.company}
                                </h3>

                                <p>
                                    ${item.code}
                                </p>


                                <div class="result-meta">

                                    ${
                                        item.from
                                            ? `
                                                <span>

                                                    <i
                                                        class="fa-solid fa-location-dot"
                                                    ></i>

                                                    ${item.from}

                                                </span>
                                            `
                                            : ""
                                    }


                                    ${
                                        item.to
                                            ? `
                                                <span>

                                                    <i
                                                        class="fa-solid fa-arrow-right"
                                                    ></i>

                                                    ${item.to}

                                                </span>
                                            `
                                            : ""
                                    }


                                    <span>

                                        <i
                                            class="fa-regular fa-clock"
                                        ></i>

                                        ${item.time}

                                    </span>


                                    <span>
                                        ${item.duration}
                                    </span>

                                </div>

                            </div>

                        </div>


                        <div class="result-price">

                            <strong>
                                ₹${Number(
                                    item.price
                                ).toLocaleString("en-IN")}
                            </strong>

                            <span>
                                ${
                                    type === "hotels"
                                        ? "per night"
                                        : "per traveller"
                                }
                            </span>


                            <button
                                type="button"
                                class="primary-btn"
                                style="
                                    margin-top:8px;
                                    padding:9px 14px;
                                    font-size:11px
                                "
                                onclick="
                                    startBooking(
                                        '${type}',
                                        ${index}
                                    )
                                "
                            >

                                ${
                                    type ===
                                    "activities"
                                        ? "Book Activity"
                                        : "Select"
                                }

                            </button>

                        </div>

                    </div>

                `
            )
            .join("")}

    `;
}


/* =========================================================
   START BOOKING
   ========================================================= */

function startBooking(
    type,
    index
) {

    const item =
        bookingData[type]?.[index];

    if (!item) {

        showToast(
            "Booking option not found.",
            "error"
        );

        return;
    }


    const icons = {

        flights:
            "fa-plane",

        trains:
            "fa-train",

        buses:
            "fa-bus",

        hotels:
            "fa-hotel",

        activities:
            "fa-person-hiking"

    };


    const modalContent =
        document.getElementById(
            "bookingModalContent"
        );

    if (!modalContent) {

        console.error(
            "Element #bookingModalContent not found."
        );

        return;
    }


    modalContent.innerHTML = `

        <div class="booking-modal-header">

            <i
                class="fa-solid ${icons[type]}"
            ></i>

            <div>

                <span class="eyebrow">
                    ${type.toUpperCase()}
                </span>

                <h2>
                    Complete Your Booking
                </h2>

            </div>

        </div>


        <div class="booking-step-indicator">

            <span class="active"></span>
            <span class="active"></span>
            <span></span>

        </div>


        <div class="booking-detail-box">

            <h3>
                ${item.company}
            </h3>

            <p>
                ${item.code}
                ·
                ${item.from || ""}

                ${
                    item.to
                        ? " → " +
                          item.to
                        : ""
                }
            </p>

            <p>
                ${item.time}
                ·
                ${item.duration}
            </p>

            <p>
                ₹${Number(
                    item.price
                ).toLocaleString("en-IN")}
            </p>

        </div>


        <form
            onsubmit="
                completeBooking(
                    event,
                    '${type}',
                    ${index}
                )
            "
        >

            <label>
                Traveller / Guest Name
            </label>

            <input
                id="bookingGuestName"
                type="text"
                placeholder="Full name"
                value="${
                    currentUser?.name ||
                    ""
                }"
                required
            >


            <label>
                Email
            </label>

            <input
                id="bookingGuestEmail"
                type="email"
                placeholder="Email address"
                value="${
                    currentUser?.email ||
                    ""
                }"
                required
            >


            <label>
                Mobile Number
            </label>

            <input
                id="bookingGuestPhone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                required
            >


            <button
                type="submit"
                class="primary-btn full-btn"
            >

                Continue to Payment

                <i
                    class="fa-solid fa-arrow-right"
                ></i>

            </button>

        </form>

    `;


    openModal(
        "bookingModal"
    );
}


/* =========================================================
   COMPLETE BOOKING
   ========================================================= */

function completeBooking(
    event,
    type,
    index
) {

    event.preventDefault();

    const item =
        bookingData[type]?.[index];

    if (!item) {

        showToast(
            "Booking option not found.",
            "error"
        );

        return;
    }


    const guestName =
        document.getElementById(
            "bookingGuestName"
        )?.value.trim() ||
        "Traveller";


    const guestEmail =
        document.getElementById(
            "bookingGuestEmail"
        )?.value.trim() ||
        "";


    const guestPhone =
        document.getElementById(
            "bookingGuestPhone"
        )?.value.trim() ||
        "";


    const booking = {

        id:
            "IND" +
            Date.now(),

        type,

        name:
            item.company,

        code:
            item.code,

        price:
            item.price,

        date:
            currentBookingSearch.date
                ? formatDate(currentBookingSearch.date)
                : new Date().toLocaleDateString("en-IN"),

        guest:
            guestName,

        email:
            guestEmail,

        phone:
            guestPhone
    };


    bookings.push(
        booking
    );


    localStorage.setItem(
        "tourismBookings",
        JSON.stringify(
            bookings
        )
    );


    const modalContent =
        document.getElementById(
            "bookingModalContent"
        );

    if (!modalContent) {
        return;
    }


    modalContent.innerHTML = `

        <div
            style="
                text-align:center;
                padding:20px 0;
            "
        >

            <div
                style="
                    width:70px;
                    height:70px;
                    margin:auto;
                    border-radius:50%;
                    background:#e6f5e6;
                    color:#138808;
                    display:grid;
                    place-items:center;
                    font-size:30px;
                "
            >

                <i
                    class="fa-solid fa-check"
                ></i>

            </div>


            <span
                class="eyebrow"
                style="margin-top:18px"
            >

                BOOKING CONFIRMED

            </span>


            <h2>
                Your booking is confirmed!
            </h2>


            <p class="muted">

                Booking ID:

                <strong>
                    ${booking.id}
                </strong>

            </p>


            <div
                class="booking-detail-box"
                style="
                    text-align:left;
                    margin-top:20px
                "
            >

                <h3>
                    ${item.company}
                </h3>

                <p>
                    ${item.code}
                </p>

                <p>

                    ${item.from || ""}

                    ${
                        item.to
                            ? " → " +
                              item.to
                            : ""
                    }

                </p>

                <p>

                    Amount:

                    ₹${Number(
                        item.price
                    ).toLocaleString("en-IN")}

                </p>

            </div>


            <button
                type="button"
                class="primary-btn full-btn"
                onclick="
                    closeModal('bookingModal');
                    navigate('dashboard');
                "
            >

                View My Booking

                <i
                    class="fa-solid fa-ticket"
                ></i>

            </button>

        </div>

    `;


    updateDashboardStats();

    showToast(
        "Booking confirmed successfully!",
        "success"
    );
}


/* =========================================================
   ASSISTANCE
   ========================================================= */

function showAssistanceModal(type) {

    const assistanceContent = {

        "Tourist Helpline": {

            icon:
                "fa-headset",

            title:
                "Tourist Helpline",

            text:
                "Use the official tourism assistance channels for destination information, travel guidance and tourist support."
        },

        "Police Assistance": {

            icon:
                "fa-shield-halved",

            title:
                "Police Assistance",

            text:
                "For emergencies, contact the appropriate emergency services. You can also use the portal to locate nearby police services."
        },

        "Medical Assistance": {

            icon:
                "fa-hospital",

            title:
                "Medical Assistance",

            text:
                "Use the medical assistance section to find hospitals, clinics and other healthcare facilities."
        },

        "Lost & Found": {

            icon:
                "fa-box-open",

            title:
                "Lost & Found",

            text:
                "Use official lost-and-found services associated with airports, railway stations, hotels and tourist locations."
        },

        "Grievance": {

            icon:
                "fa-file-circle-exclamation",

            title:
                "Complaint & Grievance",

            text:
                "Submit tourism-related feedback or grievances through the appropriate government channel."
        },

        "Safety Guidelines": {

            icon:
                "fa-circle-info",

            title:
                "Travel Safety",

            text:
                "Keep your documents secure, use official services, follow local regulations and save emergency numbers before travelling."
        },

        "Emergency": {

            icon:
                "fa-phone-volume",

            title:
                "Emergency Assistance",

            text:
                "For emergencies in India, the national emergency number is 112."
        }

    };


    const info =
        assistanceContent[type];


    if (!info) {

        console.error(
            "Assistance information not found:",
            type
        );

        showToast(
            "Information is currently unavailable.",
            "error"
        );

        return;
    }


    const modalContent =
        document.getElementById(
            "infoModalContent"
        );


    if (!modalContent) {

        console.error(
            "Element #infoModalContent not found."
        );

        return;
    }


    modalContent.innerHTML = `

        <div class="booking-modal-header">

            <i
                class="fa-solid ${info.icon}"
            ></i>

            <div>

                <span class="eyebrow">
                    TOURIST ASSISTANCE
                </span>

                <h2>
                    ${info.title}
                </h2>

            </div>

        </div>


        <p class="muted">
            ${info.text}
        </p>


        <button
            type="button"
            class="primary-btn full-btn"
            onclick="closeModal('infoModal')"
        >

            Close

        </button>

    `;


    openModal(
        "infoModal"
    );
}


/* =========================================================
   FOREIGN TOURIST INFORMATION
   ========================================================= */

function showForeignInfo(type) {

    const foreignContent = {

        "Visa & Entry": {

            title:
                "Visa & Entry",

            icon:
                "fa-passport",

            text:
                "International visitors should review the applicable Indian visa category, entry requirements, passport requirements and current official travel guidance before travelling.",

            items: [

                "Check the visa requirements before travelling.",

                "Keep your passport valid for the required period.",

                "Carry copies of important travel documents.",

                "Follow the latest official entry requirements."

            ]
        },


        "Travel Guidelines": {

            title:
                "Travel Guidelines",

            icon:
                "fa-plane-arrival",

            text:
                "Review arrival procedures, local transportation, regional travel information, cultural etiquette and safety guidance before beginning your journey.",

            items: [

                "Follow local laws and regulations.",

                "Use authorised transportation and travel services.",

                "Keep emergency contact numbers available.",

                "Respect local customs and cultural practices."

            ]
        },


        "Currency": {

            title:
                "Currency & Payments",

            icon:
                "fa-indian-rupee-sign",

            text:
                "The Indian Rupee (INR) is India's currency. Visitors should check current exchange rates and use authorised financial services.",

            items: [

                "Indian currency is the Indian Rupee (INR).",

                "Use authorised currency exchange services.",

                "Keep some cash available for smaller purchases.",

                "Check exchange rates before converting money."

            ]
        },


        "Embassies": {

            title:
                "Embassies & Consulates",

            icon:
                "fa-building-columns",

            text:
                "International visitors can use official embassy and consulate information for their country when assistance is required.",

            items: [

                "Keep your embassy contact details available.",

                "Contact your embassy if you lose important documents.",

                "Use official embassy or consulate websites.",

                "Follow instructions provided by your diplomatic mission."

            ]
        }

    };


    const info =
        foreignContent[type];


    if (!info) {

        console.error(
            "Foreign tourist information not found:",
            type
        );

        showToast(
            "Information is currently unavailable.",
            "error"
        );

        return;
    }


    const modalContent =
        document.getElementById(
            "infoModalContent"
        );


    if (!modalContent) {

        console.error(
            "Element #infoModalContent not found."
        );

        return;
    }


    modalContent.innerHTML = `

        <div class="booking-modal-header">

            <i
                class="fa-solid ${
                    info.icon ||
                    "fa-circle-info"
                }"
            ></i>


            <div>

                <span class="eyebrow">
                    FOREIGN TOURIST PORTAL
                </span>

                <h2>
                    ${
                        info.title ||
                        "Tourist Information"
                    }
                </h2>

            </div>

        </div>


        <div class="foreign-info-body">

            <p>
                ${
                    info.text ||
                    "Information is currently unavailable."
                }
            </p>


            ${
                Array.isArray(
                    info.items
                ) &&
                info.items.length
                    ? `

                        <div class="foreign-info-list">

                            ${info.items
                                .map(
                                    item => `

                                        <div
                                            class="foreign-info-item"
                                        >

                                            <i
                                                class="fa-solid fa-check"
                                            ></i>

                                            <span>
                                                ${item}
                                            </span>

                                        </div>

                                    `
                                )
                                .join("")}

                        </div>

                    `
                    : ""
            }


            <button
                type="button"
                class="primary-btn full-btn"
                onclick="
                    closeModal('infoModal')
                "
            >

                Close

            </button>

        </div>

    `;


    openModal(
        "infoModal"
    );
}


/* =========================================================
   MOBILE MENU
   ========================================================= */

function toggleMobileMenu() {

    const menu =
        document.getElementById(
            "mobileMenu"
        );

    if (!menu) {
        return;
    }

    menu.classList.toggle(
        "open"
    );
}


/* =========================================================
   LANGUAGE
   ========================================================= */

function toggleLanguageMenu() {

    showToast(
        "Language selector opened"
    );
}


/* =========================================================
   MODAL HELPERS
   ========================================================= */

function openModal(id) {

    const modal =
        document.getElementById(id);

    if (!modal) {

        console.error(
            "Modal not found:",
            id
        );

        return;
    }

    modal.classList.add(
        "show"
    );

    document.body.classList.add(
        "modal-open"
    );
}


function closeModal(id) {

    const modal =
        document.getElementById(id);

    if (!modal) {
        return;
    }

    modal.classList.remove(
        "show"
    );

    const remainingModals =
        document.querySelectorAll(
            ".modal.show"
        );

    if (!remainingModals.length) {

        document.body.classList.remove(
            "modal-open"
        );
    }
}


/* =========================================================
   CLOSE MODAL ON BACKDROP
   ========================================================= */

document.addEventListener(
    "click",
    event => {

        if (
            event.target.classList.contains(
                "modal"
            )
        ) {

            event.target.classList.remove(
                "show"
            );

            if (
                !document.querySelector(
                    ".modal.show"
                )
            ) {

                document.body.classList.remove(
                    "modal-open"
                );
            }
        }

    }
);


/* =========================================================
   ESCAPE KEY
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key !==
            "Escape"
        ) {
            return;
        }

        document
            .querySelectorAll(
                ".modal.show"
            )
            .forEach(modal => {

                modal.classList.remove(
                    "show"
                );

            });

        document.body.classList.remove(
            "modal-open"
        );

    }
);


/* =========================================================
   FOREIGN PAGE SCROLL
   ========================================================= */

function scrollToSection(id) {

    const element =
        document.getElementById(id);

    if (!element) {
        return;
    }

    element.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =========================================================
   UTILITY - DATE
   ========================================================= */

function formatDate(
    dateString
) {

    const date =
        new Date(dateString);

    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return dateString;
    }

    return date.toLocaleDateString(
        "en-IN",
        {
            day:
                "numeric",

            month:
                "short",

            year:
                "numeric"
        }
    );
}


/* =========================================================
   UTILITY - TOAST
   ========================================================= */

function showToast(
    message,
    type = ""
) {

    const container =
        document.getElementById(
            "toastContainer"
        );

    if (!container) {
        return;
    }


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        `toast ${type}`;


    const icon =
        type === "error"
            ? "fa-circle-exclamation"
            : "fa-circle-check";


    toast.innerHTML = `

        <i
            class="fa-solid ${icon}"
        ></i>

        <span>
            ${message}
        </span>

    `;


    container.appendChild(
        toast
    );


    setTimeout(() => {

        toast.style.opacity =
            "0";

        toast.style.transform =
            "translateY(10px)";


        setTimeout(() => {

            toast.remove();

        }, 250);

    }, 3000);
}


/* =========================================================
   BOOKING TAB AUTO ACTIVATION
   ========================================================= */

function activateBookingTab(
    type
) {

    document
        .querySelectorAll(
            ".booking-tabs-large button"
        )
        .forEach(button => {

            const text =
                button.textContent
                    .trim()
                    .toLowerCase();


            const searchText =

                type === "flights"
                    ? "flight"

                : type === "trains"
                    ? "train"

                : type === "buses"
                    ? "bus"

                : type === "hotels"
                    ? "hotel"

                : "activit";


            const match =
                text.includes(
                    searchText
                );


            button.classList.toggle(
                "active",
                match
            );

        });
}


/* =========================================================
   DEFAULT PLANNER DATES
   ========================================================= */

function setDefaultPlannerDates() {

    const startInput =
        document.getElementById(
            "plannerStartDate"
        );

    const endInput =
        document.getElementById(
            "plannerEndDate"
        );

    if (
        !startInput ||
        !endInput
    ) {
        return;
    }


    const today =
        new Date();

    const start =
        new Date(today);

    const end =
        new Date(today);


    end.setDate(
        end.getDate() + 4
    );


    const formatInputDate =
        date => {

            const year =
                date.getFullYear();

            const month =
                String(
                    date.getMonth() + 1
                ).padStart(
                    2,
                    "0"
                );

            const day =
                String(
                    date.getDate()
                ).padStart(
                    2,
                    "0"
                );

            return (
                year +
                "-" +
                month +
                "-" +
                day
            );
        };


    if (!startInput.value) {

        startInput.value =
            formatInputDate(
                start
            );
    }


    if (!endInput.value) {

        endInput.value =
            formatInputDate(
                end
            );
    }
}


/* =========================================================
   GLOBAL PAGE ACCESS
   ========================================================= */

window.navigate =
    navigate;

window.openSearch =
    openSearch;

window.performHeroSearch =
    performHeroSearch;

window.setHeroSearchType =
    setHeroSearchType;

window.setHeroSlide =
    setHeroSlide;

window.openAuth =
    openAuth;

window.showLogin =
    showLogin;

window.showSignup =
    showSignup;

window.changeLoginType =
    changeLoginType;

window.login =
    login;

window.signup =
    signup;

window.calculateAge =
    calculateAge;

window.citizenFields =
    citizenFields;

window.createAccount =
    createAccount;

window.logout =
    logout;

window.toggleSave =
    toggleSave;

window.openDestination =
    openDestination;

window.filterDestinations =
    filterDestinations;

window.openEvent =
    openEvent;

window.registerEvent =
    registerEvent;

window.openBookingType =
    openBookingType;

window.switchBookingTab =
    switchBookingTab;

window.searchBooking =
    searchBooking;

window.startBooking =
    startBooking;

window.completeBooking =
    completeBooking;

window.changeTraveller =
    changeTraveller;

window.plannerNextStep =
    plannerNextStep;

window.plannerPreviousStep =
    plannerPreviousStep;

window.generatePlan =
    generatePlan;

window.saveItinerary =
    saveItinerary;

window.shareItinerary =
    shareItinerary;

window.showAssistanceModal =
    showAssistanceModal;

window.showForeignInfo =
    showForeignInfo;

window.scrollToSection =
    scrollToSection;

window.toggleMobileMenu =
    toggleMobileMenu;

window.toggleLanguageMenu =
    toggleLanguageMenu;

window.openModal =
    openModal;

window.closeModal =
    closeModal;

window.searchSuggestion =
    searchSuggestion;

window.globalSearchHandler =
    globalSearchHandler;

window.switchDashboardTab =
    switchDashboardTab;

window.showToast =
    showToast;