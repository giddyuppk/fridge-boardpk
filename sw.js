/* Keeps a copy of the board on the tablet so it opens without internet.
   Uses the network when it can, so updates arrive; change VERSION when files are added or removed. */
var VERSION = 'board-10';
var FILES = ['./', 'index.html', 'manifest.json', 'css/board.css',
  'js/store.js', 'js/dishes.js', 'js/commands.js', 'js/vendor/qrcode.min.js', 'js/app.js', 'js/picker.js',
  'js/home.js', 'js/tobuy.js', 'js/stock.js', 'js/timers.js', 'js/recipes.js', 'js/reminders.js', 'js/qr.js',
  'js/voice.js', 'js/settings.js', 'js/idle.js', 'js/fullscreen.js', 'js/photos.js', 'js/diary.js', 'js/used.js', 'js/today.js',
  'assets/wallpaper-day.jpg', 'assets/wallpaper-night.jpg'].concat(
  ('app tobuy fridge kitchen recipes chilli curryleaves drumstick okra rawbanana ashgourd gongura ivygourd rawmango chicken fish chickpeas rajma ragi sambarpowder rasampowder pepper hing fenugreek jaggery sugar turmeric redchilli garam almonds apple apricot artichoke asparagus atta avocado bakingpowder bakingsoda banana beans beetroot bellpepper besan bhujia biscuits bloodorange blueberries bodywash bread broccoli buns butter buttermilk cabbage cake candy cantaloupe carrot cashews cauliflower celery cereal chana chayote cherries chips chocolates chutney coconut coconutmilk coffee conditioner cookies coriander corn crackers croissant cucumber curd custardapple dates deodorant detergent dishtablets dishwash dragonfruit drychilli eggplant eggs endive energybar energydrink facewash fig floorcleaner formula fragrance fries frozencorn frozenpeas garbagebags garlic ghee ginger grapes greens greentea guava handwash honey icecream idlirice jam jeera juice ketchup khari kiwi leek lemon lettuce lime maida makhana mango mayonnaise melon milk milkshake mint moisturiser momos moong mushroom mustard namkeen noodles nuggets oats oil onion orange paneer papad papaya papertowels paratha parsnip pasta pav peach peanutbutter peanuts peas persimmon pickle pineapple pizzabase plum poha pomegranate popcorn potato pumpkin radish raspberry rava readymeal redcabbage redpepper rice riceflour rusk sago salt saunf schezwan scrubber shampoo soap soda softdrink softener soysauce spices spinach sponge springonion squash starfruit strawberries sweetpotato tamarind tea tendercoconut tissues toast toiletcleaner tomato toor toothbrush toothpaste urad uradwhole vermicelli vinegar water watermelon yam zucchini dosakaya ridgegourd bottlegourd bittergourd jackfruit mutton prawns basmati ricerava puffedrice starchsheets sesame ajwain cardamom saffron wholespices').split(' ')
    .map(function (n) { return 'assets/icons/' + n + '.png'; }),
  ('tamarindrice lemonrice coconutrice tomatorice biryani vegpulao curdrice sambarrice pongal idli dosa pesarattu upma meduvada punugulu mirchibajji appam puttu pappu sambar rasam guttivankaya chickencurry fishpulusu prawncurry muttoncurry eggcurry vegcurry okrapulusu beansporiyal potatofry greens coconutchutney tomatopachadi gongurapachadi kandipodi murukku chekkalu pakoda masalavada sundal payasam kesari laddu ariselu bobbatlu kaja jangri pootharekulu mysorepak uttapam idiyappam parotta poorimasala morkuzhambu poondukuzhambu okrafry brinjalfry rawbananafry ivygourdfry cauliflowerfry carrotporiyal beetrootporiyal mushroomfry ashgourdkootu greenpachadi mintchutney peanutchutney mixture seedai sakkaraipongal carrothalwa kozhukattai suzhiyan badusha chickenfry chicken65 eggfry fishfry prawnfry muttonfry eggpodimas anchovyfry chickenpepperfry').split(' ')
    .map(function (n) { return 'assets/dishes/' + n + '.png'; }));

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(VERSION).then(function (cache) { return cache.addAll(FILES); }));
});
self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.filter(function (n) { return n !== VERSION; }).map(function (n) { return caches.delete(n); }));
  }));
});
self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET' || request.url.indexOf(self.location.origin) !== 0) { return; }
  event.respondWith(fetch(request).then(function (response) {
    if (response.ok) {
      var copy = response.clone();
      caches.open(VERSION).then(function (cache) { cache.put(request, copy); });
    }
    return response;
  }).catch(function () { return caches.match(request, { ignoreSearch: true }); }));
});
