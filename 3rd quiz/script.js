const defaultConfig = {
    background_color: "#667eea",
    card_background: "#fffff",
    text_color: "#1e293b",
    primary_action_color: "#667eea",
    secondary_action_color: "#10b981",
    font_family: "Segoe UI",
    font_size: "16px",
    app_titile: "Mighty Quiz",
    welcome_message: "Test your knowledge across multiple categories",
    start_btn_text: "Start Quiz"
};

const quizData = {
    science: {
        easy: [
            {
                question: "What planet is known as the Red Planet?",
                answers: ["Mars", "Venus", "Jupitar", "Saturn"],
                correct: 0,
            },
            {
                question: "What is H2O commonly known as?",
                answers: ["Water", "Hydrogen", "Oxygen", "Carbon"],
                correct: 0
            },
            {
                question: "How many bones are in the human body?",
                answers: ["210", "208", "200", "206"],
                correct: 3
            },
            {
                question: "What is the largest organ in the human body?",
                answers: ["Skin", "Heart", "Brain", "Liver"],
                correct: 0
            },
            {
                question: "What gas do plants absorb from the atmosphere?",
                answers: ["Hydrogen", "Oxygen", "Nitrogen", "Carbon dioxide"],
                correct: 3
            },
            {
                question: "What is the speed of light?",
                answers: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "200,000 km/s"],
                correct: 0
            },
            {
                question: "What is the chemical symbol for gold?",
                answers: ["Ag", "Au", "Fe", "Cu"],
                correct: 1
            },
            {
                question: "How many planets are in our solar system?",
                answers: ["10", "9", "7", "8"],
                correct: 3
            },
            {
                question: "What is the hardest natural substance on Earth?",
                answers: ["Quartz", "Gold", "Iron", "Diamond"],
                correct: 3
            },
            {
                question: "What is the boiling point of water?",
                answers: ["110°C", "90°C", "100°C", "120°C"],
                correct: 2
            },
            // {
            //     question: "How many legs does an insect have?",
            //     answers: ["8", "6", "4", "10"],
            //     correct: 2
            // },
            // {
            //     question: "What do we call the scientist who studies plants?",
            //     answers: ["Zoologist", "Botanist", "Chemist", "Physicist"],
            //     correct: 1
            // },
            // {
            //     question: "Which organ pumps blood around the body?",
            //     answers: ["Lungs", "Brain", "Kidney", "Heart"],
            //     correct: 3
            // },
            // {
            //     question: "What do bees collect from flowers?",
            //     answers: ["Water", "Nectar", "Seeds", "Leaves"],
            //     correct: 1
            // },
            // {
            //     question: "What force pulls objects down to Earth?",
            //     answers: ["Gravity", "Magnetism", "Friction", "Electricity"],
            //     correct: 0
            // },
            // {
            //     question: "Which part of the plant absorbs water from the soil?",
            //     answers: ["Stem", "Roots", "Leaves", "Flowers"],
            //     correct: 1
            // },
            // {
            //     question: "What do we call animals that eat only plants?",
            //     answers: ["Carnivores", "Omnivores", "Herbivores", "Insectivores"],
            //     correct: 2
            // },
            // {
            //     question: "Which part of the plant makes food?",
            //     answers: ["Root", "Stem", "Leaf", "Flower"],
            //     correct: 2
            // },
            // {
            //     question: "What type of energy comes from the Sun?",
            //     answers: ["Solar energy", "Wind energy", "Hydro energy", "Chemical energy"],
            //     correct: 0
            // },
            // {
            //     question: "What do we call the change from liquid to gas?",
            //     answers: ["Freezing", "Melting", "Evaporation", "Condensation"],
            //     correct: 2
            // }
        ],

        medium: [
            { question: "What is the powerhouse of the cell?", answers: ["Mitochondria", "Nucleus", "Ribosome", "Chloroplast"], correct: 0 },
            { question: "What is the most abundant gas in Earth's atmosphere?", answers: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], correct: 0 },
            { question: "What particle in an atom has a negative charge?", answers: ["Electron", "Proton", "Neutron", "Positron"], correct: 0 },
            { question: "What is the study of fungi called?", answers: ["Mycology", "Biology", "Zoology", "Botany"], correct: 0 },
            { question: "What is the formula for photosynthesis?", answers: ["6CO2 + 6H2O → C6H12O6 + 6O2", "CO2 + H2O → CH4", "2H2 + O2 → 2H2O", "C6H12O6 → 6CO2 + 6H2O"], correct: 0 },
            { question: "What type of bond involves sharing electrons?", answers: ["Covalent", "Ionic", "Hydrogen", "Metallic"], correct: 0 },
            { question: "What is the smallest unit of life?", answers: ["Cell", "Atom", "Molecule", "Tissue"], correct: 0 },
            { question: "What element has the atomic number 6?", answers: ["Carbon", "Oxygen", "Nitrogen", "Hydrogen"], correct: 0 },
            { question: "What is the process by which plants lose water?", answers: ["Transpiration", "Evaporation", "Condensation", "Precipitation"], correct: 0 },
            { question: "What organ produces insulin?", answers: ["Pancreas", "Liver", "Kidney", "Stomach"], correct: 0 },
            // { question: "Which part of the cell controls all activities of the cell?", answers: ["Nucleus", "Cytoplasm", "Cell wall", "Mitochondria"], correct: 0 },
            // { question: "Which gas is primarily responsible for global warming?", answers: ["Carbon dioxide", "Helium", "Oxygen", "Neon"], correct: 0 },
            // { question: "Which organelle is known as the 'protein factory' of the cell?", answers: ["Ribosome", "Golgi apparatus", "Endoplasmic reticulum", "Vacuole"], correct: 0 },
            // { question: "What is the name of the process where a cell divides to form two identical cells?", answers: ["Mitosis", "Meiosis", "Fusion", "Regeneration"], correct: 0 },
            // { question: "Which vitamin helps in the absorption of calcium?", answers: ["Vitamin D", "Vitamin C", "Vitamin B12", "Vitamin E"], correct: 0 },
            // { question: "What is the SI unit of energy?", answers: ["Joule", "Newton", "Watt", "Ampere"], correct: 0 },
            // { question: "What is the chemical formula for carbon dioxide?", answers: ["CO2", "CO", "C2O", "C2H6"], correct: 0 },
            // { question: "Which system in the human body is responsible for sending messages through nerves?", answers: ["Nervous system", "Respiratory system", "Skeletal system", "Digestive system"], correct: 0 },
            // { question: "What is the process where solid turns directly into gas?", answers: ["Sublimation", "Condensation", "Freezing", "Precipitation"], correct: 0 },
            // { question: "Animals that cannot regulate their body temperature internally are called what?", answers: ["Cold-blooded", "Warm-blooded", "Herbivores", "Producers"], correct: 0 }
        ],

        hard: [
            { question: "What is the Heisenberg Uncertainty Principle?", answers: ["Position and momentum cannot both be precisely known", "Energy is quantized", "Matter and energy are equivalent", "Entropy always increases"], correct: 0 },
            { question: "What is Avogadro's number?", answers: ["3.14 × 10²³", "6.022 × 10²³", "9.81 × 10²³", "1.23 × 10²³"], correct: 1 },
            { question: "What is the Krebs cycle also known as?", answers: ["Calvin cycle", "Citric acid cycle", "Glycolysis", "Electron transport chain"], correct: 1 },
            { question: "What is the half-life of Carbon-14?", answers: ["10,000 years", "1,000 years", "50,000 years", "5,730 years"], correct: 3 },
            { question: "What phenomenon explains the bending of light?", answers: ["Refraction", "Reflection", "Diffraction", "Dispersion"], correct: 0 },
            { question: "What is the unit of electrical resistance?", answers: ["Ampere", "Volt", "Ohm", "Watt"], correct: 2 },
            { question: "What is the first law of thermodynamics?", answers: ["Objects in motion stay in motion", "Entropy increases", "For every action there is a reaction", "Energy cannot be created or destroyed"], correct: 3 },
            { question: "What is DNA polymerase?", answers: ["A cellular organelle", "A protein structure", "A type of RNA", "An enzyme that synthesizes DNA"], correct: 3 },
            { question: "What is the Schwarzschild radius?", answers: ["The distance to the nearest star", "The radius of a black hole's event horizon", "The size of an atom", "The wavelength of light"], correct: 1 },
            { question: "What particle mediates the electromagnetic force?", answers: ["Photon", "Gluon", "W boson", "Graviton"], correct: 0 },
            // {
            //     question: "Which organelle is responsible for packaging and transporting proteins?",
            //     answers: ["Mitochondria", "Nucleus", "Golgi apparatus", "Lysosome"],
            //     correct: 2
            // },
            // {
            //     question: "What do we call the process of converting sugar into energy inside cells?",
            //     answers: ["Fermentation", "Transpiration", "Photosynthesis", "Cellular respiration"],
            //     correct: 3
            // },
            // {
            //     question: "What is the main function of white blood cells?",
            //     answers: ["Fight infections", "Carry oxygen", "Break down fats", "Clot blood"],
            //     correct: 0
            // },
            // {
            //     question: "What type of heat transfer occurs through direct contact?",
            //     answers: ["Radiation", "Convection", "Conduction", "Emission"],
            //     correct: 2
            // },
            // {
            //     question: "Which part of the brain controls balance and coordination?",
            //     answers: ["Cerebellum", "Medulla", "Hypothalamus", "Cerebrum"],
            //     correct: 0
            // },
            // {
            //     question: "What is the process by which clouds form from water vapor?",
            //     answers: ["Sublimation", "Precipitation", "Evaporation", "Condensation"],
            //     correct: 3
            // },
            // {
            //     question: "What is the basic unit of all chemical elements?",
            //     answers: ["Molecule", "Atom", "Ion", "Compound"],
            //     correct: 1
            // },
            // {
            //     question: "Which metal is liquid at room temperature?",
            //     answers: ["Sodium", "Lead", "Mercury", "Aluminum"],
            //     correct: 2
            // },
            // {
            //     question: "What do we call the force that opposes motion between two surfaces?",
            //     answers: ["Gravity", "Tension", "Friction", "Pressure"],
            //     correct: 2
            // },
            // {
            //     question: "What gas is essential for the process of combustion?",
            //     answers: ["Hydrogen", "Oxygen", "Nitrogen", "Carbon dioxide"],
            //     correct: 1
            // }

        ]
    },
    geography: {
        easy: [
            { question: "What is the capital of France?", answers: ["Madrid", "London", "Berlin", "Paris"], correct: 3 },
            { question: "What is the largest ocean on Earth?", answers: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
            { question: "What is the longest river in the world?", answers: ["Nile", "Amazon", "Yangtze", "Mississippi"], correct: 0 },
            { question: "How many continents are there?", answers: ["6", "7", "5", "8"], correct: 1 },
            { question: "What is the largest country by area?", answers: ["China", "Canada", "Russia", "USA"], correct: 2 },
            { question: "What is the smallest country in the world?", answers: ["Vatican City", "Monaco", "San Marino", "Liechtenstein"], correct: 0 },
            { question: "What desert is the largest in the world?", answers: ["Arabian", "Sahara", "Gobi", "Kalahari"], correct: 1 },
            { question: "What mountain range is Mount Everest in?", answers: ["Himalayas", "Andes", "Alps", "Rockies"], correct: 0 },
            { question: "What country has the most natural lakes?", answers: ["Russia", "USA", "Canada", "Brazil"], correct: 2 },
            { question: "What is the capital of Australia?", answers: ["Brisbane", "Sydney", "Melbourne", "Canberra"], correct: 3 },
            // {
            //     question: "Which country is known as the Land of the Rising Sun?",
            //     answers: ["China", "South Korea", "Japan", "Thailand"],
            //     correct: 2
            // },
            // {
            //     question: "Which continent is the Sahara Desert located on?",
            //     answers: ["Asia", "South America", "Australia", "Africa"],
            //     correct: 3
            // },
            // {
            //     question: "What is the capital of Italy?",
            //     answers: ["Rome", "Venice", "Milan", "Florence"],
            //     correct: 0
            // },
            // {
            //     question: "Which river flows through the city of London?",
            //     answers: ["Seine", "Thames", "Danube", "Rhine"],
            //     correct: 1
            // },
            // {
            //     question: "Which country does the Andes Mountains mostly run through?",
            //     answers: ["Peru", "Chile", "Argentina", "Colombia"],
            //     correct: 1
            // },
            // {
            //     question: "Which island is the largest in the world?",
            //     answers: ["Greenland", "New Guinea", "Borneo", "Madagascar"],
            //     correct: 0
            // },
            // {
            //     question: "Which ocean is the Bermuda Triangle located in?",
            //     answers: ["Pacific Ocean", "Indian Ocean", "Atlantic Ocean", "Arctic Ocean"],
            //     correct: 2
            // },
            // {
            //     question: "What is the capital city of Egypt?",
            //     answers: ["Alexandria", "Cairo", "Luxor", "Giza"],
            //     correct: 1
            // },
            // {
            //     question: "Which country does the Great Barrier Reef belong to?",
            //     answers: ["Fiji", "Philippines", "Indonesia", "Australia"],
            //     correct: 3
            // },
            // {
            //     question: "Which U.S. state is the largest by area?",
            //     answers: ["Texas", "California", "Alaska", "Montana"],
            //     correct: 2
            // }
        ],
        medium: [
            { question: "What is the capital of Kazakhstan?", answers: ["Almaty", "Astana", "Bishkek", "Tashkent"], correct: 1 },
            { question: "What strait separates Europe and Africa?", answers: ["Strait of Gibraltar", "Bosporus", "Bering Strait", "Strait of Hormuz"], correct: 0 },
            { question: "What is the deepest point in the ocean?", answers: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Tonga Trench"], correct: 2 },
            { question: "What country has the most UNESCO World Heritage Sites?", answers: ["France", "China", "Spain", "Italy"], correct: 3 },
            { question: "What is the largest island in the Mediterranean?", answers: ["Cyprus", "Sardinia", "Sicily", "Crete"], correct: 2 },
            { question: "What African country was formerly known as Abyssinia?", answers: ["Eritrea", "Somalia", "Sudan", "Ethiopia"], correct: 3 },
            { question: "What is the capital of Mongolia?", answers: ["Astana", "Ulaanbaatar", "Bishkek", "Almaty"], correct: 1 },
            { question: "What sea is between Italy and the Balkans?", answers: ["Adriatic", "Aegean", "Ionian", "Tyrrhenian"], correct: 0 },
            { question: "What is the highest capital city in the world?", answers: ["Quito", "La Paz", "Bogotá", "Kathmandu"], correct: 1 },
            { question: "What river flows through Baghdad?", answers: ["Tigris", "Euphrates", "Nile", "Jordan"], correct: 1 },
            // { question: "Which country is known as the Land of the Rising Sun?", answers: ["China", "South Korea", "Japan", "Thailand"], correct: 2 },
            // { question: "Which desert is located in northern China and southern Mongolia?", answers: ["Gobi", "Sahara", "Kalahari", "Atacama"], correct: 0 },
            // { question: "What is the capital of Canada?", answers: ["Toronto", "Vancouver", "Montreal", "Ottawa"], correct: 3 },
            // { question: "Which river flows through Paris?", answers: ["Danube", "Seine", "Thames", "Rhine"], correct: 1 },
            // { question: "Which mountain range is in western North America?", answers: ["Rockies", "Andes", "Alps", "Himalayas"], correct: 0 },
            // { question: "Which country has the largest population in Africa?", answers: ["Kenya", "Egypt", "South Africa", "Nigeria"], correct: 3 },
            // { question: "What ocean lies east of Africa?", answers: ["Atlantic", "Pacific", "Indian", "Arctic"], correct: 2 },
            // { question: "Which island country is south of India?", answers: ["Sri Lanka", "Maldives", "Indonesia", "Japan"], correct: 0 },
            // { question: "Which U.S. state is known as the Sunshine State?", answers: ["California", "Florida", "Texas", "Arizona"], correct: 1 },
            // { question: "What is the longest river in Asia?", answers: ["Mekong", "Ganges", "Yangtze", "Lena"], correct: 2 }
        ],
        hard: [
            { question: "What is the only country that borders both the Atlantic and Indian Oceans?", answers: ["South Africa", "Morocco", "Somalia", "Egypt"], correct: 0 },
            { question: "What is the world's newest country (as of 2011)?", answers: ["South Sudan", "Kosovo", "East Timor", "Montenegro"], correct: 0 },
            { question: "What is the most linguistically diverse country?", answers: ["Nigeria", "Indonesia", "India", "Papua New Guinea"], correct: 3 },
            { question: "What countries make up the Benelux?", answers: ["Belarus, Netherlands, Luxembourg", "Belgium, Netherlands, Liechtenstein", "Belgium, Netherlands, Luxembourg", "Belgium, Norway, Luxembourg"], correct: 2 },
            { question: "What is the Tropic of Capricorn's latitude?", answers: ["23.5°N", "23.5°S", "66.5°S", "66.5°N"], correct: 1 },
            { question: "What percentage of Earth's surface is water?", answers: ["80%", "65%", "71%", "60%"], correct: 2 },
            { question: "What is the most densely populated country?", answers: ["Singapore", "Monaco", "Vatican City", "Malta"], correct: 1 },
            { question: "What is the Prime Meridian's longitude?", answers: ["Philippines180°", "90°", "0°", "45°"], correct: 2 },
            { question: "What country has the longest coastline?", answers: ["Australia", "Indonesia", "Russia", "Canada"], correct: 3 },
            { question: "What is the largest landlocked country?", answers: ["Kazakhstan", "Mongolia", "Chad", "Niger"], correct: 0 },
            // { question: "Which country has the most time zones?", answers: ["USA", "Russia", "France", "China"], correct: 2 },
            // { question: "Which African country was formerly known as Zaire?", answers: ["Angola", "Democratic Republic of the Congo", "Gabon", "Cameroon"], correct: 1 },
            // { question: "Which city is known as the 'City of Canals'?", answers: ["Bangkok", "Amsterdam", "Venice", "St. Petersburg"], correct: 2 },
            // { question: "Which river is the longest in Europe?", answers: ["Seine", "Danube", "Rhine", "Volga"], correct: 3 },
            // { question: "What country is home to the world’s highest waterfall, Angel Falls?", answers: ["Venezuela", "Brazil", "Argentina", "Colombia"], correct: 0 },
            // { question: "Which desert is the coldest in the world?", answers: ["Gobi", "Antarctic Desert", "Sahara", "Karakum"], correct: 1 },
            // { question: "Which mountain is the tallest in Africa?", answers: ["Mount Kenya", "Kilimanjaro", "Atlas", "Ruwenzori"], correct: 1 },
            // { question: "Which strait separates Russia and the United States?", answers: ["Magellan Strait", "Bosporus", "Strait of Gibraltar", "Bering Strait"], correct: 3 },
            // { question: "Which country has the highest number of volcanoes?", answers: ["USA", "Japan", "Indonesia", "Philippines"], correct: 2 },
            // { question: "Which ocean is the smallest by surface area?", answers: ["Atlantic", "Southern", "Indian", "Arctic"], correct: 3 }
        ]
    },
    history: {
        easy: [
            { question: "Who was the first President of the United States?", answers: ["George Washington", "Thomas Jefferson", "John Adams", "Benjamin Franklin"], correct: 0 },
            { question: "What year did World War II end?", answers: ["1943", "1944", "1946", "1945"], correct: 3 },
            { question: "Who painted the Mona Lisa?", answers: ["Raphael", "Michelangelo", "Leonardo da Vinci", "Donatello"], correct: 2 },
            { question: "What ancient wonder is still standing?", answers: ["Hanging Gardens", "Colossus of Rhodes", "Great Pyramid of Giza", "Lighthouse of Alexandria"], correct: 2 },
            { question: "Who discovered America in 1492?", answers: ["Marco Polo", "Amerigo Vespucci", "Leif Erikson", "Christopher Columbus"], correct: 3 },
            { question: "What year did the Titanic sink?", answers: ["1915", "1910", "1912", "1920"], correct: 2 },
            { question: "Who was the first person to walk on the moon?", answers: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"], correct: 1 },
            { question: "What empire built Machu Picchu?", answers: ["Inca", "Aztec", "Maya", "Olmec"], correct: 0 },
            { question: "Who wrote Romeo and Juliet?", answers: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], correct: 1 },
            { question: "What year did the Berlin Wall fall?", answers: ["1989", "1990", "1988", "1991"], correct: 0 },
            // { question: "Who was the first emperor of Rome?", answers: ["Julius Caesar", "Augustus", "Nero", "Caligula"], correct: 1 },
            // { question: "Which war was fought between the North and South regions in the United States?", answers: ["World War I", "Civil War", "Revolutionary War", "Vietnam War"], correct: 1 },
            // { question: "Who invented the printing press?", answers: ["Leonardo da Vinci", "Johannes Gutenberg", "Isaac Newton", "Galileo Galilei"], correct: 1 },
            // { question: "Which civilization built the pyramids of Egypt?", answers: ["Romans", "Egyptians", "Greeks", "Persians"], correct: 1 },
            // { question: "Who was the famous British queen known as the 'Virgin Queen'?", answers: ["Elizabeth I", "Victoria", "Mary I", "Anne"], correct: 0 },
            // { question: "What year did the American Declaration of Independence occur?", answers: ["1750", "1789", "1800", "1776"], correct: 3 },
            // { question: "Who led the Mongol Empire to become the largest contiguous empire?", answers: ["Kublai Khan", "Genghis Khan", "Tamerlane", "Attila the Hun"], correct: 1 },
            // { question: "Which country did Napoleon Bonaparte rule?", answers: ["Italy", "France", "Spain", "Germany"], correct: 1 },
            // { question: "What was the name of the ship that carried the Pilgrims to America in 1620?", answers: ["Mayflower", "Santa Maria", "Endeavour", "Beagle"], correct: 0 },
            // { question: "Who was known as the 'Iron Lady'?", answers: ["Indira Gandhi", "Margaret Thatcher", "Angela Merkel", "Golda Meir"], correct: 1 }
        ],
        medium: [
            { question: "Who was the first Emperor of Rome?", answers: ["Julius Caesar", "Augustus", "Nero", "Caligula"], correct: 1 },
            { question: "What year did the French Revolution begin?", answers: ["1765", "1776", "1800", "1789"], correct: 3 },
            { question: "Who wrote The Communist Manifesto?", answers: ["Vladimir Lenin", "Karl Marx and Friedrich Engels", "Joseph Stalin", "Leon Trotsky"], correct: 1 },
            { question: "What was the first capital of the United States?", answers: ["Washington D.C.", "Philadelphia", "New York City", "Boston"], correct: 2 },
            { question: "Who was the longest-reigning British monarch before Elizabeth II?", answers: ["Henry VIII", "George III", "Queen Victoria", "Elizabeth I"], correct: 2 },
            { question: "What year did India gain independence?", answers: ["1947", "1945", "1950", "1942"], correct: 0 },
            { question: "Who led the Mongol Empire?", answers: ["Tamerlane", "Kublai Khan", "Attila the Hun", "Genghis Khan"], correct: 3 },
            { question: "What was the Black Death?", answers: ["A volcanic eruption", "Bubonic plague pandemic", "A war", "A famine"], correct: 1 },
            { question: "Who was the first female Prime Minister of the UK?", answers: ["Indira Gandhi", "Theresa May", "Margaret Thatcher", "Golda Meir"], correct: 2 },
            { question: "What year did the Cold War end?", answers: ["1989", "1991", "1990", "1992"], correct: 1 },
            // { question: "Who was the first President of independent Kenya?", answers: ["Uhuru Kenyatta", "Jomo Kenyatta", "Daniel arap Moi", "Kofi Annan"], correct: 1 },
            // { question: "Which empire was ruled by Suleiman the Magnificent?", answers: ["Persian Empire", "Mughal Empire", "Roman Empire", "Ottoman Empire"], correct: 3 },
            // { question: "What year did the Russian Revolution take place?", answers: ["1922", "1905", "1917", "1914"], correct: 2 },
            // { question: "Who was the famous Carthaginian general during the Second Punic War?", answers: ["Scipio Africanus", "Hannibal", "Julius Caesar", "Pompey"], correct: 1 },
            // { question: "Which wall divided East and West Berlin?", answers: ["Berlin Wall", "Great Wall of China", "Hadrian's Wall", "Western Wall"], correct: 0 },
            // { question: "Who was the first female ruler of Egypt?", answers: ["Cleopatra VII", "Hatshepsut", "Nefertiti", "Sobekneferu"], correct: 1 },
            // { question: "In which year did the United Nations officially form?", answers: ["1945", "1939", "1950", "1948"], correct: 0 },
            // { question: "Who led the civil rights movement in the United States during the 1960s?", answers: ["Malcolm X", "Martin Luther King Jr.", "Rosa Parks", "Frederick Douglass"], correct: 1 },
            // { question: "Which civilization is known for creating cuneiform writing?", answers: ["Egyptians", "Sumerians", "Romans", "Greeks"], correct: 1 },
            // { question: "Who was the first emperor of China?", answers: ["Qin Shi Huang", "Han Wudi", "Tang Taizong", "Emperor Wu Zetian"], correct: 0 }
        ],
        hard: [
            { question: "What was the Treaty of Westphalia (1648)?", answers: ["Ended the Thirty Years' War", "Ended WWI", "Created the UN", "Divided Poland"], correct: 0 },
            { question: "Who was the last Byzantine Emperor?", answers: ["Constantine XI", "Justinian I", "Basil II", "Alexios I"], correct: 0 },
            { question: "What year was the Battle of Hastings?", answers: ["1066", "1066", "1215", "1415"], correct: 0 },
            { question: "What was the Meiji Restoration?", answers: ["Japanese modernization", "Chinese revolution", "Korean independence", "Vietnamese unification"], correct: 0 },
            { question: "Who wrote The Prince?", answers: ["Niccolò Machiavelli", "Thomas Hobbes", "John Locke", "Jean-Jacques Rousseau"], correct: 0 },
            { question: "What was the Silk Road?", answers: ["Ancient trade route", "A Chinese wall", "A type of fabric", "A sea route"], correct: 0 },
            { question: "What dynasty built the Forbidden City?", answers: ["Ming", "Qing", "Han", "Tang"], correct: 0 },
            { question: "What was the Hundred Years' War about?", answers: ["English-French succession dispute", "German unification", "Italian city-states", "Spanish conquest"], correct: 0 },
            { question: "Who was the first Caliph of Islam?", answers: ["Abu Bakr", "Umar", "Uthman", "Ali"], correct: 0 },
            { question: "What caused the Bronze Age collapse?", answers: ["Multiple factors (disputed)", "Single invasion", "Climate change only", "Disease"], correct: 0 },
            // { question: "Who was the founder of the Ottoman Empire?", answers: ["Suleiman the Magnificent", "Osman I", "Mehmed II", "Selim I"], correct: 1 },
            // { question: "What was the main purpose of the Council of Trent?", answers: ["Reform the Catholic Church", "End the Thirty Years' War", "Establish the Inquisition", "Found the Jesuit Order"], correct: 0 },
            // { question: "Which treaty ended the War of Spanish Succession?", answers: ["Treaty of Paris", "Treaty of Utrecht", "Treaty of Versailles", "Treaty of Ghent"], correct: 1 },
            // { question: "Who was the famous female pharaoh of the 18th Dynasty in Egypt?", answers: ["Nefertiti", "Hatshepsut", "Cleopatra VII", "Merneith"], correct: 1 },
            // { question: "What empire was ruled by Cyrus the Great?", answers: ["Roman Empire", "Persian Empire", "Macedonian Empire", "Ottoman Empire"], correct: 1 },
            // { question: "Which document limited the powers of the English monarch in 1215?", answers: ["Magna Carta", "English Bill of Rights", "Petition of Right", "Act of Settlement"], correct: 0 },
            // { question: "Who led the Haitian Revolution?", answers: ["Toussaint Louverture", "Jean-Jacques Dessalines", "Simon Bolivar", "Napoleon Bonaparte"], correct: 0 },
            // { question: "Which war was fought between the French and the British in North America (1754–1763)?", answers: ["American Revolutionary War", "French and Indian War", "Seven Years' War", "War of 1812"], correct: 1 },
            // { question: "What was the Edict of Nantes (1598)?", answers: ["Granted religious freedom to Huguenots", "Ended the Thirty Years' War", "Established the French monarchy", "Created the Estates General"], correct: 0 },
            // { question: "Who was the founder of the Mughal Empire in India?", answers: ["Akbar", "Babur", "Shah Jahan", "Aurangzeb"], correct: 1 }
        ]
    },
    currentAffairs: {
        easy: [
            { question: "What organization awards the Nobel Prize?", answers: ["Nobel Foundation", "United Nations", "European Union", "World Bank"], correct: 0 },
            { question: "What does UN stand for?", answers: ["United Nations", "Universal Network", "Union of Nations", "United Network"], correct: 0 },
            { question: "What is the currency of Japan?", answers: ["Yen", "Yuan", "Won", "Rupee"], correct: 0 },
            { question: "What does COVID-19 stand for?", answers: ["Coronavirus Disease 2019", "Corona Virus Infection Disease", "Corona Outbreak Virus", "Coronary Viral Disease"], correct: 0 },
            { question: "What is the largest social media platform?", answers: ["Facebook", "Instagram", "Twitter", "TikTok"], correct: 0 },
            { question: "What does WHO stand for?", answers: ["World Health Organization", "World Human Organization", "World Help Organization", "Worldwide Health Office"], correct: 0 },
            { question: "What is the most populous country?", answers: ["India", "China", "USA", "Indonesia"], correct: 0 },
            { question: "What year did Brexit officially happen?", answers: ["2020", "2019", "2021", "2018"], correct: 0 },
            { question: "What company owns WhatsApp?", answers: ["Meta", "Google", "Microsoft", "Apple"], correct: 0 },
            { question: "What is the world's reserve currency?", answers: ["US Dollar", "Euro", "British Pound", "Japanese Yen"], correct: 0 }
        ],
        medium: [
            { question: "What are the BRICS countries?", answers: ["Brazil, Russia, India, China, South Africa", "Belgium, Russia, Italy, Canada, Spain", "Brazil, Romania, Indonesia, China, Singapore", "Britain, Russia, India, Chile, Sweden"], correct: 0 },
            { question: "What is the Paris Agreement about?", answers: ["Climate change", "Trade", "Human rights", "Nuclear weapons"], correct: 0 },
            { question: "What does GDP stand for?", answers: ["Gross Domestic Product", "Global Development Program", "General Domestic Production", "Gross Development Product"], correct: 0 },
            { question: "What organization regulates international trade?", answers: ["WTO", "IMF", "World Bank", "UN"], correct: 0 },
            { question: "What is cryptocurrency?", answers: ["Digital currency", "Foreign currency", "Stock market", "Gold standard"], correct: 0 },
            { question: "What does NATO stand for?", answers: ["North Atlantic Treaty Organization", "National Atlantic Trade Organization", "North American Treaty Office", "Nordic Atlantic Treaty Organization"], correct: 0 },
            { question: "What is the Kyoto Protocol?", answers: ["Climate agreement", "Trade agreement", "Peace treaty", "Space treaty"], correct: 0 },
            { question: "What is the G7?", answers: ["Group of seven developed nations", "Seven tech companies", "Environmental group", "Trade bloc"], correct: 0 },
            { question: "What does IMF stand for?", answers: ["International Monetary Fund", "International Money Foundation", "International Market Fund", "International Manufacturing Forum"], correct: 0 },
            { question: "What is the Eurozone?", answers: ["EU countries using the Euro", "European trade zone", "Eastern European countries", "All EU countries"], correct: 0 }
        ],
        hard: [
            { question: "What is quantitative easing?", answers: ["Central bank monetary policy", "Tax policy", "Trade policy", "Banking regulation"], correct: 0 },
            { question: "What is the Belt and Road Initiative?", answers: ["Chinese infrastructure project", "European trade route", "American development plan", "African modernization"], correct: 0 },
            { question: "What are SDGs?", answers: ["Sustainable Development Goals", "Strategic Development Goals", "Social Development Goals", "Standard Development Guidelines"], correct: 0 },
            { question: "What is the Schengen Area?", answers: ["European passport-free zone", "Trade agreement", "Military alliance", "Currency union"], correct: 0 },
            { question: "What is the TPP?", answers: ["Trans-Pacific Partnership", "Total Peace Plan", "Trade Protection Policy", "Technology Partnership Program"], correct: 0 },
            { question: "What does OPEC control?", answers: ["Oil production", "Gold prices", "Food supply", "Technology standards"], correct: 0 },
            { question: "What is the Basel Accords?", answers: ["Banking regulations", "Climate agreement", "Trade rules", "Human rights treaty"], correct: 0 },
            { question: "What is the Gini coefficient?", answers: ["Income inequality measure", "GDP measure", "Population density", "Trade balance"], correct: 0 },
            { question: "What is the IPCC?", answers: ["Climate science panel", "Trade organization", "Political committee", "Economic forum"], correct: 0 },
            { question: "What is the NPT?", answers: ["Nuclear Non-Proliferation Treaty", "National Peace Treaty", "New Partnership Treaty", "Nordic Partnership Treaty"], correct: 0 }
        ]
    },
    technology: {
        easy: [
            { question: "What does CPU stand for?", answers: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Computer Program Unit"], correct: 0 },
            { question: "What company created the iPhone?", answers: ["Apple", "Samsung", "Google", "Microsoft"], correct: 0 },
            { question: "What does WWW stand for?", answers: ["World Wide Web", "World Wide Website", "Wireless Wide Web", "World Web Way"], correct: 0 },
            { question: "What is RAM?", answers: ["Random Access Memory", "Read Access Memory", "Rapid Access Memory", "Random Active Memory"], correct: 0 },
            { question: "What year was Google founded?", answers: ["1998", "1995", "2000", "1990"], correct: 0 },
            { question: "What does USB stand for?", answers: ["Universal Serial Bus", "Universal System Bus", "United Serial Bus", "Universal Storage Bus"], correct: 0 },
            { question: "What is the most popular programming language?", answers: ["JavaScript", "Python", "Java", "C++"], correct: 0 },
            { question: "What company owns Android?", answers: ["Google", "Apple", "Microsoft", "Samsung"], correct: 0 },
            { question: "What does HTML stand for?", answers: ["HyperText Markup Language", "High Tech Modern Language", "HyperText Modern Language", "High Transfer Markup Language"], correct: 0 },
            { question: "What is cloud computing?", answers: ["Internet-based computing", "Weather prediction", "Wireless computing", "Satellite computing"], correct: 0 }
        ],
        medium: [
            { question: "What is blockchain?", answers: ["Distributed ledger technology", "Cloud storage", "Encryption method", "Programming language"], correct: 0 },
            { question: "What does API stand for?", answers: ["Application Programming Interface", "Advanced Programming Interface", "Application Process Interface", "Advanced Process Integration"], correct: 0 },
            { question: "What is machine learning?", answers: ["AI that learns from data", "Computer assembly", "Network protocol", "Programming method"], correct: 0 },
            { question: "What is quantum computing?", answers: ["Computing using quantum mechanics", "Very fast computing", "Cloud computing", "Supercomputing"], correct: 0 },
            { question: "What does IoT stand for?", answers: ["Internet of Things", "Internet of Technology", "Integration of Things", "Interface of Technology"], correct: 0 },
            { question: "What is open source software?", answers: ["Freely available source code", "Paid software", "Closed software", "Beta software"], correct: 0 },
            { question: "What is a VPN?", answers: ["Virtual Private Network", "Very Private Network", "Virtual Public Network", "Visual Private Network"], correct: 0 },
            { question: "What does SSD stand for?", answers: ["Solid State Drive", "Super Speed Drive", "Standard Storage Drive", "Solid Storage Device"], correct: 0 },
            { question: "What is cryptocurrency mining?", answers: ["Validating blockchain transactions", "Creating digital coins", "Trading currency", "Storing currency"], correct: 0 },
            { question: "What is 5G?", answers: ["Fifth generation cellular", "Five gigabytes", "Five gigahertz", "Fast connection"], correct: 0 }
        ],
        hard: [
            { question: "What is the Byzantine Generals Problem?", answers: ["Distributed consensus challenge", "Network security issue", "Hardware failure", "Software bug"], correct: 0 },
            { question: "What is a Turing machine?", answers: ["Theoretical computation model", "AI system", "Computer brand", "Programming language"], correct: 0 },
            { question: "What is the CAP theorem?", answers: ["Distributed systems constraint", "Network protocol", "Database rule", "Security principle"], correct: 0 },
            { question: "What is quantum entanglement in computing?", answers: ["Quantum state correlation", "Data encryption", "Network protocol", "Processing speed"], correct: 0 },
            { question: "What is the halting problem?", answers: ["Undecidable computation problem", "Computer crash issue", "Network failure", "Software bug"], correct: 0 },
            { question: "What is homomorphic encryption?", answers: ["Computing on encrypted data", "Strong encryption", "Fast encryption", "Weak encryption"], correct: 0 },
            { question: "What is the P vs NP problem?", answers: ["Computational complexity question", "Programming language", "Network protocol", "Algorithm type"], correct: 0 },
            { question: "What is a zero-knowledge proof?", answers: ["Proving without revealing info", "Empty database", "No encryption", "Basic authentication"], correct: 0 },
            { question: "What is the Actor model?", answers: ["Concurrent computation model", "AI system", "Network architecture", "Database design"], correct: 0 },
            { question: "What is eventual consistency?", answers: ["Distributed data synchronization", "Database backup", "Network reliability", "Error correction"], correct: 0 }
        ]
    },
    art: {
        easy: [
            {
                question: "Who painted the Mona Lisa?",
                answers: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Claude Monet"],
                correct: 1
            },
            {
                question: "What do we call a painting made with water-based colors?",
                answers: ["Acrylic", "Oil painting", "Watercolor", "Sketch"],
                correct: 2
            },
            {
                question: "Which tool is used for drawing?",
                answers: ["Brush", "Pencil", "Roller", "Chisel"],
                correct: 1
            },
            {
                question: "Which artist is famous for painting ‘Starry Night’?",
                answers: ["Van Gogh", "Michelangelo", "Da Vinci", "Rembrandt"],
                correct: 0
            },
            {
                question: "What is the art of cutting and shaping wood, stone, or metal?",
                answers: ["Calligraphy", "Drawing", "Printing", "Sculpture"],
                correct: 3
            },
            {
                question: "Primary colors include red, blue, and ______?",
                answers: ["Green", "Black", "Yellow", "Purple"],
                correct: 2
            },
            {
                question: "What do we call a quick drawing without details?",
                answers: ["Portrait", "Mural", "Canvas", "Sketch"],
                correct: 3
            },
            {
                question: "Which surface is commonly used for painting?",
                answers: ["Canvas", "Glass", "Plastic", "Metal"],
                correct: 0
            },
            {
                question: "Who painted the ‘Last Supper’?",
                answers: ["Picasso", "Monet", "Da Vinci", "Van Gogh"],
                correct: 2
            },
            {
                question: "What is a portrait?",
                answers: ["A picture of a place", "A picture of animals", "A picture of food", "A picture of a person"],
                correct: 3
            }
        ],
        medium: [
            {
                question: "Who painted the famous artwork 'The Persistence of Memory'?",
                answers: ["Salvador Dalí", "Edvard Munch", "Pablo Picasso", "Claude Monet"],
                correct: 0
            },
            {
                question: "What do we call a painting made directly on a wall or ceiling?",
                answers: ["Mosaic", "Mural", "Portrait", "Etching"],
                correct: 1
            },
            {
                question: "Which art movement is Claude Monet associated with?",
                answers: ["Surrealism", "Cubism", "Impressionism", "Realism"],
                correct: 2
            },
            {
                question: "What is the term for a painting made with thick layers of paint?",
                answers: ["Impasto", "Fresco", "Gouache", "Hatching"],
                correct: 0
            },
            {
                question: "In color theory, what do we call colors opposite each other on the color wheel?",
                answers: ["Analogous colors", "Neutral colors", "Split colors", "Complementary colors"],
                correct: 3
            },
            {
                question: "Which artist is famous for the Blue and Rose Periods?",
                answers: ["Van Gogh", "Goya", "Monet", "Pablo Picasso"],
                correct: 3
            },
            {
                question: "What is the art technique of shading using closely spaced parallel lines?",
                answers: ["Blending", "Stippling", "Hatching", "Cross-fade"],
                correct: 2
            },
            {
                question: "Which sculpture is Michelangelo famous for?",
                answers: ["The Thinker", "David", "Venus de Milo", "The Kiss"],
                correct: 1
            },
            {
                question: "What material is traditionally used in stained-glass art?",
                answers: ["Colored glass pieces", "Painted plastic", "Dyed cloth", "Polished stones"],
                correct: 0
            },
            {
                question: "Which painting technique uses hot wax mixed with pigments?",
                answers: ["Tempera", "Fresco", "Encaustic", "Acrylic"],
                correct: 2
            }

        ],
        hard: [
            {
                question: "Which famous painting was stolen in 1911, leading to a worldwide investigation?",
                answers: ["The Starry Night", "The Scream", "The Mona Lisa", "Girl with a Pearl Earring"],
                correct: 2
            },
            {
                question: "What is the name of the prehistoric cave paintings located in France?",
                answers: ["Altamira", "Lascaux", "Chauvet", "Cosquer"],
                correct: 1
            },
            {
                question: "Which artist is known for creating art entirely from dots placed by hand using ink?",
                answers: ["Georges Seurat", "Yayoi Kusama", "Roy Lichtenstein", "Damien Hirst"],
                correct: 1
            },
            {
                question: "The famous sculpture 'The Thinker' was originally part of a larger work named:",
                answers: ["The Gates of Hell", "The Wings of Desire", "The Path of Souls", "The Arena of Gods"],
                correct: 0
            },
            {
                question: "Which artist famously cut off part of his own ear?",
                answers: ["Paul Cézanne", "Salvador Dalí", "Vincent van Gogh", "Henri Toulouse-Lautrec"],
                correct: 2
            },
            {
                question: "Which artwork is considered one of the earliest examples of perspective in painting?",
                answers: ["The Last Supper", "The School of Athens", "The Arnolfini Portrait", "The Holy Trinity"],
                correct: 3
            },
            {
                question: "Which movement is known for using everyday commercial objects as art?",
                answers: ["Abstract Expressionism", "Pop Art", "Futurism", "Baroque"],
                correct: 1
            },
            {
                question: "Which famous Japanese artist created the iconic wave artwork 'The Great Wave off Kanagawa'?",
                answers: ["Hiroshige", "Moronobu", "Shunsho", "Hokusai"],
                correct: 3
            },
            {
                question: "What is the name of the artistic technique where image outlines are burned into wood?",
                answers: ["Pyrography", "Gilding", "Etching", "Engraving"],
                correct: 0
            },
            {
                question: "Which artist is famous for melting clocks in the painting 'The Persistence of Memory'?",
                answers: ["Dalí", "Magritte", "Klee", "Miró"],
                correct: 0
            }

        ]
    }
};

let selectedCategory = null;
let selectedDifficulty = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;


const categoryCards = document.querySelectorAll('.category-card');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const startBtn = document.getElementById('startBtn');
const setupScreen = document.getElementById('setupScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('result');
const questionText = document.getElementById('questionText');
const answersGrid = document.getElementById('answersGrid');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const questionNumber = document.getElementById('questionNumber');
const scoreDisplay = document.getElementById('displayScore');
const finalScore = document.getElementById('resultScore');
const resultsMessage = document.getElementById('resultMessage');
const resultsIcon = document.getElementById('resultIcon');
const restartBtn = document.getElementById('restartBtn');
const backIconBtn = document.getElementById('backIcon');
const backgroundIcons = document.getElementById('backgroundIcons');
const infoBtn = document.getElementById('infoBtn');
const infoBox = document.getElementById("infoBox");
const soundBtn = document.getElementById('soundBtn');
const soundIcon = document.getElementById('soundIcon');
const bgMusic = document.getElementById('bgMusic');


let soundEnabled = true;

document.addEventListener("click", () => {
    if (soundEnabled && bgMusic.paused) {
        bgMusic.volume = 0.09;
        bgMusic.play().catch(() => { });
    }
}, { once: true });

soundIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    soundEnabled = !soundEnabled;

    if (soundEnabled) {
        bgMusic.play().catch(() => { });
        soundIcon.classList.remove("fa-volume-xmark");
        soundIcon.classList.add("fa-volume-high");
    } else {
        bgMusic.pause();
        soundIcon.classList.remove("fa-volume-high");
        soundIcon.classList.add("fa-volume-xmark");
    }
});

// Sound effects loaded via JS (each has its own channel)
const clickSound = new Audio("music/click.mp3");
const correctSound = new Audio("music/right.mp3");
const wrongSound = new Audio("music/wrong.mp3");
const winSound = new Audio("music/win.mp3");

// Always reset & play instantly
function playClick() {
    clickSound.currentTime = 0;
    clickSound.volume = 0.4;
    clickSound.play();
}

function playCorrect() {
    correctSound.currentTime = 0;
    correctSound.volume = 0.3;
    correctSound.play();
}

function playIncorrect() {
    wrongSound.currentTime = 0;
    wrongSound.volume = 0.3;
    wrongSound.play();
}

function playWin() {
    winSound.currentTime = 0;
    winSound.volume = 0.5;
    winSound.play();
}

infoBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    infoBox.classList.toggle("show");
});

document.addEventListener('click', () => {
    infoBox.classList.remove("show");
});

restartBtn.addEventListener('click', () => {
    const playAgain = `music/swoosh.mp3`;
    const audio = new Audio(playAgain);
    audio.play();
});


function createBackgroundIcons() {
    const icons = ['📚', '🧭', '🔬', '🧬', '🌱', '🧪', '📜', '🤖', '💻', '📰', '🎨', '🖼️', '💡', '🌍', '⭐', '✨', '📖', '🎓', '🧮', '📌', '🧩', '🏆', '🪐', '☁️', '⏳', '🕊️', '🪐',
        '🌟', '🌙', '🔔', '🪄', '🎯', '🎲', '📡', '🛸', '⚡', '🔋',
        '🌀', '🫧', '💎', '🧿', '🎵', '🎧', '📷', '🖊️', '🧾', '📂',
        '🖥️', '⌨️', '📱', '🕹️', '⚙️', '🔐', '📊', '📈', '🗃️', '🗂️'];
    const iconsCount = 200;
    const gap = 110;
    const columns = Math.floor(window.innerWidth / gap);

    for (let i = 0; i < iconsCount; i++) {
        const icon = document.createElement('div');
        icon.className = 'floating';
        icon.textContent = icons[Math.floor(Math.random() * icons.length)];

        const row = Math.floor(i / columns);
        const col = i % columns;

        icon.style.left = `${col * gap + Math.random() * 40}px`;
        icon.style.top = `${row * gap + Math.random() * 40}px`;

        icon.style.fontSize = `${Math.random() * 30 + 20}px`;
        icon.style.animationDuration = `${Math.random() * 20 + 15}s`;
        backgroundIcons.appendChild(icon);
    }
}
createBackgroundIcons();


categoryCards.forEach(card => {
    card.addEventListener("click", () => {
        categoryCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedCategory = card.dataset.category;
        playClick();
        checkStartButton();
    });
});

difficultyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        difficultyBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedDifficulty = btn.dataset.difficulty;
        playClick();
        checkStartButton();
    });
});

function checkStartButton() {
    startBtn.disabled = !(selectedCategory && selectedDifficulty);
}

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', resetQuiz);

function startQuiz() {
    playClick();
    currentQuestions = [...quizData[selectedCategory][selectedDifficulty]];
    currentQuestions.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    score = 0;

    setupScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');

    displayQuestion();
}

function displayQuestion() {
    answerSelected = false;
    nextBtn.classList.add('hidden');

    const question = currentQuestions[currentQuestionIndex];
    questionText.textContent = question.question;
    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;

    const progress = ((currentQuestionIndex) / (currentQuestions.length) * 100);
    progressFill.style.width = `${progress}%`;

    answersGrid.innerHTML = '';
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.addEventListener('click', () => selectAnswer(index));
        answersGrid.appendChild(btn);
    });
}

function selectAnswer(selectedIndex) {
    if (answerSelected) return;

    answerSelected = true;
    const question = currentQuestions[currentQuestionIndex];
    const answerBtns = answersGrid.querySelectorAll('.answer-btn');

    answerBtns.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correct) {
            btn.classList.add('correct');

        } else if (index === selectedIndex) {
            btn.classList.add('incorrect');
            playIncorrect();
        }
    });

    if (selectedIndex === question.correct) {
        score++;
        playCorrect();
        scoreDisplay.textContent = `Score: ${score}`;
    }

    nextBtn.classList.remove('hidden');
}

function nextQuestion() {
    playClick();
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');

    finalScore.textContent = `Score: ${score}/${currentQuestions.length}`;
    const percentage = (score / currentQuestions.length) * 100;

    if (percentage === 100) {
        playWin();
        launchConfetti();
        resultsIcon.textContent = '🏆';
        resultsMessage.textContent = 'Perfect Score! you are a genius!';
    } else if (percentage >= 80) {
        resultsIcon.textContent = '🎉';
        resultsMessage.textContent = 'Excellent work! Outstanding performance!';
    } else if (percentage >= 60) {
        resultsIcon.textContent = '👏';
        resultsMessage.textContent = 'Great job! You did really well!';
    } else if (percentage >= 40) {
        resultsIcon.textContent = '👍';
        resultsMessage.textContent = 'Good effort! Keep practicing!';
    } else {
        resultsIcon.textContent = '💪';
        resultsMessage.textContent = 'Nice try! Practice makes perfect!';
    }
};

function launchConfetti() {
    confetti({
        particleCount: 80,
        spread: 55,
        angle: 60,
        origin: { x: 0 }
    });

    confetti({
        particleCount: 80,
        spread: 55,
        angle: 120,
        origin: { x: 1 }
    });

    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
};

function resetQuiz() {
    selectedCategory = null;
    selectedDifficulty = null;

    categoryCards.forEach(c => c.classList.remove('selected'));
    difficultyBtns.forEach(b => b.classList.remove('selected'));

    resultsScreen.classList.add('hidden');
    setupScreen.classList.remove('hidden');

    startBtn.disabled = true;
}

backIconBtn.addEventListener('click', () => {
    playClick();
    quizScreen.classList.add('hidden');
    resetQuiz();
});


// async function onConfigChange(config) {
//     // parse numeric base size (allow "16px" or number)
//     const baseSize = parseFloat(config.font_size || defaultConfig.font_size) || 16;
//     const customFont = config.font_family || defaultConfig.font_family;
//     const baseFontStack = 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif';
//     const fontFamily = `${customFont}, ${baseFontStack}`;
//     document.body.style.fontFamily = fontFamily;


//     //  CSS variables instead of inline gradients — they animate smoothly
//     const root = document.documentElement;
//     root.style.setProperty('--bg-start', config.background_color || defaultConfig.background_color);
//     root.style.setProperty('--bg-end', config.primary_action_color || defaultConfig.primary_action_color);
//     root.style.setProperty('--card', config.card_background || defaultConfig.card_background);
//     root.style.setProperty('--text', config.text_color || defaultConfig.text_color);
//     root.style.setProperty('--primary', config.background_color || defaultConfig.background_color);
//     root.style.setProperty('--primary-2', config.primary_action_color || defaultConfig.primary_action_color);
//     root.style.setProperty('--secondary', config.secondary_action_color || defaultConfig.secondary_action_color);




//     // apply safely (check elements exist)
//     document.body.style.fontFamily = fontFamily;
//     document.body.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;

