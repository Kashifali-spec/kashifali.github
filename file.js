// Data for cities, places, hotels, and restaurants
        const citiesData = [
            {
                id: 1,
                name: "Islamabad",
                description: "The capital city of Pakistan, known for its greenery, modern architecture, and the iconic Faisal Mosque.",
                image: "https://images.unsplash.com/photo-1589666564455-8c66d8d8dc3f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                famousPlaces: ["Faisal Mosque", "Margalla Hills", "Pakistan Monument", "Lok Virsa Museum"]
            },
            {
                id: 2,
                name: "Lahore",
                description: "The cultural heart of Pakistan, famous for its Mughal architecture, food, and vibrant culture.",
                image: "https://images.unsplash.com/photo-1629203851126-2f8b49fc5c71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                famousPlaces: ["Badshahi Mosque", "Lahore Fort", "Shalimar Gardens", "Food Street"]
            },
            {
                id: 3,
                name: "Karachi",
                description: "The largest city and economic hub of Pakistan, known for its beaches, food, and bustling port.",
                image: "https://images.unsplash.com/photo-1564507004663-b6dfb3e2ede5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                famousPlaces: ["Clifton Beach", "Mazar-e-Quaid", "Port Grand", "Do Darya"]
            },
            {
                id: 4,
                name: "Hunza Valley",
                description: "A mountainous valley in Gilgit-Baltistan, known for its stunning landscapes and hospitable people.",
                image: "https://images.unsplash.com/photo-1585504231225-4c2e2a28b943?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                famousPlaces: ["Attabad Lake", "Baltit Fort", "Rakaposhi Base Camp", "Passu Cones"]
            },
            {
                id: 5,
                name: "Skardu",
                description: "Gateway to the world's highest peaks, including K2, and home to breathtaking lakes and valleys.",
                image: "https://images.unsplash.com/photo-1593693399742-1f1f8e3d8c8a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                famousPlaces: ["Shangrila Resort", "Upper Kachura Lake", "K2 Base Camp", "Deosai Plains"]
            },
            {
                id: 6,
                name: "Murree",
                description: "A popular hill station near Islamabad, famous for its cool climate and scenic beauty.",
                image: "https://images.unsplash.com/photo-1578662991885-8f3d63d5c3d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                famousPlaces: ["Mall Road", "Patriata Chairlift", "Pindi Point", "Bhurban"]
            }
        ];

        const placesData = [
            {
                id: 1,
                name: "Faisal Mosque",
                city: "Islamabad",
                type: "religious",
                description: "The largest mosque in Pakistan and one of the largest in the world, with a unique modern design.",
                image: "https://images.unsplash.com/photo-1604503468807-d66d06e6d358?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                rating: 4.8
            },
            {
                id: 2,
                name: "Badshahi Mosque",
                city: "Lahore",
                type: "historical",
                description: "A magnificent Mughal-era mosque, one of Lahore's most iconic landmarks.",
                image: "https://images.unsplash.com/photo-1564507004663-b6dfb3e2ede5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                rating: 4.9
            },
            {
                id: 3,
                name: "Attabad Lake",
                city: "Hunza Valley",
                type: "natural",
                description: "A stunning turquoise lake formed after a landslide, surrounded by dramatic mountains.",
                image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                rating: 4.9
            },
            {
                id: 4,
                name: "Mazar-e-Quaid",
                city: "Karachi",
                type: "historical",
                description: "The tomb of Muhammad Ali Jinnah, founder of Pakistan, an iconic symbol of the city.",
                image: "https://images.unsplash.com/photo-1589666564455-8c66d8d8dc3f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                rating: 4.7
            },
            {
                id: 5,
                name: "Shangrila Resort",
                city: "Skardu",
                type: "natural",
                description: "A beautiful resort with a heart-shaped lake, often called 'Heaven on Earth'.",
                image: "https://images.unsplash.com/photo-1593693399742-1f1f8e3d8c8a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                rating: 4.6
            },
            {
                id: 6,
                name: "Pakistan Monument",
                city: "Islamabad",
                type: "modern",
                description: "A national monument representing the four provinces and three territories of Pakistan.",
                image: "https://images.unsplash.com/photo-1629203851126-2f8b49fc5c71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                rating: 4.5
            }
        ];

        const hotelsData = [
            {
                id: 1,
                name: "Serena Hotel Islamabad",
                city: "Islamabad",
                price: 150,
                description: "Luxury hotel with beautiful gardens and top-notch amenities in the heart of Islamabad.",
                image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                features: ["WiFi", "Pool", "Spa", "Restaurant", "Gym"],
                rating: 4.7
            },
            {
                id: 2,
                name: "Pearl Continental Lahore",
                city: "Lahore",
                price: 120,
                description: "Five-star hotel offering luxurious accommodations and excellent service in Lahore.",
                image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                features: ["WiFi", "Pool", "Spa", "Bar", "Conference Room"],
                rating: 4.6
            },
            {
                id: 3,
                name: "Avari Towers Karachi",
                city: "Karachi",
                price: 110,
                description: "Iconic hotel in the business district of Karachi with panoramic city views.",
                image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                features: ["WiFi", "Pool", "Gym", "Restaurant", "Airport Shuttle"],
                rating: 4.5
            },
            {
                id: 4,
                name: "Eagle's Nest Hotel",
                city: "Hunza Valley",
                price: 80,
                description: "Mountain-view hotel offering breathtaking panoramas of the Hunza Valley.",
                image: "https://images.unsplash.com/photo-1585504231225-4c2e2a28b943?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                features: ["Mountain View", "Restaurant", "Garden", "Terrace", "Free Parking"],
                rating: 4.8
            }
        ];

        const restaurantsData = [
            {
                id: 1,
                name: "Butt Karahi",
                city: "Lahore",
                price: 20,
                description: "Famous for its delicious karahi and traditional Pakistani cuisine.",
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                features: ["Traditional", "Spicy", "Family Style", "Outdoor Seating"],
                rating: 4.7
            },
            {
                id: 2,
                name: "Kolachi Restaurant",
                city: "Karachi",
                price: 30,
                description: "Seaside restaurant offering fresh seafood with a beautiful ocean view.",
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                features: ["Seafood", "Sea View", "Fine Dining", "Live Music"],
                rating: 4.6
            },
            {
                id: 3,
                name: "Monal Restaurant",
                city: "Islamabad",
                price: 35,
                description: "Upscale restaurant with panoramic views of Islamabad from Margalla Hills.",
                image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                features: ["Panoramic View", "Fine Dining", "International Cuisine", "Romantic"],
                rating: 4.8
            },
            {
                id: 4,
                name: "Cafe de Hunza",
                city: "Hunza Valley",
                price: 15,
                description: "Cozy cafe offering local Hunza dishes and organic apricot products.",
                image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                features: ["Local Cuisine", "Organic", "Mountain View", "Coffee"],
                rating: 4.5
            }
        ];

        // DOM Elements
        const citiesGrid = document.querySelector('.cities-grid');
        const placesContainer = document.querySelector('.places-container');
        const hrContainer = document.querySelector('.hr-container');
        const placeCitySelect = document.getElementById('placeCity');
        const tabButtons = document.querySelectorAll('.tab-btn');
        const hrTabButtons = document.querySelectorAll('.hr-tab-btn');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');
        const bookingModal = document.getElementById('bookingModal');
        const closeModalBtn = document.getElementById('closeModal');
        const bookingForm = document.getElementById('bookingForm');
        const placeForm = document.getElementById('placeForm');

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Load cities
            loadCities();
            
            // Load places
            loadPlaces();
            
            // Load hotels initially
            loadHotels();
            
            // Populate city dropdown in add place form
            populateCityDropdown();
            
            // Setup event listeners
            setupEventListeners();
            
            // Initialize date inputs
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('checkin').min = today;
            document.getElementById('checkout').min = today;
        });

        // Load cities into the grid
        function loadCities() {
            citiesGrid.innerHTML = '';
            
            citiesData.forEach(city => {
                const placesHTML = city.famousPlaces.map(place => 
                    `<span class="place-tag">${place}</span>`
                ).join('');
                
                const cityCard = document.createElement('div');
                cityCard.className = 'city-card';
                cityCard.innerHTML = `
                    <img src="${city.image}" alt="${city.name}" class="city-img">
                    <div class="city-content">
                        <h3>${city.name}</h3>
                        <p>${city.description}</p>
                        <div class="city-places">
                            ${placesHTML}
                        </div>
                    </div>
                `;
                
                citiesGrid.appendChild(cityCard);
            });
        }

        // Load places with filtering
        function loadPlaces(filter = 'all') {
            placesContainer.innerHTML = '';
            
            let filteredPlaces = placesData;
            
            if (filter !== 'all') {
                filteredPlaces = placesData.filter(place => place.type === filter);
            }
            
            filteredPlaces.forEach(place => {
                const placeCard = document.createElement('div');
                placeCard.className = 'place-card';
                placeCard.innerHTML = `
                    <img src="${place.image}" alt="${place.name}" class="place-img">
                    <div class="place-content">
                        <div class="place-meta">
                            <span class="place-city">${place.city}</span>
                            <span class="place-rating">
                                <i class="fas fa-star"></i> ${place.rating}
                            </span>
                        </div>
                        <h3>${place.name}</h3>
                        <p>${place.description}</p>
                    </div>
                `;
                
                placesContainer.appendChild(placeCard);
            });
        }

        // Load hotels or restaurants
        function loadHotels() {
            hrContainer.innerHTML = '';
            
            hotelsData.forEach(hotel => {
                const featuresHTML = hotel.features.map(feature => 
                    `<span class="hr-feature"><i class="fas fa-check"></i> ${feature}</span>`
                ).join('');
                
                const hotelCard = document.createElement('div');
                hotelCard.className = 'hr-card';
                hotelCard.innerHTML = `
                    <img src="${hotel.image}" alt="${hotel.name}" class="hr-img">
                    <div class="hr-content">
                        <h3>${hotel.name}</h3>
                        <p>${hotel.description}</p>
                        <div class="hr-features">
                            ${featuresHTML}
                        </div>
                        <div class="hr-price">$${hotel.price} / night</div>
                        <button class="btn book-btn" data-id="${hotel.id}" data-type="hotel">Book Now</button>
                    </div>
                `;
                
                hrContainer.appendChild(hotelCard);
            });
            
            // Add event listeners to book buttons
            document.querySelectorAll('.book-btn').forEach(btn => {
                btn.addEventListener('click', openBookingModal);
            });
        }

        // Load restaurants
        function loadRestaurants() {
            hrContainer.innerHTML = '';
            
            restaurantsData.forEach(restaurant => {
                const featuresHTML = restaurant.features.map(feature => 
                    `<span class="hr-feature"><i class="fas fa-check"></i> ${feature}</span>`
                ).join('');
                
                const restaurantCard = document.createElement('div');
                restaurantCard.className = 'hr-card';
                restaurantCard.innerHTML = `
                    <img src="${restaurant.image}" alt="${restaurant.name}" class="hr-img">
                    <div class="hr-content">
                        <h3>${restaurant.name}</h3>
                        <p>${restaurant.description}</p>
                        <div class="hr-features">
                            ${featuresHTML}
                        </div>
                        <div class="hr-price">Avg. $${restaurant.price} / person</div>
                        <button class="btn book-btn" data-id="${restaurant.id}" data-type="restaurant">Reserve Table</button>
                    </div>
                `;
                
                hrContainer.appendChild(restaurantCard);
            });
            
            // Add event listeners to book buttons
            document.querySelectorAll('.book-btn').forEach(btn => {
                btn.addEventListener('click', openBookingModal);
            });
        }

        // Populate city dropdown in add place form
        function populateCityDropdown() {
            placeCitySelect.innerHTML = '<option value="">Select a City</option>';
            
            citiesData.forEach(city => {
                const option = document.createElement('option');
                option.value = city.name;
                option.textContent = city.name;
                placeCitySelect.appendChild(option);
            });
        }

        // Setup event listeners
        function setupEventListeners() {
            // Mobile menu toggle
            mobileMenuBtn.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });

            // Close mobile menu when clicking a link
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });

            // Places filter tabs
            tabButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Remove active class from all buttons
                    tabButtons.forEach(b => b.classList.remove('active'));
                    
                    // Add active class to clicked button
                    btn.classList.add('active');
                    
                    // Load places with selected filter
                    const filter = btn.getAttribute('data-filter');
                    loadPlaces(filter);
                });
            });

            // Hotels/Restaurants tabs
            hrTabButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Remove active class from all buttons
                    hrTabButtons.forEach(b => b.classList.remove('active'));
                    
                    // Add active class to clicked button
                    btn.classList.add('active');
                    
                    // Load hotels or restaurants
                    const type = btn.getAttribute('data-type');
                    if (type === 'hotels') {
                        loadHotels();
                    } else {
                        loadRestaurants();
                    }
                });
            });

            // Booking modal close
            closeModalBtn.addEventListener('click', closeBookingModal);
            
            // Close modal when clicking outside
            bookingModal.addEventListener('click', (e) => {
                if (e.target === bookingModal) {
                    closeBookingModal();
                }
            });

            // Booking form submission
            bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form values
                const name = document.getElementById('guestName').value;
                const email = document.getElementById('guestEmail').value;
                
                // Show success message
                alert(`Thank you, ${name}! Your booking has been confirmed. A confirmation email has been sent to ${email}.`);
                
                // Close modal and reset form
                closeBookingModal();
                bookingForm.reset();
            });

            // Add place form submission
            placeForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form values
                const name = document.getElementById('placeName').value;
                const city = document.getElementById('placeCity').value;
                const type = document.getElementById('placeType').value;
                const description = document.getElementById('placeDescription').value;
                const image = document.getElementById('placeImage').value || 'https://images.unsplash.com/photo-1585504231225-4c2e2a28b943?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
                
                // Create new place object
                const newPlace = {
                    id: placesData.length + 1,
                    name: name,
                    city: city,
                    type: type,
                    description: description,
                    image: image,
                    rating: 4.5
                };
                
                // Add to places data
                placesData.push(newPlace);
                
                // Show success message
                alert(`Thank you! "${name}" has been added to our database.`);
                
                // Reset form
                placeForm.reset();
                
                // Reload places to show the new addition
                loadPlaces('all');
                
                // Activate the "All Places" tab
                tabButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.getAttribute('data-filter') === 'all') {
                        btn.classList.add('active');
                    }
                });
            });

            // Update checkout date minimum based on checkin date
            document.getElementById('checkin').addEventListener('change', function() {
                document.getElementById('checkout').min = this.value;
            });
        }

        // Open booking modal
        function openBookingModal(e) {
            const id = parseInt(e.target.getAttribute('data-id'));
            const type = e.target.getAttribute('data-type');
            
            let item;
            if (type === 'hotel') {
                item = hotelsData.find(hotel => hotel.id === id);
            } else {
                item = restaurantsData.find(restaurant => restaurant.id === id);
            }
            
            if (item) {
                // Update modal content
                document.getElementById('hotelName').textContent = item.name;
                document.getElementById('hotelLocation').textContent = `Location: ${item.city}`;
                
                if (type === 'hotel') {
                    document.getElementById('hotelPrice').textContent = `Price per night: $${item.price}`;
                } else {
                    document.getElementById('hotelPrice').textContent = `Average price: $${item.price} per person`;
                }
                
                // Open modal
                bookingModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }

        // Close booking modal
        function closeBookingModal() {
            bookingModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }