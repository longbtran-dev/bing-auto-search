const EN_TEMPLATES = [{
  pattern: a => "how to " + a,
  slots: ["cook perfect steak at home", "make homemade pasta from scratch", "bake sourdough bread for beginners", "brew coffee like a barista", "make sushi at home easily", "cook Thai curry from scratch", "grill chicken perfectly every time", "make French macarons", "prepare authentic Vietnamese pho", "bake a chocolate lava cake", "make pizza dough from scratch", "cook risotto perfectly", "smoke meat at home", "make ice cream without a machine", "ferment vegetables at home", "roast coffee beans at home", "learn Python programming fast", "build a website from scratch", "create a mobile app without coding", "start a YouTube channel", "learn guitar in 30 days", "start a podcast from home", "learn photography basics quickly", "build a gaming PC on a budget", "set up a home recording studio", "learn video editing for free", "code a Chrome extension", "automate tasks with Python", "build a chatbot from scratch", "design a logo professionally", "learn 3D modeling for beginners", "set up a smart home system", "create a personal website portfolio", "master Excel formulas", "learn touch typing fast", "set up a Linux server", "lose weight without going to the gym", "build muscle at home", "run a marathon as a beginner", "improve flexibility with yoga", "start meditation for beginners", "improve sleep quality naturally", "boost your immune system naturally", "reduce stress at work", "train for a triathlon", "do a handstand step by step", "improve your posture at a desk", "start rock climbing indoors", "learn to swim as an adult", "practice mindfulness daily", "save money on a tight budget", "invest in stocks as a beginner", "start a small business online", "negotiate a higher salary", "write a professional resume", "prepare for a job interview", "build passive income streams", "file taxes as a freelancer", "start investing in real estate", "create a monthly budget plan", "pay off student loans faster", "build an emergency fund", "grow tomatoes in containers", "start composting at home", "train a puppy basic commands", "clean a house efficiently", "organize a small closet", "remove stains from clothes", "fix a leaking faucet yourself", "paint a room like a professional", "build a raised garden bed", "change a car tire safely", "write a compelling cover letter", "take professional photos with a phone", "plan a wedding on a budget", "travel cheaply across Europe", "pack light for a two week trip", "learn a new language in 3 months", "read faster and retain more", "improve your memory naturally", "write a short story from scratch", "start journaling daily", "overcome procrastination for good", "wake up early consistently", "develop a daily exercise routine", "manage time effectively", "speak in public confidently", "make friends as an adult"]
}, {
  pattern: (a, b) => "best " + a + " " + b,
  slots: [["laptops", "for college students 2026"], ["smartphones", "under 500 dollars"], ["wireless earbuds", "for working out"], ["running shoes", "for flat feet"], ["books", "to read in your 20s"], ["movies", "on Netflix right now"], ["podcasts", "for learning history"], ["board games", "for family game night"], ["video games", "of all time ranked"], ["cameras", "for beginner photographers"], ["monitors", "for graphic design work"], ["keyboards", "for programming"], ["headphones", "for noise cancelling"], ["tablets", "for digital art drawing"], ["smart watches", "for fitness tracking"], ["backpacks", "for hiking and camping"], ["travel destinations", "in Southeast Asia"], ["beaches", "in the world to visit"], ["restaurants", "in Tokyo Japan"], ["hotels", "for luxury vacations"], ["coffee makers", "for home use"], ["air purifiers", "for allergies"], ["electric cars", "for long range driving"], ["bicycles", "for commuting to work"], ["cookbooks", "for beginners in the kitchen"], ["documentaries", "about nature and wildlife"], ["TV series", "to binge watch in 2026"], ["free apps", "for learning languages"], ["YouTube channels", "for science education"], ["online courses", "for career advancement"], ["mattresses", "for back pain relief"], ["standing desks", "for home office"], ["protein powders", "for muscle building"], ["sunscreens", "for sensitive skin"], ["budget airlines", "in Europe 2026"], ["programming languages", "to learn in 2026"], ["investment apps", "for beginners"], ["VPN services", "for streaming"], ["antivirus software", "for Windows"], ["photo editing apps", "free for mobile"], ["mechanical pencils", "for drawing"], ["noise machines", "for better sleep"], ["instant cameras", "for parties and events"], ["guitar brands", "for acoustic beginners"], ["telescopes", "for amateur astronomy"], ["blenders", "for making smoothies"], ["hiking boots", "for rough terrain"], ["winter jackets", "for extreme cold weather"], ["ergonomic chairs", "for long work hours"], ["portable chargers", "for travel"]],
  build: function () {
    const slot = this.slots[Math.floor(Math.random() * this.slots.length)];
    return this.pattern(slot[0], slot[1]);
  }
}, {
  pattern: a => "what is " + a + " and how does it work",
  slots: ["artificial intelligence", "machine learning", "blockchain technology", "quantum computing", "cloud computing", "the metaverse", "cryptocurrency", "NFT technology", "5G wireless network", "virtual reality", "augmented reality", "the internet of things", "deep learning", "natural language processing", "edge computing", "DevOps methodology", "agile software development", "containerization", "photosynthesis in plants", "DNA replication", "evolution by natural selection", "plate tectonics", "the greenhouse effect", "nuclear fusion energy", "gravitational waves", "dark matter in the universe", "CRISPR gene editing", "the stock market", "compound interest", "inflation in economics", "supply and demand", "GDP measurement", "venture capital funding", "the electoral college system", "the United Nations", "the European Union", "a black hole in space", "the aurora borealis", "a solar eclipse", "the immune system in humans", "a vaccine mechanism", "the circadian rhythm"]
}, {
  pattern: a => "why " + a,
  slots: ["is the sky blue explained simply", "do we dream when we sleep", "is the ocean salty scientific explanation", "do leaves change color in autumn", "do cats purr and what does it mean", "is exercise good for mental health", "do birds migrate south in winter", "is sleep so important for the brain", "do we get hiccups and how to stop them", "is reading books good for you", "are coral reefs dying around the world", "do some people learn faster than others", "is biodiversity important for ecosystems", "do earthquakes happen more in some places", "is dark chocolate considered healthy", "do airplanes leave white trails in the sky", "is learning a second language beneficial", "do stars twinkle at night", "is the rainforest called the lungs of earth", "do humans need vitamin D", "are electric cars better for the environment", "is recycling important for the planet", "do dogs wag their tails when happy", "is breakfast the most important meal", "do we forget our dreams so quickly", "is music therapy effective for healing", "are bees so important for the ecosystem", "do volcanoes erupt", "is water essential for all life forms", "do seasons change throughout the year"]
}, {
  pattern: (a, b) => a + " vs " + b + " which is better",
  slots: [["iPhone", "Android"], ["Windows", "Mac"], ["Chrome", "Firefox"], ["Python", "JavaScript"], ["React", "Vue"], ["AWS", "Azure"], ["Netflix", "Disney Plus"], ["Spotify", "Apple Music"], ["Tesla", "Toyota"], ["Nike", "Adidas"], ["coffee", "tea for health"], ["yoga", "pilates for fitness"], ["running", "cycling for weight loss"], ["Kindle", "physical books"], ["online shopping", "in store shopping"], ["renting", "buying a home"], ["freelancing", "full time employment"], ["public school", "homeschooling"], ["electric car", "hybrid car"], ["SSD", "HDD for storage"], ["OLED", "QLED for TV"], ["Canon", "Nikon for photography"], ["Visa", "Mastercard"], ["Uber", "Lyft for ridesharing"], ["WordPress", "Squarespace for websites"], ["Zoom", "Google Meet"], ["cats", "dogs as pets"], ["morning workout", "evening workout"], ["Mediterranean diet", "keto diet"], ["contacts", "glasses for vision"], ["train travel", "flying for long distance"], ["Airbnb", "hotels for vacation"], ["mechanical keyboard", "membrane keyboard"], ["cotton", "polyester for clothing"], ["solar energy", "wind energy"], ["whole milk", "oat milk for health"], ["Spanish", "French to learn first"], ["hiking", "camping for beginners"]],
  build: function () {
    const slot = this.slots[Math.floor(Math.random() * this.slots.length)];
    return this.pattern(slot[0], slot[1]);
  }
}, {
  pattern: (a, b) => a + " " + b,
  slots: [["top 10", "most beautiful places in the world"], ["top 10", "highest paying jobs in 2026"], ["top 10", "healthiest foods you should eat daily"], ["top 10", "most spoken languages in the world"], ["top 10", "greatest inventions in human history"], ["top 10", "best cities to live in 2026"], ["top 10", "largest animals on earth"], ["top 10", "most visited countries in the world"], ["top 10", "fastest cars in the world 2026"], ["top 10", "most popular sports globally"], ["top 5", "programming languages for web development"], ["top 5", "budget travel tips for students"], ["top 5", "exercises for a flat stomach"], ["top 5", "free online learning platforms"], ["top 5", "must see national parks in America"], ["top 5", "ways to earn passive income online"], ["top 5", "healthy breakfast ideas quick and easy"], ["top 5", "meditation apps for beginners"], ["top 5", "outdoor activities for families"], ["top 5", "books every entrepreneur should read"], ["7 ways", "to improve your productivity at work"], ["7 ways", "to save money every month"], ["7 ways", "to reduce your carbon footprint"], ["7 ways", "to stay motivated while studying"], ["7 ways", "to improve your communication skills"], ["10 tips", "for better sleep every night"], ["10 tips", "for taking better photos with your phone"], ["10 tips", "for eating healthy on a budget"], ["10 tips", "for learning a new language faster"], ["10 tips", "for surviving your first marathon"], ["10 facts", "about the human brain you did not know"], ["10 facts", "about outer space that are mind blowing"], ["10 facts", "about ancient Egypt and the pyramids"], ["10 facts", "about the deep ocean and sea creatures"], ["10 facts", "about Japanese culture and traditions"], ["5 mistakes", "beginners make when learning guitar"], ["5 mistakes", "to avoid when starting a business"], ["5 mistakes", "people make with personal finance"], ["5 mistakes", "to avoid when cooking steak"], ["5 mistakes", "new drivers make on the road"]],
  build: function () {
    const slot = this.slots[Math.floor(Math.random() * this.slots.length)];
    return this.pattern(slot[0], slot[1]);
  }
}, {
  pattern: a => a,
  slots: ["how far away is the moon from earth", "what causes the northern lights aurora", "how do solar panels generate electricity", "what is the deepest point in the ocean", "how does the human heart actually work", "what are the stages of a butterfly life cycle", "how do bees make honey step by step", "what causes rainbows to appear after rain", "how do magnets work science explanation", "what is the largest living organism on earth", "how does a vaccine protect against disease", "what causes thunder and lightning storms", "how do fish breathe underwater using gills", "what is the hottest temperature ever recorded", "how do trees produce oxygen for the atmosphere", "what are the different types of clouds", "how does caffeine affect the human brain", "what is the speed of light in miles per hour", "how do chameleons change their skin color", "what is the oldest known civilization in history", "how does a search engine rank web pages", "what is the difference between RAM and ROM", "how does wireless charging work on phones", "what is two factor authentication and why use it", "how do noise cancelling headphones work", "what is the difference between 4K and 8K resolution", "how does facial recognition technology work", "what is a VPN and should I use one", "how do electric cars charge and how long does it take", "what is the difference between Wi-Fi 6 and Wi-Fi 7", "how does Bluetooth technology transmit data", "what is the difference between SSD and HDD storage", "how do self driving cars detect obstacles", "what is cloud storage and is it safe to use", "how does a GPS satellite navigation system work", "what is end to end encryption in messaging apps", "how do QR codes store and transmit information", "what is the difference between HTTP and HTTPS", "how does a touch screen detect finger movements", "what is artificial general intelligence AGI", "who built the Great Wall of China and why", "what happened during the Renaissance period", "how were the Egyptian pyramids actually built", "what caused the fall of the Roman Empire", "who were the Vikings and where did they come from", "what was daily life like in medieval Europe", "how did the printing press change the world", "what started the French Revolution in 1789", "who invented the first computer in history", "what was the Silk Road and why was it important", "how did ancient Greeks influence modern democracy", "what caused World War I to begin", "who discovered penicillin and how was it found", "what was the space race between USA and USSR", "how did the Industrial Revolution change society", "what is the origin story of the Olympic Games", "who were the samurai in Japanese feudal history", "what happened during the Ice Age on earth", "how was the internet invented and by whom", "what is the history of chocolate from beans to bars", "how many hours of sleep do adults actually need", "what foods are good for brain health and memory", "how does intermittent fasting affect your body", "what are the benefits of drinking green tea daily", "how does regular exercise improve mental health", "what vitamins and minerals are essential for health", "how does stress affect your body long term", "what are the healthiest cuisines in the world", "how does your gut microbiome affect overall health", "what is the best time of day to exercise", "how does cold water swimming benefit your health", "what are the signs of vitamin D deficiency", "how does meditation change your brain structure", "what is the relationship between diet and acne", "how much water should you really drink per day", "what are the long term effects of poor posture", "how does journaling improve mental wellbeing", "what is the best diet for heart health", "how does blue light from screens affect sleep", "what are natural remedies for common headaches", "what are the most beautiful islands to visit in Asia", "where is the best place to see cherry blossoms in Japan", "what is the most popular street food in Bangkok Thailand", "where can you see the Northern Lights best location", "what country has the best coffee in the world", "what are the most scenic train rides in Europe", "where to find the best pizza in Italy by region", "what is the safest country for solo travel", "what are the most unique festivals around the world", "where to go for the best scuba diving experience", "what is the origin of sushi in Japanese cuisine", "where are the best hiking trails in South America", "what is the most affordable country to retire in", "what are the hidden gems of Portugal for tourists", "where to eat authentic ramen in Tokyo guide", "what is the best time to visit Iceland for tourism", "what are the most Instagrammable places in Europe", "where to experience wildlife safaris in Africa", "what is the traditional food of South Korea", "where are the most stunning waterfalls in the world", "how much money should you save by age 30", "what are the highest demand jobs for the future", "how to create multiple streams of income", "what is a good credit score and how to improve it", "how to start investing with just 100 dollars", "what are the best strategies for paying off debt", "how to ask for a raise at work successfully", "what skills are most valuable in the job market today", "how to build wealth starting from nothing", "what is the difference between Roth IRA and 401k", "how to transition to a new career at age 40", "what are the benefits of having an emergency fund", "how to become financially independent before 40", "what are the most common resume mistakes to avoid", "how to prepare for a technical job interview", "how to make your home more energy efficient", "what are the best indoor plants that purify air", "how to organize a small apartment efficiently", "what are the best natural cleaning products to make", "how to create a productive home office space", "what is the Marie Kondo method of organization", "how to start a capsule wardrobe for minimalist living", "what are easy home improvement projects for beginners", "how to decorate a living room on a small budget", "what is the best way to meal prep for the week", "how to reduce food waste in your kitchen", "what are the benefits of decluttering your home", "how to grow herbs indoors in your kitchen", "what is the best way to deep clean a bathroom", "how to make your own natural candles at home", "what are the strangest animals in the deep ocean", "which country has the most time zones in the world", "what are the most expensive paintings ever sold", "how many languages are there in the world today", "what is the longest river in the world and where", "which animal has the longest lifespan on earth", "what are the most remote inhabited islands on earth", "how many bones are in the adult human body", "what is the rarest blood type in the world", "which city has the most museums in the world", "what animal can survive in outer space conditions", "what is the most difficult language to learn", "how tall is the tallest building in the world 2026", "what is the smallest country in the world by area", "which ocean is the deepest and most unexplored", "who was the first person to travel into space", "how did the ancient Maya civilization disappear", "what is the meaning of the Mona Lisa's smile", "how do massive cargo ships stay afloat in salt water", "what causes the wind to blow in certain directions", "how do scientists determine the age of dinosaur fossils", "what is the difference between a hurricane and a typhoon", "how does the human memory store and retrieve info", "what is the most expensive material in the entire world", "how do ants communicate with each other in a colony", "what would happen if the earth stopped spinning for a day", "how are black holes formed during a star's death", "what is the impact of social media on human psychology", "how do electric eels produce high voltage electricity", "what are the most common ingredients in French cuisine", "how did the Great Depression change the global economy", "what is the secret behind the pyramids of Giza's alignment", "how do birds find their way back home during migration", "what is the future of human exploration on planet Mars", "how does a telescope see millions of light years away", "what are the most dangerous animals for humans in Africa", "how was the first ever photograph taken in history", "what is the role of deep sea hydrothermal vents", "how do airplanes fly upside down without crashing", "what is the relationship between music and brain activity", "how do plants communicate through fungal networks", "what is the origin of the English language worldwide", "how does a touch screen work on a technical level", "what are the main causes of the global climate crisis", "how do spiders spin webs that are so incredibly strong", "what is the social structure of a wolf pack in the wild", "how did Samurai culture influence modern Japan's society", "what is the physics behind a boomerang returning back", "how do we taste different flavors on our tongue", "what is the largest desert in the world (it is Antarctica)", "how do glaciers move and shape the landscape today", "what is the benefit of a diverse gut microbiome daily", "how does interest rate inflation affect everyday people", "what is the historical significance of the Magna Carta"]
}, {
  pattern: a => a,
  slots: ["best new movies coming out in 2026", "trending fashion styles for spring 2026", "new technology gadgets released in 2026", "best electric SUVs to buy in 2026", "upcoming video game releases 2026", "best places to travel in summer 2026", "new iPhone features expected in 2026", "best smartwatches released in 2026", "upcoming music festivals around the world 2026", "new TV shows to watch in 2026", "best laptops for students in 2026", "healthy food trends popular in 2026", "job market predictions for 2026", "best cryptocurrency to invest in 2026", "home design trends for 2026", "best budgeting strategies for 2026", "most anticipated books releasing in 2026", "best fitness trackers available in 2026", "popular baby names trending in 2026", "best free streaming services in 2026", "newest AI tools and features in 2026", "best noise cancelling earbuds 2026 review", "most popular programming frameworks 2026", "best meal delivery services review 2026", "sustainable fashion brands to support 2026", "best online side hustles to start in 2026", "most popular dog breeds in 2026", "best digital cameras for vlogging 2026", "top rated skincare products of 2026", "best wireless routers for home 2026"]
}, {
  pattern: a => "benefits of " + a,
  slots: ["drinking water first thing in the morning", "walking 10000 steps every single day", "reading books for 30 minutes daily", "learning to play a musical instrument", "practicing gratitude every morning", "taking cold showers regularly", "eating a Mediterranean style diet", "learning a second language as an adult", "doing yoga three times a week", "spending time in nature every day", "journaling before bed every night", "volunteering in your local community", "adopting a minimalist lifestyle", "using standing desks for remote work", "growing your own vegetables at home", "meditating for just ten minutes a day", "learning to cook meals from scratch", "cycling to work instead of driving", "taking regular breaks during work hours", "getting sunlight exposure in the morning", "stretching every morning after waking up", "limiting social media screen time daily", "keeping a tidy and clutter free workspace", "sleeping eight hours consistently every night", "drinking green smoothies for breakfast"]
}, {
  pattern: a => "history of " + a + " from beginning to now",
  slots: ["the internet", "video games", "space exploration", "the English language", "photography technology", "cinema and movies", "popular music genres", "the Olympics", "coffee culture worldwide", "architecture styles", "fashion design", "mobile phones", "social media platforms", "electric cars", "artificial intelligence", "the pizza dish origins", "chocolate and cocoa", "democracy and voting", "hip hop music culture", "anime and manga in Japan", "cryptocurrency and Bitcoin", "yoga practice traditions", "martial arts fighting styles", "the bicycle invention", "tattoo art and culture", "board games and chess"]
}, {
  pattern: a => "complete beginner guide to " + a,
  slots: ["stock market investing", "digital photography composition", "home gardening and growing vegetables", "learning Spanish online", "yoga and meditation practice", "personal budgeting and saving money", "camping and outdoor survival skills", "playing the ukulele", "watercolor painting techniques", "birdwatching as a hobby", "brewing craft beer at home", "calligraphy and hand lettering", "starting a blog and making money", "rock climbing for fitness", "scuba diving certification", "woodworking and carpentry", "wine tasting and appreciation", "mountain biking trails", "learning to play piano online", "sourdough bread baking", "indoor plant care and gardening", "running your first 5K race", "skateboarding for adults", "pottery and ceramics crafting", "stargazing and amateur astronomy"]
}];
const VI_TEMPLATES = [{
  pattern: a => "cách " + a,
  slots: ["nấu phở bò tại nhà ngon như ngoài hàng", "làm bánh mì Việt Nam giòn rụm", "pha cà phê sữa đá đúng chuẩn", "nấu bún bò huế chuẩn vị miền trung", "làm bánh tráng trộn đơn giản tại nhà", "nấu cơm tấm sườn bì chả ngon", "pha trà sữa trân châu tại nhà", "làm gỏi cuốn tôm thịt ngon mát", "nấu canh chua cá lóc miền nam", "làm chả giò rán giòn không bị mềm", "nấu lẩu thái chua cay tại nhà", "làm bánh bao nhân thịt xốp mềm", "nấu bún chả hà nội đúng vị", "làm kem tại nhà không cần máy", "muối dưa cải chua giòn ngon", "tiết kiệm tiền hiệu quả mỗi tháng", "đầu tư chứng khoán cho người mới bắt đầu", "viết cv xin việc ấn tượng", "học tiếng anh giao tiếp nhanh nhất", "giảm cân an toàn không cần ăn kiêng", "tập gym cho người mới bắt đầu", "chăm sóc da mặt đúng cách", "trồng rau sạch tại nhà đơn giản", "sửa xe máy cơ bản tại nhà", "dọn dẹp nhà cửa nhanh và sạch", "chọn laptop tốt phù hợp nhu cầu", "nấu ăn ngon với nồi chiên không dầu", "trang trí phòng ngủ đẹp giá rẻ", "học lập trình python cơ bản", "kiếm tiền online uy tín tại nhà", "chụp ảnh đẹp bằng điện thoại", "viết blog kiếm tiền từ đầu", "tập thiền cho người mới bắt đầu", "chăm sóc cây cảnh trong nhà", "nấu cháo cho bé ăn dặm bổ dưỡng", "làm sạch máy tính bị chậm", "chọn điện thoại tốt giá dưới 5 triệu", "tập yoga tại nhà cho người mới", "pha chế cocktail đơn giản tại nhà", "nuôi cá cảnh cho người mới chơi", "trát tường nhà mịn đẹp bằng tay", "tự thay nhớt xe máy tại nhà", "vệ sinh máy lạnh không cần thợ", "xin giấy phép xây dựng nhà ở 2026", "kiểm tra quy hoạch đất đai online", "đăng ký tạm trú tạm vắng qua mạng", "làm căn cước công dân gắn chip online", "tra cứu mã số thuế thu nhập cá nhân", "gia hạn passport hộ chiếu online", "chữa hóc xương cá tại nhà", "chữa bỏng nước sôi không để lại sẹo", "cắt tóc nữ layer tại nhà", "buộc tóc đẹp cho học sinh đi học", "cài lại win 11 cho máy tính bị chậm", "khôi phục dữ liệu đã xóa trên iphone", "sửa lỗi máy tính không nhận wifi", "lắp ổ cứng ssd cho laptop cũ", "vệ sinh bàn phím cơ sạch như mới", "tự thiết kế nhà bằng phần mềm 3D", "trồng lan đột biến cho người mới chơi", "nuôi chim chào mào hót hay", "huấn luyện chó đi vệ sinh đúng chỗ", "làm nước mắm chua ngọt chấm gì cũng ngon", "kho cá trám không còn mùi tanh", "muối dưa cà giòn tan không bị khú", "thu hút tài lộc vào nhà theo phong thủy", "cắm hoa bàn thờ ngày tết đẹp", "chuẩn bị mâm cơm cúng tất niên chuẩn", "tìm việc làm thêm buổi tối lương cao", "xin học bổng du học toàn phần", "đàm phán lương khi phỏng vấn", "vượt qua nỗi sợ nói trước đám đông", "giải quyết mâu thuẫn trong gia đình", "tiết kiệm tiền mua nhà trước tuổi 30", "làm giàu từ hai bàn tay trắng", "bỏ thuốc lá vĩnh viễn không tái phát", "ngủ ngon sâu giấc sau 5 phút", "xử lý khi bị kiến ba khoang đốt", "sơ cứu khi bị ong đốt tại chỗ", "thoát khỏi tòa nhà đang cháy an toàn", "chống trộm cho nhà ở khu dân cư", "lắp camera an ninh tự mình làm được", "trang trí sân thượng thành vườn rau", "nấu rượu gạo truyền thống tại nhà", "làm tương ớt sạch không hóa chất", "ngâm rượu tỏi chữa bệnh xương khớp", "đăng ký định danh điện tử mức 2 tại nhà", "tra cứu bảo hiểm xã hội bằng căn cước công dân", "đổi bằng lái xe máy sang thẻ nhựa online", "đăng ký tài khoản dịch vụ công quốc gia", "tra cứu biển số xe máy online chính xác", "đăng ký sim chính chủ viettel vinaphone mobifone", "tra cứu thông tin quy hoạch đất đai mới nhất", "làm lại thẻ căn cước công dân bị mất online", "xin xác nhận tình trạng hôn nhân qua mạng", "đăng ký khai sinh online cho con", "tra cứu tiền điện hàng tháng qua mã khách hàng", "thanh toán tiền nước online qua ứng dụng ngân hàng", "nộp phạt vi phạm giao thông trực tuyến", "gia hạn hộ chiếu passport không cần đi lại", "cài đặt ứng dụng vneid và cách sử dụng", "tra cứu lộ trình xe buýt hà nội tphcm", "đặt lịch khám bệnh bệnh viện bạch mai chợ rẫy", "mua vé tàu hỏa vé xe khách online an toàn", "làm trắng răng bị ố vàng bằng nguyên liệu tự nhiên", "trị mụn ẩn mụn đầu đen dứt điểm tại nhà", "giảm mỡ bụng nhanh chóng sau sinh cho mẹ bỉm", "làm nước detox thanh lọc cơ thể giảm cân", "cách ngâm chanh đào mật ong trị ho", "làm tỏi đen tại nhà bằng nồi cơm điện", "ủ sữa chua bằng thùng xốp đặc mịn", "làm bánh tét bánh chưng truyền thống đẹp", "nấu thịt đông ngon chuẩn vị ngày tết", "kho quẹt miền tây ngon chuẩn bài", "làm trà mãng cầu đang hot trend", "pha trà dâu tây ngon như ngoài hàng", "làm gỏi gà măng cụt đặc sản bình dương", "nấu lẩu cháo lòng thơm ngon lạ miệng", "nấu bún mắm đồng tháp chuẩn gốc", "làm nước mía sâm lạnh giải nhiệt mùa hè", "kho thịt ba chỉ cháy cạnh tưng tưng", "nấu canh khổ qua nhồi thịt thanh mát", "chiên cá rô phi giòn không bắn dầu", "hấp bánh bèo chén huế tại nhà", "làm chè khúc bạch mát lạnh mùa hè", "nấu cháo hàu bổ dưỡng cho người ốm", "tẩm ướp thịt nướng bbq kiểu hàn quốc", "pha chè trái cây mix nhiều loại", "hướng dẫn làm sữa chua nếp cẩm", "nấu canh bầu tôm khô ngọt nước", "luộc gà nguyên con da giòn vàng ươm", "xào rau muống tỏi giòn xanh", "làm bánh tráng nướng kiểu đà lạt", "nấu chè đậu đỏ bột báng nước dừa", "tự làm nước mắm pha chua ngọt", "sơ chế và nấu lẩu cá linh bông điên điển", "rang cơm dương châu đúng kiểu", "tăng doanh số bán hàng trên shopee", "chạy quảng cáo facebook hiệu quả", "thiết kế bài đăng canva đẹp thu hút", "edit video bằng capcut cho người mới", "sử dụng chatgpt viết nội dung marketing", "đăng ký giấy phép kinh doanh hộ cá thể", "nộp thuế điện tử qua etax mobile", "đặt lịch hẹn làm hộ chiếu online", "check in online vietjet bamboo", "đăng ký tiêm chủng cho trẻ sơ sinh"]
}, {
  pattern: (a, b) => a + " " + b + " tốt nhất",
  slots: [["điện thoại", "dưới 10 triệu 2026"], ["laptop", "cho sinh viên 2026"], ["tai nghe bluetooth", "giá rẻ chất lượng"], ["máy lọc không khí", "cho phòng nhỏ"], ["xe máy", "tiết kiệm xăng nhất"], ["kem chống nắng", "cho da dầu"], ["sữa rửa mặt", "cho da nhạy cảm"], ["app học tiếng anh", "miễn phí"], ["quán ăn", "ở sài gòn ngon rẻ"], ["địa điểm du lịch", "miền trung Việt Nam"], ["phim Việt Nam", "hay nhất 2026"], ["sách self help", "nên đọc trong đời"], ["router wifi", "cho nhà 3 tầng"], ["máy xay sinh tố", "giá tốt bền đẹp"], ["nồi cơm điện", "cao cấp chất lượng"], ["ghế công thái học", "cho dân văn phòng"], ["bàn phím cơ", "để chơi game"], ["camera an ninh", "cho gia đình"], ["máy hút bụi robot", "đáng mua nhất"], ["ổ cứng di động", "giá rẻ dung lượng lớn"], ["smart tv", "giá dưới 10 triệu"], ["nệm cao su", "cho giấc ngủ ngon"], ["son môi", "lâu trôi không khô"], ["quạt điều hòa", "mát và tiết kiệm điện"], ["balo", "đi học chống nước bền đẹp"]],
  build: function () {
    const slot = this.slots[Math.floor(Math.random() * this.slots.length)];
    return this.pattern(slot[0], slot[1]);
  }
}, {
  pattern: a => a + " là gì",
  slots: ["trí tuệ nhân tạo AI", "blockchain và tiền điện tử", "machine learning", "cloud computing điện toán đám mây", "NFT và cách hoạt động", "metaverse thế giới ảo", "ChatGPT và cách sử dụng", "5G và khác gì 4G", "VPN và có nên dùng không", "freelancer và cách kiếm tiền", "dropshipping kinh doanh online", "SEO tối ưu hóa công cụ tìm kiếm", "startup và cách khởi nghiệp", "e-commerce thương mại điện tử", "digital marketing tiếp thị số", "content creator và thu nhập", "passive income thu nhập thụ động", "chỉ số BMI và cách tính", "collagen và tác dụng với da", "probiotic lợi khuẩn đường ruột", "IELTS và cách thi đạt điểm cao", "chứng khoán phái sinh", "đầu tư vàng có nên hay không", "bảo hiểm nhân thọ có cần thiết không", "học bổng du học và cách xin", "DeepSeek", "VNeTraffic ứng dụng tra cứu phạt nguội", "chính sách tinh gọn bộ máy nhà nước", "blockchain và tương lai tài chính số", "mô hình ngôn ngữ lớn LLM", "tạo ảnh bằng AI miễn phí", "lừa đảo campuchia và cách phòng tránh"]
}, {
  pattern: a => "tại sao " + a,
  slots: ["bầu trời có màu xanh", "nước biển lại mặn", "con người lại mơ khi ngủ", "lá cây đổi màu vào mùa thu", "uống nước đủ lại quan trọng", "tập thể dục giúp giảm stress", "đọc sách tốt cho não bộ", "ngủ đủ giấc giúp cơ thể khỏe mạnh", "giá vàng tăng liên tục", "giá xăng thay đổi hàng ngày", "giá nhà đất ngày càng đắt", "Việt Nam có 54 dân tộc", "phở là món ăn nổi tiếng thế giới", "trẻ em cần tiêm vaccine", "thiền giúp tập trung tốt hơn", "ăn rau xanh tốt cho sức khỏe", "mèo thích ngủ nhiều như vậy", "chim di cư vào mùa đông", "nên học ngoại ngữ từ nhỏ", "ong quan trọng với hệ sinh thái", "mặt trăng lại có lúc tròn lúc khuyết", "sa mạc sahara lại toàn cát", "người ta phải nhổ răng khôn", "không nên sạc điện thoại qua đêm", "phải hâm nóng đồ ăn trước khi ăn", "con người không thể thở dưới nước", "bệnh tiểu đường ngày càng trẻ hóa", "trẻ em thích ăn đồ ngọt", "người Việt lại thích dùng vàng làm của hồi môn", "phải xem ngày tốt trước khi cưới hỏi làm nhà", "không nên quét nhà vào mùng 1 tết", "ăn thịt chó đầu tháng lại bị coi là đen đủi", "phải kiêng cữ sau khi sinh con 1 tháng", "không được cắt tóc trước khi đi thi", "số 4 và số 7 lại bị coi là số xấu", "người ta lại sợ gặp gái vào sáng sớm", "phải treo gương bát quái trước cửa nhà", "mèo vào nhà thì khó chó vào nhà thì sang", "người Việt lại có tục lệ thờ cúng ông địa thần tài", "phải cúng tổ nghề vào ngày giỗ tổ", "nên đeo vòng dâu tằm cho trẻ nhỏ", "lại có tục lệ xông đất đầu năm mới", "phải thắp nhang vào ngày rằm mùng một", "người Việt lại thích dùng đũa khi ăn", "phòng khách lại được coi là bộ mặt của ngôi nhà", "lạm phát lại làm đồng tiền mất giá", "lãi suất ngân hàng lại giảm sâu như hiện nay", "thị trường chứng khoán lại biến động mạnh", "giá nhà đất tphcm hà nội lại cao kỷ lục", "nên đầu tư đất nền hay chung cư thời điểm này", "phải đóng bảo hiểm xã hội bắt buộc", "thế hệ gen Z lại có phong cách làm việc khác biệt", "trào lưu bỏ phố về rừng lại rầm rộ", "TikTok lại thu hút giới trẻ đến vậy", "người ta lại thích mua hàng Shopee Lazada hơn đi chợ", "khi mua hàng online bị lừa phải xử lý thế nào", "chụp mã qr không quét được phải làm sao", "xe điện vinfast có thực sự tiết kiệm không", "nghề hot nhất hiện nay cho giới trẻ", "nên mua vàng hay gửi ngân hàng thời điểm này", "app nào chuyển tiền quốc tế rẻ nhất", "dấu hiệu lừa đảo qua mạng cần cảnh giác", "phải đóng bảo hiểm thất nghiệp bao lâu mới được lĩnh", "trồng rau trên sân thượng có cần dùng phân", "nuôi ốc bươu đen lợi nhuận có cao không", "mùa rụng tóc kéo dài bao lâu là bình thường", "uống collagen có thực sự hiệu quả không"]
}, {
  pattern: a => a,
  slots: ["nên mua máy giặt hãng nào tốt nhất 2026", "review máy lọc nước karofi có tốt không", "nên mua tủ lạnh inverter hay thường", "đánh giá xe wave alpha 2026 nên mua không", "laptop dưới 15 triệu nào đáng mua nhất", "nên mua oppo hay samsung trong tầm giá 7 triệu", "review robot hút bụi dreame nào tốt nhất", "nên dùng sim viettel hay vinaphone ở nông thôn", "có nên mua nhà chung cư không", "nên đầu tư vàng hay bất động sản", "mua sữa bột nào tốt cho bé 1 tuổi", "đánh giá ghế massage ogawa có đáng mua", "bình nóng lạnh nào tốt tiết kiệm điện", "nên mua xe máy điện vinfast hay xăng", "so sánh bếp từ và bếp hồng ngoại nên dùng loại nào"]
}, {
  pattern: a => "hướng dẫn " + a + " mới nhất",
  slots: ["đăng ký kết hôn online", "làm giấy khai sinh cho con", "xin visa du lịch hàn quốc", "chuyển hộ khẩu từ tỉnh lên thành phố", "đổi tên trong giấy khai sinh", "gia hạn thẻ bảo hiểm y tế", "mua bảo hiểm xe máy bắt buộc", "đăng ký xe máy mới mua", "sang tên xe máy đã qua sử dụng", "thi bằng lái ô tô hạng B2", "đổi bằng lái xe quốc tế", "đăng ký thường trú cho người nhập cư", "xin giấy phép lao động cho người nước ngoài", "kê khai thuế thu nhập cá nhân online", "làm thủ tục xuất cảnh lần đầu"]
}, {
  pattern: (a, b) => a + " hay " + b + " tốt hơn",
  slots: [["iPhone", "Samsung"], ["Shopee", "Lazada mua hàng"], ["Grab", "Be đặt xe"], ["Honda", "Yamaha xe máy"], ["VinFast", "Toyota ô tô"], ["Viettel", "Mobifone mạng di động"], ["MoMo", "ZaloPay ví điện tử"], ["Netflix", "FPT Play xem phim"], ["cà phê", "trà sữa uống buổi sáng"], ["chạy bộ", "đạp xe giảm cân"], ["học online", "học trực tiếp"], ["thuê nhà", "mua nhà trả góp"], ["đi máy bay", "đi tàu hỏa du lịch"], ["nồi chiên không dầu", "lò nướng nấu ăn"], ["sữa tươi", "sữa hạt cho sức khỏe"], ["Android", "iOS dùng hàng ngày"], ["Windows", "MacOS để làm việc"], ["Đà Lạt", "Sapa đi du lịch"], ["kem chống nắng vật lý", "hóa học"], ["máy giặt cửa trên", "cửa trước"], ["Gemini AI", "ChatGPT"]],
  build: function () {
    const slot = this.slots[Math.floor(Math.random() * this.slots.length)];
    return this.pattern(slot[0], slot[1]);
  }
}, {
  pattern: a => a,
  slots: ["quán bún chả ngon nhất hà nội ở đâu", "món ăn đặc sản miền tây nam bộ", "cách làm bánh trung thu nhân thập cẩm", "quán cà phê đẹp ở đà lạt check in", "top món ăn vặt sài gòn phải thử", "công thức nấu lẩu mắm miền tây", "quán hải sản ngon giá rẻ đà nẵng", "các loại bánh ngon nổi tiếng Việt Nam", "kinh nghiệm du lịch phú quốc tự túc", "lịch trình du lịch đà nẵng hội an 3 ngày", "chỗ chụp ảnh đẹp ở sài gòn", "đảo đẹp nhất Việt Nam nên đi", "kinh nghiệm đi sapa mùa nào đẹp nhất", "homestay giá rẻ ở đà lạt view đẹp", "du lịch hạ long bay nên đi mấy ngày", "cảnh đẹp tây nguyên chưa nhiều người biết", "kinh nghiệm xin visa du lịch nhật bản", "tour du lịch thái lan giá rẻ từ Việt Nam", "thực đơn giảm cân trong 7 ngày hiệu quả", "bài tập plank đúng cách cho người mới", "uống gì buổi sáng tốt cho sức khỏe", "cách chữa mất ngủ không cần thuốc", "dấu hiệu thiếu vitamin D cần bổ sung", "thực phẩm tốt cho tim mạch nên ăn hàng ngày", "lợi ích của việc đi bộ 30 phút mỗi ngày", "cách phòng tránh cảm cúm mùa đông", "đánh giá điện thoại samsung galaxy mới nhất", "so sánh macbook air và macbook pro 2026", "cách tăng tốc điện thoại android bị giật", "ứng dụng chỉnh ảnh miễn phí đẹp nhất", "cách sử dụng chatgpt hiệu quả nhất", "mẹo tiết kiệm pin iphone cả ngày", "phần mềm diệt virus miễn phí tốt nhất", "cách kết nối bluetooth với loa không dây", "cách mở tài khoản chứng khoán online", "nên gửi tiết kiệm ngân hàng nào lãi suất cao", "kinh nghiệm mua nhà lần đầu cho vợ chồng trẻ", "cách tính thuế thu nhập cá nhân 2026", "quỹ đầu tư ETF là gì có nên mua", "bí quyết tiết kiệm tiền cho sinh viên", "so sánh lãi suất vay mua nhà các ngân hàng", "cách kiếm thêm thu nhập ngoài giờ làm", "mẹo vặt dọn dẹp nhà bếp sạch sẽ", "cách giặt quần áo trắng không bị ố vàng", "cách trồng hoa hồng trong chậu đẹp", "mẹo khử mùi hôi tủ lạnh hiệu quả", "cách chọn mua máy giặt phù hợp gia đình", "thiết kế nội thất phòng khách nhỏ đẹp", "cách nuôi chó poodle cho người mới", "mẹo tiết kiệm điện mùa hè hiệu quả", "những câu chúc sinh nhật người yêu hay nhất", "stt thả thính hài hước ngắn gọn", "cách an ủi người khác khi buồn", "tặng quà gì cho sếp nam về hưu", "những câu nói hay về cuộc sống ý nghĩa", "ý nghĩa các loài hoa trong tình yêu", "địa điểm tổ chức sinh nhật lãng mạn ở sài gòn", "cách từ chối tình cảm khéo léo nhất", "những quyển sách thiếu nhi hay nhất mọi thời đại", "giải mộng giấc mơ thấy rụng răng", "cách coi bói chỉ tay đường tình duyên", "phong thủy phòng ngủ vợ chồng hiếm muộn", "những bài hát đám cưới hay nhất 2026", "phong thủy nhà ở cho người mệnh hỏa 2026", "đặt tên con gái năm bính ngọ 2026 hay", "đặt tên con trai năm 2026 ý nghĩa", "những điều cấm kỵ khi về nhà mới", "cách chọn màu xe hợp mệnh phong thủy", "xem hướng nhà theo tuổi vợ chồng", "những món quà tặng tân gia ý nghĩa", "lời chúc mừng sinh nhật người yêu lãng mạn", "cách xin lỗi bạn gái chân thành nhất", "mẹo giữ lửa tình yêu sau khi kết hôn", "những bãi biển đẹp nhất miền bắc", "địa điểm du lịch gần hà nội đi trong ngày", "review các resort sang chảnh tại phú quốc", "kinh nghiệm đi phượt hà giang bằng xe máy", "top món ăn vặt đà nẵng không thể bỏ qua", "quán cà phê acoustic hay ở sài gòn", "những rạp chiếu phim chất lượng nhất tphcm", "cách đăng ký thi ielts nhanh nhất", "kinh nghiệm xin học bổng du học đức", "những công việc làm thêm lương cao cho sinh viên", "cách viết email xin việc chuyên nghiệp", "mẹo phỏng vấn xin việc thành công 100%", "cách deal lương cao khi chuyển việc", "những kỹ năng mềm cần có khi đi làm", "cách giảm stress sau giờ làm việc căng thẳng", "bài tập yoga chữa đau lưng vai gáy", "thực đơn ăn kiêng keto cho người Việt", "cách làm đẹp da bằng bã cà phê", "review các hãng mỹ phẩm nội địa trung", "những shop quần áo đẹp giá rẻ trên shopee", "mẹo săn sale 11/11 12/12 thành công", "cách phân biệt nước hoa thật và giả", "kiểm tra mã vạch sản phẩm chính hãng", "tự sửa vòi nước bị rò rỉ tại nhà", "cách thông cống bị tắc bằng baking soda", "vệ sinh điều hòa đơn giản không cần thợ", "mẹo đuổi muỗi gián kiến ra khỏi nhà", "cách trồng rau mầm tại nhà ăn liền", "kinh nghiệm nuôi mèo anh lông ngắn", "chăm sóc chó con mới về nhà", "bí quyết sống thọ của người nhật", "cách đọc sách nhanh mà vẫn nhớ lâu", "những bộ phim kinh điển phải xem một lần", "tại sao nên đi du lịch một mình", "cách vượt qua nỗi buồn sau chia tay", "rèn luyện sự tự tin trước đám đông", "cách quản lý thời gian theo phương pháp pomodoro"]
}, {
  pattern: a => a,
  slots: ["giá vàng sjc hôm nay 9999", "giá vàng nhẫn trơn 24k hôm nay", "giá xăng dầu hiện tại hôm nay", "tỷ giá usd hôm nay bao nhiêu", "tỷ giá yên nhật ngày hôm nay", "giá bitcoin btc hôm nay mới nhất", "tỷ giá euro hôm nay vietcombank", "giá heo hơi hôm nay tăng hay giảm", "giá sầu riêng hôm nay tại vườn", "giá tiêu hôm nay tây nguyên", "giá cà phê trực tuyến hôm nay đỏ hay xanh", "lãi suất ngân hàng vietcombank hôm nay", "lãi suất gửi tiết kiệm agribank mới nhất", "dự báo thời tiết ngày mai hà nội", "thời tiết tphcm tuần này có mưa không", "dự báo thời tiết đà nẵng 3 ngày tới", "thời tiết đà lạt cuối tuần này", "bản đồ ngập nước tphcm lúc này", "kẹt xe cầu sài gòn hôm nay", "địa chỉ cây xăng gần nhất ở đâu", "tuyến xe buýt đi suối tiên số mấy", "giá vé máy bay vietjet đi đà nẵng", "vé tàu hỏa sài gòn hà nội tết", "lịch thi đấu bóng đá ngoại hạng anh đêm nay", "kết quả bóng đá hôm qua cúp c1", "bảng xếp hạng ngoại hạng anh mới nhất", "trực tiếp bóng đá đội tuyển việt nam hôm nay", "kết quả xổ số miền nam chiều nay", "kqxs bạch thủ miền bắc hôm nay", "xổ số vietlott mega 645 hôm nay", "lịch chiếu phim rạp cgv cuối tuần", "phim hay trên netflix tháng này", "tóm tắt phim mai trấn thành", "show truyền hình anh trai say hi mới nhất", "hôm nay ăn gì rẻ mà ngon", "quán ăn sáng mở cửa gần đây", "quán cà phê mở 24/24 gần khu vực này", "mã giảm giá shopee siêu sale hôm nay", "voucher lazada miễn phí vận chuyển", "cách nạp tiền điện thoại qua momo chiết khấu cao", "số điện thoại tổng đài điện lực", "số bảo hành tủ lạnh panasonic", "số điện thoại xe phương trang đà lạt", "tra cứu mã vận đơn giao hàng tiết kiệm", "kiểm tra đơn hàng viettel post online", "giờ mở cửa siêu thị coopmart hôm nay", "hôm nay ngày mấy âm lịch", "rằm tháng 7 là thứ mấy tuần này", "lịch nghỉ lễ 30/4 năm nay mấy ngày", "tra cứu phạt nguội ô tô xe máy", "lịch cắt điện hà nội hôm nay", "mất điện do đâu khu vực tphcm", "chỉ số chất lượng không khí aqi hà nội", "tra cứu điểm thi thpt quốc gia", "cách lấy lại mật khẩu vneid bị quên", "phim chiếu rạp hay nhất 2026 Việt Nam", "xu hướng thời trang Việt Nam 2026", "đề thi tốt nghiệp THPT 2026 môn toán", "tin tức Việt Nam mới nhất hôm nay", "lịch chiếu phim CGV tuần này", "đội tuyển Việt Nam vòng loại world cup", "giá vàng SJC hôm nay bao nhiêu", "mã giảm giá shopee tháng này", "app đặt đồ ăn nào nhiều khuyến mãi", "bài hát Việt Nam hay nhất 2026", "review phim netflix hay nên xem", "mẫu xe ô tô bán chạy nhất tại Việt Nam 2026", "game mobile hay nhất đang hot 2026", "sự kiện sale lớn nhất shopee lazada 2026", "phim Mưa đỏ review và lịch chiếu", "concert Tổ quốc trong tim xem ở đâu", "ứng dụng VNeTraffic tra cứu vi phạm", "danh sách các tỉnh sáp nhập 2025 2026", "cách sử dụng DeepSeek tại Việt Nam", "tổng hợp mã giảm giá tiktok shop hôm nay", "giá vàng thế giới ảnh hưởng gì đến Việt Nam", "tin tức bão Wipha mới nhất hôm nay", "phong trào tinh gọn bộ máy hành chính", "review phim điện ảnh Việt Nam mới nhất"]
}, {
  pattern: a => "lợi ích của việc " + a,
  slots: ["uống nước ấm mỗi buổi sáng", "đi bộ 10000 bước mỗi ngày", "đọc sách 30 phút trước khi ngủ", "thiền định 10 phút mỗi ngày", "ăn sáng đúng giờ đều đặn", "tập yoga mỗi ngày", "viết nhật ký hàng ngày", "ngủ sớm dậy sớm", "ăn nhiều rau xanh và trái cây", "uống trà xanh mỗi ngày", "đạp xe đi làm thay xe máy", "giảm thời gian dùng mạng xã hội", "nấu ăn tại nhà thay vì ăn ngoài", "tắm nước lạnh vào buổi sáng", "nghe nhạc khi làm việc", "trồng cây xanh trong nhà", "học một ngoại ngữ mới", "tập thể dục buổi sáng sớm", "ngủ đủ 8 tiếng mỗi đêm", "dọn dẹp không gian sống gọn gàng"]
}, {
  pattern: a => a,
  slots: ["dự báo kinh tế việt nam 2026 2027", "xu hướng AI trong giáo dục việt nam", "điện mặt trời áp mái có nên đầu tư không 2026", "chính sách lương mới cho công chức 2026", "lộ trình tăng lương tối thiểu vùng", "quy hoạch metro sài gòn bao giờ xong", "luật giao thông đường bộ mới nhất 2026", "app đọc sách miễn phí hay nhất hiện nay", "cuộc thi khởi nghiệp sáng tạo sinh viên 2026", "đăng ký thi đánh giá năng lực 2026 ở đâu", "danh sách trường đại học tốt nhất việt nam 2026", "chương trình đào tạo trực tuyến miễn phí của google", "ứng dụng AI hỗ trợ viết luận văn", "xe máy điện nào bán chạy nhất 2026", "có nên đi du học úc 2026 không", "ngành nghề thiếu nhân lực nhất hiện nay", "app quản lý chi tiêu tốt nhất cho người việt 2026", "cách đăng ký tài khoản ngân hàng số", "phong trào sống xanh giảm nhựa tại việt nam", "review các trung tâm tiếng anh uy tín tphcm 2026"]
}];
EN_TEMPLATES.forEach(a => a.lang = "en");
VI_TEMPLATES.forEach(a => a.lang = "vi");
const TEMPLATES = [...EN_TEMPLATES, ...VI_TEMPLATES];
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
const EN_MULTI = [{
  pattern: (a, b, c) => "best " + a + " for " + b + " " + c,
  slots: [["laptop", "tablet", "phone", "monitor", "keyboard", "mouse", "headphones", "webcam", "microphone", "speaker", "router", "smart watch", "fitness tracker", "e-reader", "power bank", "USB hub", "external SSD", "drawing tablet", "mechanical keyboard", "wireless earbuds", "portable charger", "desk lamp", "gaming console", "graphics card", "processor", "motherboard", "PC case", "cooling fan", "VR headset", "smart home hub", "robot vacuum", "air purifier", "electric toothbrush", "hair dryer", "coffee machine", "blender", "air fryer", "security camera", "projector", "smart bulb", "home printer", "label maker"], ["students", "remote work", "gaming", "video editing", "music production", "programming", "graphic design", "online classes", "streaming", "travel", "office use", "small business", "content creation", "photography", "everyday use", "the elderly", "kids", "architects", "writers", "podcasting", "blogging", "video calls", "digital art", "3D modeling", "crypto mining", "data science", "cybersecurity", "web development", "mobile development", "UI UX design", "home theater", "outdoor use", "budget builds", "professionals", "beginners"], ["2024", "2025", "2026", "2027"]]
}, {
  pattern: (a, b) => "how to " + a + " " + b + " at home",
  slots: [["make", "cook", "prepare", "bake", "grill", "roast", "fry", "steam", "smoke"], ["sourdough bread", "homemade pasta", "chocolate cake", "sushi rolls", "pizza dough", "fried rice", "banana bread", "chicken curry", "beef stew", "garlic bread", "pancakes", "French toast", "ramen noodles", "grilled cheese", "mashed potatoes", "apple pie", "cinnamon rolls", "cheesecake", "brownies", "croissants", "dumplings", "spring rolls", "tacos", "pad thai", "lasagna", "mac and cheese", "waffles", "muffins", "ice cream", "smoothie bowls", "pho bo", "bibimbap", "butter chicken", "hummus", "guacamole", "falafel", "paella", "ratatouille", "eggs benedict", "omelette", "roast chicken", "bbq ribs", "pork belly", "fish and chips", "steak frites"]]
}, {
  pattern: (a, b) => a + " tips for " + b + " as a beginner",
  slots: [["5", "7", "10", "12", "15", "20"], ["running", "swimming", "cycling", "hiking", "yoga", "meditation", "weightlifting", "rock climbing", "surfing", "skateboarding", "photography", "painting", "drawing", "writing", "coding", "guitar playing", "piano playing", "gardening", "cooking", "baking", "investing", "budgeting", "journaling", "public speaking", "learning chess", "learning a language"]]
}, {
  categories: [{
    pairs: [["iPhone", "Samsung Galaxy"], ["iPhone", "Google Pixel"], ["Samsung Galaxy", "Google Pixel"]],
    purposes: ["everyday use", "students", "photography", "gaming", "battery life", "camera quality"]
  }, {
    pairs: [["MacBook", "Windows laptop"], ["MacBook", "Surface Pro"], ["Chromebook", "Windows laptop"]],
    purposes: ["students", "programming", "video editing", "work", "content creation", "value for money"]
  }, {
    pairs: [["iPad", "Android tablet"], ["iPad", "Surface Pro"]],
    purposes: ["students", "drawing", "note taking", "reading", "productivity"]
  }, {
    pairs: [["Apple Watch", "Galaxy Watch"], ["Fitbit", "Apple Watch"]],
    purposes: ["fitness tracking", "everyday use", "running", "health monitoring"]
  }, {
    pairs: [["AirPods", "Sony headphones"], ["AirPods", "Galaxy Buds"], ["Bose", "Sony headphones"]],
    purposes: ["music", "noise cancelling", "working out", "commuting", "sound quality"]
  }, {
    pairs: [["PlayStation", "Xbox"], ["PlayStation", "Nintendo Switch"], ["PS5", "Xbox Series X"]],
    purposes: ["exclusive games", "families", "casual gaming", "competitive gaming"]
  }, {
    pairs: [["Spotify", "Apple Music"], ["Spotify", "YouTube Music"]],
    purposes: ["music discovery", "sound quality", "podcasts", "free users"]
  }, {
    pairs: [["Chrome", "Firefox"], ["Chrome", "Edge"]],
    purposes: ["privacy", "speed", "memory usage", "extensions"]
  }, {
    pairs: [["Windows", "macOS"], ["Windows", "Linux"]],
    purposes: ["programming", "gaming", "everyday use", "creative work"]
  }, {
    pairs: [["iOS", "Android"]],
    purposes: ["privacy", "customization", "app ecosystem", "everyday use"]
  }, {
    pairs: [["Netflix", "Disney Plus"], ["Netflix", "HBO Max"]],
    purposes: ["movies", "TV shows", "families", "documentaries"]
  }, {
    pairs: [["React", "Vue"], ["Python", "JavaScript"], ["TypeScript", "JavaScript"]],
    purposes: ["beginners", "web development", "large projects", "career growth"]
  }],
  build: function () {
    const cat = pick(this.categories);
    const pair = pick(cat.pairs);
    const [itemA, itemB] = Math.random() < 0.5 ? pair : [pair[1], pair[0]];
    return itemA + " vs " + itemB + " which is better for " + pick(cat.purposes);
  }
}, {
  pattern: a => "what are the health benefits of " + a,
  slots: [["green tea", "dark chocolate", "avocados", "blueberries", "salmon", "olive oil", "turmeric", "ginger", "garlic", "honey", "almonds", "oatmeal", "yogurt", "spinach", "sweet potatoes", "walking daily", "cold showers", "morning stretching", "drinking water", "deep breathing", "sleeping 8 hours", "intermittent fasting", "eating less sugar", "standing more", "laughing more"]]
}, {
  pattern: (a, b) => "how to learn " + a + " fast in " + b,
  slots: [["Python", "JavaScript", "Spanish", "French", "Japanese", "Korean", "guitar", "piano", "photography", "drawing", "cooking", "chess", "touch typing", "sign language", "web design", "video editing", "Excel", "Photoshop", "public speaking", "speed reading"], ["30 days", "3 months", "6 months", "one year", "2025", "2026"]]
}, {
  pattern: (a, b, c) => "top " + a + " places to visit in " + b + " " + c,
  slots: [["5", "7", "10", "15", "20"], ["Japan", "South Korea", "Vietnam", "Thailand", "Italy", "France", "Spain", "Greece", "Turkey", "Iceland", "Norway", "Switzerland", "New Zealand", "Australia", "Canada", "Mexico", "Peru", "Portugal", "Morocco", "Croatia", "Ireland", "Scotland", "Austria", "Czech Republic", "Indonesia"], ["2024", "2025", "2026"]]
}, {
  pattern: (a, b, c, d) => a + " " + b + " under " + c + " dollars " + d,
  slots: [["best", "top rated", "most popular", "affordable", "highly recommended"], ["wireless earbuds", "gaming mouse", "mechanical keyboard", "webcam", "portable speaker", "fitness tracker", "smart watch", "desk lamp", "backpack", "running shoes", "sunglasses", "water bottle", "phone case", "USB microphone", "noise cancelling headphones"], ["20", "30", "50", "75", "100", "150", "200", "500"], ["2025", "2026"]]
}, {
  pattern: a => "why do " + a + " explained simply",
  slots: [["leaves change color in autumn", "we dream when sleeping", "stars twinkle at night", "seasons change throughout the year", "volcanoes erupt", "earthquakes happen", "cats purr", "dogs wag their tails", "birds migrate south in winter", "humans need sleep", "we get hiccups", "onions make us cry", "the sky appear blue", "sunsets look red and orange", "we get goosebumps", "our fingers wrinkle in water", "ice float on water", "plants grow towards light", "the moon change shape", "we yawn when tired"]]
}, {
  pattern: (a, b) => "complete guide to " + a + " for beginners " + b,
  slots: [["indoor gardening", "watercolor painting", "film photography", "sourdough baking", "home brewing", "candle making", "pottery and ceramics", "leather crafting", "calligraphy", "birdwatching", "stargazing", "mountain biking", "kayaking", "trail running", "bouldering", "crochet and knitting", "origami", "aquascaping", "beekeeping", "mushroom foraging"], ["2025", "2026"]]
}, {
  pattern: a => "is " + a + " true or a myth",
  slots: [["eating carrots improves eyesight", "cracking knuckles causes arthritis", "we only use 10 percent of our brain", "goldfish have 3 second memory", "reading in dim light damages eyes", "coffee stunts your growth", "shaving makes hair grow thicker", "cold weather causes colds", "sugar makes children hyperactive", "humans swallow spiders in sleep", "breakfast is the most important meal", "lightning never strikes twice", "bats are blind", "bulls hate the color red", "touching a toad gives you warts", "swimming after eating is dangerous"]]
}, {
  pattern: (a, b, c) => a + " " + b + " ideas for " + c,
  slots: [["summer", "winter", "spring", "fall", "weekend", "rainy day", "holiday", "vacation"], ["outdoor activity", "craft", "recipe", "workout", "date", "party", "DIY project", "family fun", "self care", "adventure"], ["families", "couples", "kids", "teenagers", "adults", "seniors", "groups of friends", "solo travelers", "students", "stay at home parents"]]
}, {
  pattern: (a, b) => "how to fix " + a + " on " + b,
  slots: [["slow performance", "battery draining fast", "wifi not connecting", "overheating", "storage full", "apps crashing", "no sound", "camera not working", "screen flickering", "bluetooth not working"], ["iPhone", "Android phone", "Windows 11", "MacBook", "iPad", "Samsung Galaxy", "Windows laptop"]]
}, {
  pattern: (a, b, c) => "average " + a + " salary in " + b + " " + c,
  slots: [["software engineer", "data scientist", "product manager", "UI UX designer", "digital marketer", "nurse", "teacher", "civil engineer", "accountant", "sales manager", "DevOps engineer", "cybersecurity specialist", "AI researcher", "web developer", "content creator"], ["USA", "UK", "Canada", "Australia", "Germany", "Singapore", "Japan", "California", "Texas", "New York", "London", "Sydney", "Berlin", "Tokyo"], ["2024", "2025", "2026", "2027"]]
}, {
  pattern: a => "what is " + a + " and how does it work",
  slots: [["ChatGPT", "Claude AI", "Gemini AI", "Midjourney", "Stable Diffusion", "LLM", "neural network", "transformer model", "RAG", "AI agent", "computer vision", "vector database", "fine tuning AI models"]]
}, {
  pattern: (a, b) => a + " minute " + b + " workout at home",
  slots: [["10", "15", "20", "30", "45"], ["full body", "abs", "HIIT", "yoga", "pilates", "cardio", "stretching", "no equipment", "dumbbell only", "resistance band", "upper body", "lower body"]]
}, {
  pattern: a => "how to save money on " + a,
  slots: [["groceries", "rent", "electricity bill", "car insurance", "phone plan", "streaming subscriptions", "eating out", "gas", "travel", "clothing", "gym membership", "wedding", "healthcare"]]
}, {
  pattern: a => "how to start " + a + " with no experience",
  slots: [["a YouTube channel", "freelancing", "dropshipping", "a blog", "an Etsy shop", "a podcast", "affiliate marketing", "print on demand", "selling digital products", "social media management"]]
}, {
  pattern: (a, b) => "best " + a + " books to read in " + b,
  slots: [["science fiction", "fantasy", "self help", "psychology", "business", "history", "mystery", "thriller", "philosophy", "personal finance", "technology"], ["2025", "2026"]]
}, {
  pattern: (a, b) => "top " + a + " " + b + " movies of all time",
  slots: [["10", "15", "20", "25", "50"], ["action", "comedy", "horror", "sci-fi", "thriller", "animated", "documentary", "romance", "superhero", "Korean", "anime"]]
}, {
  pattern: (a, b) => "best " + a + " equipment for " + b,
  slots: [["home gym", "running", "yoga", "pilates", "swimming", "boxing", "martial arts", "tennis", "golf", "basketball", "soccer", "hiking", "camping", "fishing", "cycling", "mountain biking", "rock climbing", "skateboarding", "snowboarding", "skiing"], ["beginners", "kids", "teenagers", "seniors", "women", "men", "professionals", "home use", "outdoor use", "apartment living", "weight loss", "muscle gain", "stretching"]]
}, {
  pattern: (a, b, c) => a + " easy " + b + " recipes for " + c,
  slots: [["5", "10", "15", "20", "30"], ["breakfast", "lunch", "dinner", "snack", "dessert", "meal prep", "smoothie", "soup", "salad"], ["weight loss", "muscle building", "diabetes", "high blood pressure", "picky eaters", "college students", "busy moms", "lazy weekends", "summer days", "winter nights", "vegans", "keto diet", "paleo diet", "gluten free"]]
}, {
  pattern: (a, b, c) => "review " + a + " for " + b + " " + c,
  slots: [["iPhone 16", "Samsung Galaxy S25", "MacBook Air", "iPad Pro", "Sony WH-1000XM5", "Kindle Paperwhite", "DJI Mini 4 Pro", "Nintendo Switch 2", "Tesla Model 3", "Sony A7IV"], ["students", "photographers", "gamers", "business professionals", "content creators", "the elderly", "kids", "travelers", "vloggers", "developers"], ["2025", "2026"]]
}, {
  pattern: (a, b, c, d) => "top " + a + " " + b + " in " + c + " for " + d,
  slots: [["5", "7", "10", "15"], ["things to do", "places to visit", "restaurants to try", "cafes to work", "hotels to stay", "parks to relax", "museums to see", "shopping malls"], ["London", "New York", "Tokyo", "Paris", "Bangkok", "Seoul", "Singapore", "Berlin", "Rome", "Sydney"], ["families", "couples", "solo travelers", "backpackers", "luxury travelers", "digital nomads", "students", "kids"]]
}];
const VI_MULTI = [{
  pattern: (a, b, c, d) => a + " " + b + " cho " + c + " " + d,
  slots: [["laptop", "điện thoại", "tai nghe", "loa bluetooth", "chuột", "bàn phím", "màn hình", "máy tính bảng", "đồng hồ thông minh", "webcam", "micro", "sạc dự phòng", "USB", "ổ cứng", "router wifi", "máy ảnh", "camera hành trình", "máy tính để bàn", "máy game cầm tay", "máy lọc không khí", "robot hút bụi", "nồi chiên không dầu", "máy pha cà phê", "bàn phím cơ", "chuột gaming", "ghế công thái học", "đèn bàn học", "ổ cắm thông minh", "camera an ninh", "máy chiếu mini"], ["tốt nhất", "giá rẻ nhất", "đáng mua nhất", "chất lượng nhất", "bền nhất", "phổ biến nhất", "hiệu năng cao nhất", "đẹp nhất", "mỏng nhẹ nhất", "pin trâu nhất"], ["sinh viên", "dân văn phòng", "game thủ", "học online", "làm việc tại nhà", "dân thiết kế", "streamer", "người lớn tuổi", "trẻ em", "dân lập trình", "chụp ảnh", "quay phim", "vlogger", "người hay đi du lịch", "học sinh cấp 3", "dân kế toán", "người làm marketing"], ["2024", "2025", "2026", "2027"]]
}, {
  pattern: (a, b) => "cách nấu " + a + " ngon " + b,
  slots: [["phở bò", "bún bò Huế", "cơm tấm", "bún chả", "bánh xèo", "lẩu thái", "cháo gà", "canh chua", "bún riêu", "mì Quảng", "hủ tiếu Nam Vang", "cá kho tộ", "gà nướng mật ong", "thịt kho trứng", "bò lúc lắc", "gỏi cuốn", "chả giò", "bánh cuốn", "xôi gà", "chè bưởi", "bánh flan", "kem tự làm", "sinh tố", "nước ép trái cây", "bún đậu mắm tôm", "bún mắm", "lẩu dê", "bò nhúng giấm", "vịt nấu chao", "càng ghẹ rang muối", "ốc hương xào bơ", "miến xào cua", "sườn xào chua ngọt", "thịt đông", "nem rán"], ["tại nhà", "đơn giản", "cho người mới", "như ngoài hàng", "chuẩn vị", "kiểu truyền thống", "nhanh gọn", "cho cả nhà", "đãi tiệc", "ít béo", "cho người ăn kiêng", "ngoài sân vườn", "bằng nồi chiên không dầu"]]
}, {
  pattern: (a, b, c) => a + " mẹo " + b + " hiệu quả cho " + c,
  slots: [["5", "7", "10", "15"], ["học tiếng Anh", "giảm cân", "tiết kiệm tiền", "ngủ ngon", "tập thể dục", "giảm stress", "tăng năng suất", "chăm sóc da", "nấu ăn", "trồng rau", "nuôi cá", "chụp ảnh đẹp", "quản lý thời gian", "đọc sách", "viết blog"], ["người bận rộn", "sinh viên", "người mới bắt đầu", "gia đình trẻ", "người lớn tuổi", "dân văn phòng", "mẹ bỉm sữa"]]
}, {
  categories: [{
    pairs: [["iPhone", "Samsung"], ["iPhone", "Xiaomi"], ["Samsung", "Xiaomi"], ["OPPO", "Samsung"]],
    purposes: ["sinh viên", "chụp ảnh", "chơi game", "pin trâu", "giá rẻ", "người lớn tuổi"]
  }, {
    pairs: [["MacBook", "laptop Windows"], ["Asus", "Lenovo"], ["laptop Dell", "laptop HP"]],
    purposes: ["sinh viên", "lập trình", "thiết kế đồ họa", "dân văn phòng", "chỉnh sửa video"]
  }, {
    pairs: [["iPad", "máy tính bảng Android"]],
    purposes: ["học online", "vẽ", "ghi chú", "đọc sách", "xem phim"]
  }, {
    pairs: [["Spotify", "Apple Music"], ["YouTube Music", "Spotify"]],
    purposes: ["nghe nhạc Việt", "nghe nhạc quốc tế", "podcast", "chất lượng âm thanh"]
  }, {
    pairs: [["Grab", "Be"], ["Shopee", "Lazada"], ["Shopee", "Tiki"]],
    purposes: ["giá rẻ", "giao nhanh", "uy tín", "khuyến mãi nhiều"]
  }, {
    pairs: [["cà phê", "trà sữa"], ["cà phê", "trà xanh"], ["trà xanh", "nước ép"]],
    purposes: ["sức khỏe", "giảm cân", "buổi sáng", "giải khát mùa hè"]
  }, {
    pairs: [["yoga", "gym"], ["chạy bộ", "bơi lội"], ["chạy bộ", "đạp xe"]],
    purposes: ["giảm cân", "tăng cơ", "sức khỏe tim mạch", "giảm stress", "người mới"]
  }, {
    pairs: [["xe máy", "ô tô"], ["xe đạp", "xe điện"], ["xe máy", "xe điện"]],
    purposes: ["đi lại hàng ngày", "tiết kiệm xăng", "gia đình", "sinh viên"]
  }],
  build: function () {
    const cat = pick(this.categories);
    const pair = pick(cat.pairs);
    const [itemA, itemB] = Math.random() < 0.5 ? pair : [pair[1], pair[0]];
    return itemA + " hay " + itemB + " tốt hơn cho " + pick(cat.purposes);
  }
}, {
  pattern: (a, b, c) => "du lịch " + a + " " + b + " " + c,
  slots: [["Đà Lạt", "Phú Quốc", "Nha Trang", "Hội An", "Sapa", "Hạ Long", "Huế", "Đà Nẵng", "Quy Nhơn", "Vũng Tàu", "Côn Đảo", "Mũi Né", "Cần Thơ", "Ninh Bình", "Phong Nha", "Nhật Bản", "Hàn Quốc", "Thái Lan", "Singapore", "Bali", "Đài Loan", "Trung Quốc", "Pháp", "Ý", "Thụy Sĩ", "Úc", "Mỹ", "Canada", "Hà Giang", "Mộc Châu", "Yên Bái", "Pleiku", "Buôn Ma Thuột"], ["mùa hè", "mùa đông", "tháng 3", "tháng 6", "tháng 9", "tháng 12", "cuối tuần", "dịp lễ", "Tết", "mùa hoa dã quỳ", "mùa lúa chín", "mùa lá đỏ", "mùa tuyết rơi", "mùa biển đẹp"], ["nên đi đâu", "ăn gì ngon", "ở đâu rẻ", "đi bằng gì", "tốn bao nhiêu", "mặc gì đẹp", "cần chuẩn bị gì", "chơi gì vui", "mua quà gì", "kinh nghiệm đi tự túc", "đi với người yêu", "đi với gia đình", "review thực tế", "lịch trình chi tiết"]]
}, {
  pattern: a => "lợi ích của " + a + " đối với sức khỏe",
  slots: [["trà xanh", "mật ong", "nghệ", "gừng", "tỏi đen", "hạt chia", "yến mạch", "bơ", "cá hồi", "dầu oliu", "sữa chua", "rau bina", "khoai lang", "quả mọng", "vitamin C", "dầu dừa", "rau má", "nước chanh", "bí đỏ", "đậu nành", "chạy bộ buổi sáng", "tập yoga mỗi ngày", "thiền 10 phút", "ngủ đủ giấc", "uống nhiều nước", "tắm nước lạnh", "đi bộ sau ăn"]]
}, {
  pattern: (a, b) => "cách học " + a + " nhanh cho " + b,
  slots: [["tiếng Anh", "tiếng Nhật", "tiếng Hàn", "tiếng Trung", "lập trình Python", "lập trình JavaScript", "thiết kế đồ họa", "chỉnh sửa video", "chụp ảnh", "đàn guitar", "đàn piano", "nấu ăn", "cờ vua", "Excel", "Photoshop", "vẽ tranh", "viết content", "marketing"], ["người mới bắt đầu", "sinh viên", "người đi làm", "trẻ em", "người lớn tuổi", "ai cũng làm được"]]
}, {
  pattern: (a, b) => "review " + a + " có tốt không " + b,
  slots: [["iPhone 16", "Samsung Galaxy S25", "MacBook Air M4", "iPad Air", "AirPods Pro", "Galaxy Buds", "Apple Watch", "Galaxy Watch", "Sony WH-1000XM5", "Xiaomi 15", "OPPO Find X", "laptop Asus", "laptop Lenovo", "nồi chiên không dầu Philips", "robot hút bụi Xiaomi", "loa Marshall", "máy pha cà phê DeLonghi", "ghế công thái học"], ["2025", "2026"]]
}, {
  pattern: a => a + " là gì và hoạt động như thế nào",
  slots: [["trí tuệ nhân tạo AI", "blockchain", "tiền điện tử Bitcoin", "ChatGPT", "machine learning", "cloud computing", "NFT", "metaverse", "mạng 5G", "IoT", "thực tế ảo VR", "năng lượng mặt trời", "xe điện", "CRISPR", "DNA", "hố đen vũ trụ", "cực quang", "bảo hiểm nhân thọ", "quỹ ETF", "lãi kép", "chứng khoán phái sinh"]]
}, {
  pattern: (a, b) => a + " món ăn phải thử khi đến " + b,
  slots: [["5", "7", "10", "15", "20"], ["Hà Nội", "Sài Gòn", "Đà Nẵng", "Huế", "Hội An", "Nha Trang", "Đà Lạt", "Cần Thơ", "Hải Phòng", "Quy Nhơn", "Phú Quốc", "Nhật Bản", "Hàn Quốc", "Thái Lan", "Singapore", "Đài Loan"]]
}, {
  pattern: (a, b) => "so sánh giá " + a + " chính hãng " + b,
  slots: [["iPhone 16 Pro Max", "Samsung Galaxy S25 Ultra", "MacBook Air M4", "iPad Pro M4", "AirPods Pro 3", "Apple Watch Ultra", "laptop gaming Asus", "tivi OLED LG", "xe điện VinFast"], ["2025", "2026"]]
}, {
  pattern: a => "cách chăm sóc " + a + " đúng cách",
  slots: [["da mặt mùa hè", "tóc hư tổn", "da dầu mụn", "da nhạy cảm", "răng miệng", "cây cảnh trong nhà", "chó con", "mèo con", "cá cảnh"]]
}, {
  pattern: (a, b, c) => "top " + a + " phim " + b + " hay nhất " + c,
  slots: [["10", "15", "20", "25", "50"], ["hành động", "kinh dị", "hài hước", "tình cảm", "viễn tưởng", "hoạt hình", "anime", "Hàn Quốc", "Marvel", "trinh thám"], ["trên Netflix", "trên Disney Plus", "mọi thời đại", "2025", "2024"]]
}, {
  pattern: (a, b) => "cách kiếm tiền online " + a + " cho " + b,
  slots: [["bằng viết blog", "bằng YouTube", "bằng TikTok", "bằng freelance", "bằng affiliate", "bằng bán hàng Shopee", "bằng thiết kế", "bằng dạy tiếng Anh"], ["sinh viên", "người đi làm", "mẹ bỉm sữa", "người mới bắt đầu", "không cần vốn"]]
}, {
  pattern: a => "nuôi " + a + " cần biết những gì",
  slots: [["chó Corgi", "chó Poodle", "chó Husky", "chó Golden", "chó Shiba", "mèo Anh lông ngắn", "mèo Ba Tư", "mèo ta", "hamster", "thỏ", "cá vàng", "cá Betta", "rùa", "vẹt"]]
}, {
  pattern: a => "cách làm " + a + " tại nhà đơn giản",
  slots: [["nến thơm", "xà phòng handmade", "kem dưỡng da", "đồ decor", "khung ảnh", "vòng tay handmade", "túi vải tote", "đèn ngủ", "chậu cây mini"]]
}, {
  pattern: (a, b, c) => a + " quán " + b + " ngon " + c,
  slots: [["5", "7", "10", "15", "20"], ["cà phê", "trà sữa", "phở", "bún bò", "lẩu", "nướng", "hải sản", "ăn vặt", "kem", "pizza", "sushi", "cơm tấm", "bún đậu", "chè", "ốc", "bánh mì", "bún chả", "hủ tiếu", "mì cay", "dimsum", "steak"], ["Sài Gòn", "Hà Nội", "Đà Nẵng", "Đà Lạt", "Nha Trang", "Huế", "Cần Thơ", "gần đây", "quận 1", "quận 7", "Cầu Giấy", "Hoàn Kiếm", "view đẹp", "giá rẻ", "nổi tiếng TikTok"]]
}, {
  pattern: (a, b, c) => a + " ý tưởng kinh doanh " + b + " " + c,
  slots: [["5", "10", "15", "20", "50", "99"], ["online", "tại nhà", "quán cà phê", "trà sữa", "đồ ăn vặt", "thời trang", "mỹ phẩm", "nông sản", "đồ handmade", "dịch vụ", "đồ điện tử", "phụ kiện thú cưng", "cây cảnh mini"], ["vốn ít", "không cần vốn", "lợi nhuận cao", "cho sinh viên", "cho mẹ bỉm", "ở nông thôn", "ít rủi ro", "hot nhất hiện nay", "bền vững"]]
}, {
  categories: [{
    actions: ["mua", "thuê", "đầu tư", "bán"],
    objects: ["nhà phố", "chung cư", "đất nền", "ô tô cũ", "xe máy cũ", "laptop cũ", "đồ cổ"]
  }, {
    actions: ["sửa chữa"],
    objects: ["nhà phố", "chung cư", "ô tô cũ", "xe máy cũ", "laptop cũ"]
  }, {
    actions: ["xem phong thủy"],
    objects: ["nhà phố", "đất nền", "chung cư"]
  }],
  locations: ["ở Sài Gòn", "ở Hà Nội", "ở Đà Nẵng", "giá rẻ", "an toàn", "tiết kiệm", "tránh bị lừa", "chính chủ"],
  build: function () {
    const cat = pick(this.categories);
    return "kinh nghiệm " + pick(cat.actions) + " " + pick(cat.objects) + " " + pick(this.locations);
  }
}, {
  categories: [{
    acts: ["chụp ảnh đẹp", "sống ảo", "tụ tập bạn bè", "ngắm hoàng hôn"],
    auds: ["giới trẻ", "sinh viên", "cặp đôi", "khách du lịch", "người yêu chụp ảnh", "dân văn phòng"]
  }, {
    acts: ["hẹn hò lãng mạn"],
    auds: ["cặp đôi", "giới trẻ", "người yêu chụp ảnh"]
  }, {
    acts: ["ăn uống ngon", "vui chơi giải trí"],
    auds: ["gia đình có trẻ nhỏ", "khách du lịch", "sinh viên", "dân văn phòng"]
  }, {
    acts: ["làm việc yên tĩnh"],
    auds: ["dân văn phòng", "sinh viên", "freelancer"]
  }],
  locations: ["Sài Gòn", "Hà Nội", "Đà Lạt", "Đà Nẵng", "Vũng Tàu", "Phú Quốc", "Nha Trang"],
  numbers: ["5", "7", "10", "15"],
  build: function () {
    const cat = pick(this.categories);
    return pick(this.numbers) + " địa điểm " + pick(cat.acts) + " tại " + pick(this.locations) + " cho " + pick(cat.auds);
  }
}, {
  pattern: (a, b, c) => "so sánh " + a + " và " + b + " về " + c,
  slots: [["iPhone 16", "Samsung S25", "Xiaomi 15", "Oppo Find X"], ["iPhone 15", "Samsung S24", "Google Pixel 9", "Xiaomi 14"], ["thời lượng pin", "khả năng chụp ảnh", "hiệu năng chơi game", "độ sáng màn hình", "tốc độ sạc", "độ bền", "giá trị sử dụng", "thiết kế"]]
}, {
  pattern: (a, b, c) => "mức lương " + a + " tại " + b + " mới nhất " + c,
  slots: [["lập trình viên", "kế toán", "nhân viên kinh doanh", "designer", "giáo viên tiếng Anh", "bác sĩ", "kỹ sư xây dựng", "marketing manager", "shipper", "tài xế công cộng", "đầu bếp", "hướng dẫn viên du lịch", "biên tập viên", "quản trị nhân sự"], ["Hà Nội", "TPHCM", "Đà Nẵng", "Bình Dương", "Đồng Nai", "Cần Thơ", "Hải Phòng", "Bắc Ninh", "Lâm Đồng"], ["2024", "2025", "2026", "2027"]]
}, {
  pattern: (a, b, c) => "bài tập " + a + " cho " + b + " trong " + c,
  slots: [["giảm mỡ bụng", "tăng cơ tay", "chân thon gọn", "eo thon", "vai rộng", "ngực nở", "mông đùi", "toàn thân", "cardio đốt mỡ", "plank", "squat"], ["nam giới", "nữ giới", "người mới bắt đầu", "mẹ sau sinh", "dân văn phòng", "người trên 40 tuổi", "thanh thiếu niên"], ["10 phút", "15 phút", "20 phút", "30 phút", "7 ngày", "30 ngày"]]
}, {
  pattern: (a, b) => "cách trồng " + a + " tại nhà " + b,
  slots: [["rau mùi", "hành lá", "ớt", "cà chua", "rau muống", "xà lách", "bạc hà", "húng quế", "gừng", "nghệ", "sả", "rau dền", "mồng tơi", "dưa leo", "bí đao", "đu đủ", "chanh", "cam", "bưởi", "hoa hồng", "hoa lan", "hoa cúc", "hoa ly", "sen đá", "xương rồng"], ["trong chậu", "bằng thùng xốp", "thủy canh", "trên ban công", "trên sân thượng", "không cần đất", "từ hạt", "từ cành giâm", "dễ sống", "cho người mới"]]
}, {
  pattern: (a, b, c) => "giá " + a + " " + b + " mới nhất " + c,
  slots: [["xe máy", "ô tô", "điện thoại", "laptop", "tivi", "máy lạnh", "tủ lạnh", "máy giặt"], ["Honda", "Yamaha", "VinFast", "Toyota", "Samsung", "iPhone", "OPPO", "Xiaomi", "Asus", "Lenovo", "LG", "Panasonic", "Daikin", "Toshiba"], ["2025", "2026"]]
}, {
  pattern: (a, b, c) => "thực đơn ăn " + a + " cho " + b + " " + c,
  slots: [["giảm cân", "tăng cân", "sạch eat clean", "keto", "low carb", "chay", "giàu protein", "ít muối", "dành cho người tiểu đường"], ["người mới bắt đầu", "phụ nữ mang thai", "người tập gym", "trẻ em", "người cao tuổi", "nhân viên văn phòng", "sinh viên ít tiền"], ["1 tuần", "1 tháng", "hiệu quả", "đơn giản dễ làm"]]
}];
const EN_SHORT = ["facebook login", "youtube", "weather today", "news", "gmail", "amazon", "translate", "google translate", "tiktok", "twitter", "instagram", "reddit", "pinterest", "netflix", "local weather", "calculator", "speed test", "currency converter", "bitcoin price", "gold price", "stock market", "apple stock", "tesla stock", "movie theater near me", "restaurants near me", "pizza near me", "coffee shop", "starbucks", "mcdonalds", "walmart", "target", "best buy", "home depot", "ebay", "apple store", "cheap flights", "hotels", "booking", "airbnb", "uber", "delivery", "doordash", "zillow", "apartments for rent", "jobs near me", "indeed", "linkedin", "resume template", "cover letter", "calendar 2026", "timer 10 minutes", "stopwatch", "ip address", "my ip", "wifi speed test", "zoom download", "discord", "spotify web", "apple music", "sound cloud", "imdb", "rotten tomatoes", "horoscope today", "solitaire", "sudoku", "chatgpt", "openai", "canva", "youtube to mp3", "video downloader"];
const VI_SHORT = ["facebook", "youtube", "google dịch", "shopee", "lazada", "tiki", "tik tok", "thời tiết hôm nay", "báo mới", "tin tức", "giá vàng sjc", "giá xăng hôm nay", "cáp quang trúng mập", "xổ số miền bắc", "tỷ số bóng đá", "ngoại hạng anh", "phim mới", "phim hay", "nhạc trẻ", "nhạc tik tok", "mp3 zing", "nhaccuatui", "truyện tranh", "đọc báo", "vnexpress", "dân trí", "tuổi trẻ", "soha", "zalo pc", "messenger web", "chat gpt", "canva", "capcut", "shopee vn", "tổng đài viettel", "đăng nhập fb", "dự báo thời tiết", "vietlott hôm nay", "giá coin", "dịch tiếng anh", "google map", "đường đi", "xe khách hà nội", "đặt vé máy bay", "đồ ăn gần đây", "giao hàng tiết kiệm", "tra mã vận đơn", "tiktok shop", "iphone 16", "iphone 15 pro max", "samsung s24 ultra", "laptop cũ", "giày thể thao", "váy đẹp", "son mac", "dầu gội", "sữa rửa mặt", "trà sữa", "highland coffee", "tiệm bánh", "ngân hàng acb", "tỷ giá mb bank", "lãi suất vietcombank", "đổi mật khẩu wifi", "speedtest", "unikey", "nhạc bolero", "nhạc lofi chill", "phim chiếu rạp", "lịch chiếu phim cgv", "nhà thuốc tây", "bệnh viện gần nhất", "chợ tốt", "máy tính casio", "kênh 14", "thế giới di động", "điện máy xanh", "nguyễn kim", "fpt shop", "viettel store", "cellphones", "đăng ký mạng viettel", "đăng ký 4g mobifone", "vinaphone", "vietnamobile", "zalo web", "tải zalo", "gg dịch", "gg map", "tìm đường", "tra cứu mnv", "cảnh sát giao thông", "đóng tiền điện", "nạp tiền điện thoại", "ví momo", "zalopay", "vnpay", "vietinbank ipay", "agribank", "techcombank", "bidv", "vpbank", "tpbank", "sacombank", "shinhan bank", "mở thẻ tín dụng", "vay tiền online", "cầm đồ f88", "bảng giá chứng khoán", "vndirect", "ssi", "tcbs", "mua bán đất", "thuê phòng trọ", "thuê nhà nguyên căn", "chợ phiên", "mua chó cảnh", "mèo anh lông ngắn", "đồ ăn cho mèo", "cát sứ cho mèo", "pate cho mèo", "áo thun nam", "quần jean nữ", "đầm dự tiệc", "áo khoác gió", "áo phông", "giày sneaker", "giày nike", "giày adidas chính hãng", "dép cross", "túi xách", "kính mát", "đồng hồ nam", "đồng hồ cặp", "nước hoa charme", "son 3ce", "kem chống nắng", "nước tẩy trang", "kem dưỡng da", "serum vitamin c", "sữa tắm cá ngựa", "kem đánh răng", "bàn chải điện", "máy sấy tóc", "máy xay sinh tố", "nồi chiên không dầu", "tủ lạnh", "máy giặt", "máy lạnh", "quạt trần", "bếp từ", "bộ nồi inox", "chảo chống dính", "chén dĩa", "bàn ghế gỗ", "sofa phòng khách", "giường ngủ", "tủ quần áo", "bàn trang điểm", "xe máy cũ", "xe honda sh", "xe vision", "xe air blade", "xe wave", "phụ tùng xe máy", "mũ bảo hiểm", "nhớt xe máy", "sửa xe gần đây", "địa điểm ăn uống", "món ngon mỗi ngày", "cách làm bánh flan", "nấu thịt kho tàu", "gà rán kfc", "jollibee", "pizza hut", "the pizza company", "bún đậu mắm tôm", "phở hà nội", "bún bò huế", "bún chả", "hủ tiếu gõ", "chè thái", "xem phim ngôn tình", "phim hành động", "phim khoa học viễn tưởng", "phim ma", "anime hay", "truyện ngôn tình", "doc truyen online", "nettruyen", "truyenfull", "game vui", "liên quân mobile", "pubg mobile", "free fire", "tốc chiến", "play together", "roblox", "cách chơi cờ vua", "rubik 3x3", "cách giải rubik", "tin giải trí", "sơn tùng mtp", "jack", "độ mixi", "pewpew", "xem bóng đá trực tiếp", "mitom tv", "xoilac tv", "vebo tv", "highlight bóng đá", "mu vs arsenal", "real madrid", "barcelona", "tử vi hôm nay", "cung hoàng đạo", "giải mã giấc mơ", "xem bói tình duyên", "xem ngày tốt", "lịch vạn niên", "chúc mừng sinh nhật", "thơ hay", "ca dao tục ngữ", "lời bài hát", "hợp âm guitar", "karaoke nhạc vàng", "xem lịch âm", "ngày rằm tháng tư", "tết nguyên đán", "mâm ngũ quả", "địa điểm du lịch đà lạt", "tour sapa", "vé máy bay phú quốc", "homestay vũng tàu", "khách sạn nhatrang", "bản đồ việt nam", "google earth", "dân số việt nam", "gdp việt nam", "tổng thống mỹ", "chiến tranh thế giới", "lịch sử việt nam", "toán lớp 1", "giải bài tập toán", "học tiếng anh online", "voca.vn", "duolingo", "tienganh123", "iol", "toeic", "đăng ký thi ielts", "mẹo thi bằng lái xe máy", "cà phê sữa đá", "bún bò huế", "phở bò", "cơm tấm", "pizza hut", "kfc", "lotteria", "gà rán", "mì cay", "bánh mì thịt", "bún chả hà nội", "lẩu thái", "buffet hải sản", "vé tàu hoả", "vietjet air", "bamboo airways", "vietnam airlines", "khách sạn đà lạt", "homestay vũng tàu", "thuê xe máy", "taxi mai linh", "xanh sm", "grab bike", "gojek", "phòng gym gần đây", "tập yoga tại nhà", "nhà thuốc long châu", "pharmacity", "thuốc trị cảm cúm", "đau dạ dày", "mẹo chữa rụng tóc", "khám sức khỏe tổng quát", "liên quân mobile", "tốc chiến", "pubg mobile", "vương giả vinh diệu", "fifa online 4", "genshin impact", "steam", "discord", "tài khoản netflix", "vieon", "fpt play", "tv360", "từ điển anh việt", "cách viết cv", "tìm việc làm", "topcv", "vieclam24h", "việt nam works", "khóa học tiếng anh", "luyện thi toeic", "tự học ielts", "giải bài tập toán", "văn mẫu", "nệm cao su", "rèm cửa", "giấy dán tường", "cây cảnh để bàn", "máy lọc nước", "robot hút bụi", "máy rửa bát", "bóng đèn led", "ổ cắm điện thông minh", "dụng cụ sửa xe", "review phim", "tóm tắt phim", "phim ma kinh dị", "phim hài việt nam", "hài hoài linh", "nhạc vàng", "nhạc thiền", "podcast hay", "sách nói", "truyện ngôn tình", "truyện trinh thám", "mã giảm giá shopee", "mã freeship lazada", "săn sale tiktok", "hướng dẫn hoàn tiền", "iphone 13 cũ", "macbook air m1", "chuột không dây", "bàn phím cơ", "tai nghe bluetooth", "ốp lưng điện thoại", "sạc dự phòng", "kính cường lực", "usb 64gb", "thẻ nhớ micro sd", "cách làm trà đào", "bánh mì xíu mại", "quán nướng bbq", "lẩu bò ba toa", "gà ủ muối", "du lịch thái lan", "visa hàn quốc", "tour phú quốc", "cẩm nang phượt", "vé cáp treo", "bảo hiểm y tế", "dấu hiệu sốt xuất huyết", "thuốc nhỏ mắt rohto", "vitamin d3", "đau mỏi vai gáy", "giá bitcoin hôm nay", "mở tài khoản chứng khoán", "vay thế chấp", "gửi tiết kiệm online", "app quản lý tài chính", "thiết kế nội thất", "sơn nhà màu gì đẹp", "cách trồng hoa hồng", "mẹo vặt nhà bếp", "thức ăn cho chó", "học lập trình web", "cách tạo extension", "thuê vps giá rẻ", "cài rom lineageos", "tải vương giả vinh diệu ios", "lỗi netflix màn hình đen", "cập nhật windows 11", "driver nvidia gtx 1060", "cách fake ip", "trình duyệt antidetect", "review sách hay", "tâm lý học hành vi", "sách kỹ năng sống", "truyện ma nguyễn ngọc ngạn", "nhạc acoustic", "đăng ký grab", "tra cứu phạt nguội", "thi bằng lái xe máy", "mua ô tô trả góp", "camera hành trình", "quà sinh nhật cho nam", "quà tặng mẹ 8/3", "đặt hoa khai trương", "nhà hàng tiệc cưới", "chụp ảnh kỷ yếu", "thực đơn giảm cân", "các bước skincare", "màu tóc nhuộm sáng da", "tiệm nail gần đây", "phòng xông hơi", "ngữ pháp tiếng anh", "từ vựng ielts theo chủ đề", "phần mềm học từ vựng", "cách phát âm chuẩn", "giải toán lớp 12", "sân cầu lông", "vợt cầu lông yonex", "kỹ thuật bơi lội", "giày đá bóng sân cỏ nhân tạo", "thảm tập yoga", "tin tức showbiz", "hậu trường phim", "chương trình thực tế", "rap việt mùa mới", "show âm nhạc", "giá đất thủ đức", "giá nhà quận 7", "thuê trọ quận bình thạnh", "xem tử vi tuổi tý", "tuổi sửu hợp màu gì", "tuổi dần hợp tuổi nào", "cách đổi avatar facebook", "tải nhạc chuông điện thoại", "hình nền điện thoại đẹp", "cách gấp hạc giấy", "cách xếp quần áo gọn", "dọn dẹp tủ lạnh", "chăm mèo ốm", "cách tắm cho chó", "mèo bị tiêu chảy uống gì", "giá gạo ST25 hôm nay", "giá cá tra fillet", "giá rau xanh chợ đầu mối", "thể dục buổi sáng cho người già", "bài tập mắt cho dân văn phòng", "cách làm slime không cần keo", "trò chơi dân gian cho trẻ em", "phim hoạt hình doraemon mới nhất", "phim conan detective tập mới", "tải game minecraft", "cách xây nhà trong minecraft", "siêu thị bách hóa xanh", "cửa hàng tiện lợi gs25", "vinmart giao hàng", "dịch vụ giao hàng nhanh", "grab express giao hàng", "lalamove giá bao nhiêu", "nước rửa tay khô", "khẩu trang y tế", "nhiệt kế điện tử", "đặt phòng khách sạn agoda", "booking.com review", "traveloka ưu đãi", "mẹo ngủ ngon ban đêm", "cách hạ sốt nhanh cho trẻ", "thuốc giảm đau panadol", "nến thơm bath and body", "tinh dầu tràm gió", "dầu dừa nguyên chất", "máy đo huyết áp omron", "cân sức khỏe điện tử", "máy massage cổ vai gáy", "loa jbl flip", "loa marshall acton", "loa bluetooth dưới 500k", "nấu mì gói trứng", "trứng chiên nước mắm", "cá hồi áp chảo", "du lịch côn đảo", "vé tàu đi côn đảo", "resort côn đảo sang chảnh", "đánh giá xe vinfast vf5", "so sánh vinfast vf5 và vf6", "thuê xe tự lái sài gòn", "giá thuê xe 7 chỗ có tài", "xét nghiệm máu ở đâu", "khám sức khỏe đi làm", "tiêm vaccine cúm ở đâu", "cách chế biến atiso đà lạt", "trà atiso túi lọc", "mứt dâu đà lạt", "hôm nay thứ mấy", "ngày hôm nay là ngày bao nhiêu", "mấy giờ rồi", "tỷ giá usd hôm nay", "tỷ giá euro vietcombank", "tỷ giá won hàn quốc", "giá vàng 9999 hôm nay", "giá vàng pnj hôm nay", "giá vàng nhẫn trơn", "lãi suất tiết kiệm agribank", "lãi suất gửi bidv", "lãi suất vietcombank 2025", "kết quả xổ số miền nam", "xổ số miền trung hôm nay", "kết quả xsmb", "dự báo thời tiết hà nội", "thời tiết sài gòn 3 ngày tới", "thời tiết đà nẵng cuối tuần", "bảng xếp hạng v league", "ngoại hạng anh vòng hôm nay", "lịch thi đấu world cup", "mu vs liverpool trực tiếp", "barca vs real trực tiếp", "chelsea vs arsenal", "bóng đá việt nam hôm nay", "đội tuyển việt nam", "lịch thi đấu aff cup", "cách làm căn cước công dân", "đăng ký khai sinh online", "thủ tục làm hộ chiếu", "tra cứu bhxh online", "rút bhxh một lần", "mức đóng bhxh tự nguyện", "cách kê khai thuế thu nhập cá nhân", "cách hoàn thuế tncn", "mã số thuế cá nhân tra cứu", "đăng ký tạm trú online", "khai báo tạm vắng", "cấp lại sổ hộ khẩu", "giá điện tháng 4", "tra cứu hóa đơn điện", "đóng tiền nước online", "cách tính tiền điện bậc thang", "giá điện kinh doanh 2025", "cách nấu cháo cho bé ăn dặm", "thực đơn ăn dặm 6 tháng", "sữa công thức cho trẻ sơ sinh", "cách cho con bú đúng cách", "dấu hiệu sắp sinh", "đau bụng khi mang thai tháng cuối", "vắc xin 5 trong 1 cho bé", "lịch tiêm chủng trẻ sơ sinh", "review khóa học tiếng anh topica", "học phí ila", "trung tâm ielts uy tín", "đề thi thử toán 2025", "văn mẫu lớp 12 nghị luận xã hội", "công thức lượng giác", "soạn văn lớp 9", "bảng tuần hoàn hóa học", "công thức vật lý 11", "đáp án đề thi tốt nghiệp thpt 2025", "điểm chuẩn đại học", "tra cứu điểm thi thpt", "cách viết đơn xin nghỉ phép", "mẫu cv xin việc chuẩn", "kỹ năng phỏng vấn", "lương bao nhiêu là đủ sống ở sài gòn", "chi phí sinh hoạt hà nội", "thuê phòng giá rẻ tp hcm", "vay tín chấp ngân hàng", "vay thế chấp sổ đỏ", "lãi suất vay mua nhà", "cách đầu tư chứng khoán cho người mới", "quỹ mở là gì", "trái phiếu doanh nghiệp", "bitcoin giá bao nhiêu", "ethereum hôm nay", "binance đăng ký", "đau bụng bên phải là bệnh gì", "triệu chứng covid mới nhất", "cách trị ho cho trẻ", "sốt xuất huyết có nguy hiểm không", "đau dạ dày uống thuốc gì", "trào ngược dạ dày", "khám tổng quát ở đâu tốt", "bệnh viện đa khoa tâm anh", "bệnh viện vinmec", "phòng khám da liễu", "nha khoa quốc tế", "lắp răng sứ giá bao nhiêu", "giảm cân nhanh 1 tuần", "thực đơn keto 7 ngày", "bài tập giảm mỡ bụng", "yoga cho người mới bắt đầu", "gym cho nữ giảm cân", "hít thở đúng cách", "cách chăm sóc da mụn", "trị thâm mụn tại nhà", "serum hàn quốc tốt", "review the ordinary", "cosrx review", "mặt nạ giấy tốt", "son lì lâu trôi", "son dior rouge", "son mac ruby woo", "váy xòe dự tiệc", "đầm body ôm", "áo dài cách tân", "giày cao gót đi làm", "túi xách công sở", "đồng hồ casio nữ", "mua sắm online uy tín", "mã giảm giá shopee hôm nay", "flash sale tiki", "đăng ký shopee food", "grabfood khuyến mãi", "baemin đà nẵng", "cách nấu phở bò miền bắc", "nước lèo phở ngon", "cách làm bún bò huế", "cơm gà hải nam", "bún riêu cua đồng", "bánh canh cua", "nộm hoa chuối", "gỏi xoài xanh", "salad ức gà giảm cân", "trà sữa tự làm tại nhà", "cà phê muối", "cà phê trứng hà nội", "bánh trung thu 2025", "bánh kem sinh nhật đẹp", "trái cây nhập khẩu", "nhà cho thuê quận 2", "bán căn hộ vinhomes", "đất nền bình dương", "giá xăng ron 95 hôm nay", "giá dầu diesel", "giá gas bình 12kg", "đăng kiểm xe ô tô", "phí trước bạ xe máy", "gia hạn đăng ký xe", "vé máy bay tết 2026", "vietjet khuyến mãi", "đặt vé bamboo airways", "vé tàu sài gòn hà nội", "giờ tàu se1", "ga sài gòn", "trường mầm non gần đây", "học phí rmit", "trường quốc tế tp hcm", "du học nhật bản tự túc", "học bổng hàn quốc", "đi xuất khẩu lao động đài loan", "ảnh thẻ online", "chỉnh ảnh photoshop online", "ghép ảnh đẹp", "tạo qr code miễn phí", "rút gọn link", "chuyển file ảnh sang pdf", "cách tải video tiktok không logo", "cách tải nhạc youtube mp3", "cách quay màn hình iphone", "sửa lỗi máy tính không lên màn hình", "cài win 11 không cần microsoft account", "reset iphone quên mật khẩu", "driver máy in canon", "kết nối wifi cho laptop", "bluetooth không nhận tai nghe", "meme hài hước", "status thả thính", "caption instagram chất", "stt buồn về tình yêu", "thơ tình hay", "lời chúc 8/3", "phim hàn 2025 đang hot", "xem phim vietsub", "anime one piece tập mới", "bí ẩn tam giác quỷ bermuda", "vụ mất tích kỳ lạ", "ufo có thật không", "luật giao thông mới 2025", "mức phạt vượt đèn đỏ", "không đội mũ bảo hiểm phạt bao nhiêu", "tai nạn giao thông hôm nay", "vụ án hình sự nổi bật", "tin nóng 24h"];
function buildMultiSlot(template) {
  if (template.build) {
    return template.build();
  }
  const pickedArgs = template.slots.map(a => pick(a));
  return template.pattern(...pickedArgs);
}
const VI_PREFIXES = ["", "", "", "", "", "", "", "tìm hiểu ", "tra cứu ", "cách ", "mua "];
const VI_SUFFIXES = ["", "", "", "", "", "", "", " ở đâu", " năm nay", " mới nhất", " giá bao nhiêu", " là gì"];
const EN_PREFIXES = ["", "", "", "", "", "", "how to ", "what is ", "best "];
const EN_SUFFIXES = ["", "", "", "", "", "", " near me", " online", " guide", " price"];
function naturalize(keyword, lang) {
  if (Math.random() > 0.1) {
    return keyword;
  }
  if (lang === "vi") {
    return pick(VI_PREFIXES) + keyword + pick(VI_SUFFIXES);
  } else {
    return pick(EN_PREFIXES) + keyword + pick(EN_SUFFIXES);
  }
}
function generateKeyword(langMode = "both") {
  const roll = Math.random();
  let targetLang = langMode;
  if (targetLang === "both") {
    targetLang = Math.random() < 0.5 ? "en" : "vi";
  }
  if (roll < 0.3) {
    const shortPool = targetLang === "en" ? EN_SHORT : VI_SHORT;
    return pick(shortPool);
  }
  if (roll < 0.75) {
    const multiPool = targetLang === "en" ? EN_MULTI : VI_MULTI;
    const rawKeyword = buildMultiSlot(pick(multiPool));
    return naturalize(rawKeyword, targetLang);
  }
  let templatePool = TEMPLATES;
  if (langMode === "en") {
    templatePool = EN_TEMPLATES;
  } else if (langMode === "vi") {
    templatePool = VI_TEMPLATES;
  }
  const chosenTemplate = pick(templatePool);
  if (chosenTemplate.build) {
    return chosenTemplate.build();
  }
  const chosenSlot = chosenTemplate.slots ? pick(chosenTemplate.slots) : null;
  return chosenTemplate.pattern(chosenSlot);
}
function generateUniqueKeyword(usedList = [], langMode = "both") {
  const usedSet = new Set(usedList);
  let candidate;
  let attempts = 0;
  const maxAttempts = 50;
  do {
    candidate = generateKeyword(langMode);
    attempts++;
  } while (usedSet.has(candidate) && attempts < maxAttempts);
  return candidate;
}
function getTotalKeywordCount(langMode = "both") {
  let templatePool = TEMPLATES;
  if (langMode === "en") {
    templatePool = EN_TEMPLATES;
  } else if (langMode === "vi") {
    templatePool = VI_TEMPLATES;
  }
  let singleTemplateCount = 0;
  for (const tpl of templatePool) {
    singleTemplateCount += tpl.slots ? tpl.slots.length : 1;
  }
  let multiAndShortCount = 0;
  function countMultiTemplates(multiList) {
    for (const item of multiList) {
      if (item.categories) {
        for (const cat of item.categories) {
          if (cat.pairs && cat.purposes) {
            multiAndShortCount += cat.pairs.length * cat.purposes.length * 2;
          } else if (cat.actions && cat.objects) {
            multiAndShortCount += cat.actions.length * cat.objects.length * (item.locations ? item.locations.length : 1);
          } else if (cat.acts && cat.auds) {
            multiAndShortCount += cat.acts.length * cat.auds.length * (item.locations ? item.locations.length : 1) * (item.numbers ? item.numbers.length : 1);
          }
        }
      } else if (item.pairs) {
        multiAndShortCount += item.pairs.length * (item.purposes ? item.purposes.length : 1) * 2;
      } else if (item.slots) {
        let combinations = 1;
        for (const slotGroup of item.slots) {
          combinations *= slotGroup.length;
        }
        multiAndShortCount += combinations;
      } else {
        multiAndShortCount += 1;
      }
    }
  }
  if (langMode !== "vi") {
    countMultiTemplates(EN_MULTI);
    multiAndShortCount += EN_SHORT.length;
  }
  if (langMode !== "en") {
    countMultiTemplates(VI_MULTI);
    multiAndShortCount += VI_SHORT.length;
  }
  return singleTemplateCount + multiAndShortCount;
}
console.log("[Keywords] Old templates: EN=" + EN_TEMPLATES.length + ", VI=" + VI_TEMPLATES.length);
console.log("[Keywords] Multi-slot: EN=" + EN_MULTI.length + " templates, VI=" + VI_MULTI.length + " templates");
console.log("[Keywords] Total: " + getTotalKeywordCount().toLocaleString() + "+ unique keywords");