//     const quizCard = document.querySelector('.quiz-card');
//     if (quizCard) quizCard.style.background = config.card_background || defaultConfig.card_background;

//     const titleElement = document.querySelector('.quiz-title');
//     if (titleElement) {
//         titleElement.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;
//         titleElement.style.fontSize = `${baseSize * 3}px`; // fixed property name
//     }
//     const subtitle = document.querySelector('.quiz-subtitle');
//     if (subtitle) subtitle.style.fontSize = `${baseSize * 1.25}px`;

//     const sectionTitles = document.querySelectorAll('.category-title');
//     sectionTitles.forEach(title => {
//         title.style.color = config.text_color || defaultConfig.text_color;
//         title.style.fontSize = `${baseSize * 1.5}px`;
//     });

//     const categoryNames = document.querySelectorAll('.category-name');
//     categoryNames.forEach(name => {
//         name.style.fontSize = `${baseSize * 1.125}px`; // fixed syntax
//     });

//     const difficultyButtons = document.querySelectorAll('.difficulty-btn'); // fixed selector
//     difficultyButtons.forEach(btn => {
//         btn.style.fontSize = `${baseSize * 1.125}px`;
//     });
//     const selectedDifficultyBtn = document.querySelector('.difficulty-btn.selected');
//     if (selectedDifficultyBtn) {
//         selectedDifficultyBtn.style.background = `linear-gradient(135deg, ${config.secondary_action_color || defaultConfig.secondary_action_color} 0%, #059669 100%)`;
//     }

//     // prefer using existing startBtn variable if present
//     if (typeof startBtn !== 'undefined' && startBtn) {
//         startBtn.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;
//         startBtn.style.fontSize = `${baseSize * 1.25}px`;
//     } else {
//         const startButton = document.querySelector('.start-btn');
//         if (startButton) {
//             startButton.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;
//             startButton.style.fontSize = `${baseSize * 1.25}px`;
//         }
//     }

//     // progressFill is defined earlier; guard usage

//     if (typeof progressFill !== 'undefined' && progressFill) {
//         progressFill.style.background = `linear-gradient(90deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;
//     }

//     if (typeof questionNumber !== 'undefined' && questionNumber) {
//         questionNumber.style.fontSize = `${baseSize}px`;
//     }

//     if (typeof scoreDisplay !== 'undefined' && scoreDisplay) {
//         scoreDisplay.style.fontSize = `${baseSize * 1.25}px`;
//         scoreDisplay.style.color = config.primary_action_color || defaultConfig.primary_action_color;
//     }

//     // const questionTextElement = document.querySelector('.question-text') || document.getElementById('questionText');
//     // if (questionTextElement) {
//     //     questionTextElement.style.fontSize = `${baseSize * 1.75}px`;
//     //     questionTextElement.style.color = config.text_color || defaultConfig.text_color;
//     // }

//     // Font sizes (keep these as inline for dynamic adjustment)
//     const questionTextElement = document.querySelector('.question-text') || document.getElementById('questionText');
//     if (questionTextElement) {
//         questionTextElement.style.fontSize = `${baseSize * 1.75}px`;
//         questionTextElement.style.color = 'var(--text)';
//     }

//     const scoreDisplay = document.getElementById('displayScore');
//     if (scoreDisplay) {
//         scoreDisplay.style.fontSize = `${baseSize * 1.25}px`;
//         scoreDisplay.style.color = 'var(--primary)';
//     }


//     const answerButtons = document.querySelectorAll('.answer-btn');
//     answerButtons.forEach(btn => {
//         btn.style.fontSize = `${baseSize * 1.125}px`;
//         btn.style.color = config.text_color || defaultConfig.text_color;
//     });

//     const nextButton = document.querySelector('.next-btn') || document.getElementById('nextBtn');
//     if (nextButton) {
//         nextButton.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;
//         nextButton.style.fontSize = `${baseSize * 1.125}px`;
//     }

//     const resultsTitleElement = document.querySelector('.results-title');
//     if (resultsTitleElement) {
//         resultsTitleElement.style.fontSize = `${baseSize * 2.5}px`;
//         resultsTitleElement.style.color = config.text_color || defaultConfig.text_color;
//     }

//     const resultsScoreElement = document.querySelector('.results-score');
//     if (resultsScoreElement) {
//         resultsScoreElement.style.fontSize = `${baseSize * 2}px`;
//         resultsScoreElement.style.color = config.primary_action_color || defaultConfig.primary_action_color;
//     }
//     const resultsMessageElement = document.querySelector('.results-message');
//     if (resultsMessageElement) resultsMessageElement.style.fontSize = `${baseSize * 1.25}px`;

//     const restartButton = document.querySelector('.restart-btn') || document.getElementById('restartBtn');
//     if (restartButton) {
//         restartButton.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;
//         restartButton.style.fontSize = `${baseSize * 1.25}px`;
//     }

//     const categoryCardsElements = document.querySelectorAll('.category-card.selected');
//     categoryCardsElements.forEach(card => {
//         card.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.primary_action_color || defaultConfig.primary_action_color} 100%)`;
//     });

//     const quizTitleEl = document.getElementById('quizTitle');
//     if (quizTitleEl) quizTitleEl.textContent = config.app_title || defaultConfig.app_title;

//     const quizSubtitleEl = document.getElementById('quizSubtitle');
//     if (quizSubtitleEl) quizSubtitleEl.textContent = config.welcome_message || defaultConfig.welcome_message;
//     const startBtnTextEl = document.getElementById('startBtn-Text');
//     if (startBtnTextEl) startBtnTextEl.textContent = config.start_btn_text || defaultConfig.start_btn_text;
// }



