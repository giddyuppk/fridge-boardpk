/* The saved recipes, by category. To add your own, copy a line:
     Name | picture | ingredients | YouTube link (optional)
   "picture" and "ingredients" are item ids from store.js. With no link, the Watch button
   searches YouTube for "<name> recipe". */
(function (root) {
  'use strict';
  var BOOK = {
    'Rice': [
      'Sambar rice|toor|rice toor tamarind onion tomato carrot beans sambarpowder ghee curryleaves salt',
      'Pulihora (tamarind rice)|tamarind|rice tamarind peanuts drychilli mustard chana fenugreek hing jaggery curryleaves turmeric oil salt',
      'Lemon rice|lemon|rice lemon peanuts chilli mustard urad chana turmeric curryleaves oil salt',
      'Curd rice|curd|rice curd milk chilli ginger mustard urad curryleaves oil salt',
      'Chicken biryani|rice|rice chicken onion tomato curd ginger garlic mint coriander chilli garam redchilli ghee salt',
      'Veg biryani|rice|rice carrot beans peas potato onion tomato curd ginger garlic mint coriander garam ghee salt',
      'Egg biryani|eggs|rice eggs onion tomato curd ginger garlic mint garam redchilli ghee salt',
      'Coconut rice|coconut|rice coconut cashews drychilli mustard urad chana curryleaves oil salt',
      'Tomato rice|tomato|rice tomato onion chilli mustard curryleaves turmeric redchilli oil salt',
      'Ghee rice|ghee|rice ghee onion cashews garam mint salt',
      'Mint rice|mint|rice mint coriander onion chilli ginger garlic garam oil salt',
      'Curry leaf rice|curryleaves|rice curryleaves urad chana drychilli pepper peanuts ghee salt',
      'Bisi bele bath|toor|rice toor tamarind carrot beans peas sambarpowder peanuts ghee curryleaves jaggery salt'
    ],
    'Tiffin': [
      'Idli|idlirice|idlirice uradwhole fenugreek salt',
      'Dosa|idlirice|idlirice uradwhole fenugreek oil salt',
      'Pesarattu|moong|moong rice onion chilli ginger jeera oil salt',
      'Ven pongal|rice|rice moong pepper jeera ginger cashews curryleaves ghee hing salt',
      'Rava upma|rava|rava onion chilli ginger urad chana mustard curryleaves oil salt',
      'Punugulu|idlirice|idlirice uradwhole onion chilli ginger jeera oil salt',
      'Masala dosa|potato|idlirice uradwhole potato onion chilli mustard turmeric curryleaves oil salt',
      'Rava dosa|rava|rava riceflour maida onion chilli jeera pepper curryleaves oil salt',
      'Uttapam|onion|idlirice uradwhole onion tomato chilli coriander oil salt',
      'Semiya upma|vermicelli|vermicelli onion carrot peas chilli mustard urad curryleaves oil salt',
      'Poha upma|poha|poha onion chilli mustard peanuts lemon turmeric curryleaves oil salt',
      'Adai|chana|rice toor chana urad drychilli curryleaves hing oil salt',
      'Appam|coconut|rice coconut sugar salt',
      'Puttu|riceflour|riceflour coconut sugar salt',
      'Idiyappam|riceflour|riceflour coconut oil salt',
      'Ragi dosa|ragi|ragi riceflour curd onion chilli curryleaves oil salt'
    ],
    'Pappu and sambar': [
      'Tomato pappu|tomato|toor tomato onion chilli turmeric mustard drychilli curryleaves ghee salt',
      'Gongura pappu|gongura|toor gongura onion chilli garlic turmeric mustard drychilli oil salt',
      'Mango pappu|rawmango|toor rawmango chilli turmeric mustard drychilli curryleaves oil salt',
      'Palakura pappu (spinach dal)|spinach|toor spinach onion tomato chilli garlic turmeric oil salt',
      'Pappu charu|toor|toor tamarind onion tomato chilli drumstick sambarpowder curryleaves oil salt',
      'Drumstick sambar|drumstick|toor drumstick tamarind onion tomato sambarpowder mustard hing curryleaves oil salt',
      'Onion sambar|onion|toor onion tamarind tomato sambarpowder mustard hing curryleaves oil salt',
      'Vegetable sambar|carrot|toor carrot beans eggplant tamarind tomato sambarpowder mustard hing curryleaves oil salt',
      'Tiffin sambar|moong|moong toor tomato onion chilli sambarpowder mustard curryleaves ghee salt',
      'Tomato rasam|tomato|tomato tamarind rasampowder garlic mustard curryleaves coriander ghee salt',
      'Pepper rasam|pepper|tamarind pepper jeera garlic mustard drychilli curryleaves hing oil salt',
      'Lemon rasam|lemon|toor lemon tomato chilli ginger pepper jeera coriander salt',
      'Paruppu (plain dal)|toor|toor turmeric jeera garlic ghee salt'
    ],
    'Curries': [
      'Gutti vankaya (stuffed brinjal)|eggplant|eggplant onion peanuts coconut tamarind ginger garlic redchilli jaggery oil salt',
      'Andhra chicken curry|chicken|chicken onion tomato ginger garlic chilli redchilli turmeric garam coriander curryleaves oil salt',
      'Chepala pulusu (fish)|fish|fish onion tomato tamarind ginger garlic redchilli fenugreek curryleaves oil salt',
      'Bendakaya pulusu (okra)|okra|okra onion tomato tamarind redchilli jaggery mustard curryleaves oil salt',
      'Vatha kuzhambu|tamarind|tamarind onion garlic sambarpowder fenugreek mustard curryleaves jaggery oil salt',
      'Mor kuzhambu|curd|curd coconut chana jeera chilli mustard turmeric curryleaves oil salt',
      'Kara kuzhambu|eggplant|eggplant onion tomato tamarind garlic redchilli sambarpowder mustard fenugreek oil salt',
      'Chicken kuzhambu|chicken|chicken onion tomato ginger garlic coconut redchilli turmeric garam curryleaves oil salt',
      'Chettinad chicken|chicken|chicken onion tomato ginger garlic coconut pepper jeera saunf drychilli curryleaves oil salt',
      'Meen kuzhambu (fish)|fish|fish tamarind onion tomato garlic redchilli sambarpowder fenugreek curryleaves oil salt',
      'Egg curry|eggs|eggs onion tomato ginger garlic redchilli turmeric garam curryleaves oil salt',
      'Vegetable kurma|peas|carrot beans peas potato onion tomato coconut saunf garam curd oil salt',
      'Avial|drumstick|drumstick carrot beans rawbanana coconut curd jeera chilli curryleaves oil salt'
    ],
    'Poriyal': [
      'Vendakkai fry (okra)|okra|okra onion redchilli turmeric mustard curryleaves oil salt',
      'Potato fry|potato|potato redchilli turmeric mustard curryleaves oil salt',
      'Dondakaya fry (ivy gourd)|ivygourd|ivygourd peanuts redchilli turmeric mustard urad curryleaves oil salt',
      'Beans poriyal|beans|beans coconut mustard urad drychilli curryleaves oil salt',
      'Carrot poriyal|carrot|carrot coconut mustard urad chilli curryleaves oil salt',
      'Cabbage poriyal|cabbage|cabbage moong coconut mustard chilli turmeric curryleaves oil salt',
      'Beetroot poriyal|beetroot|beetroot onion coconut mustard urad chilli oil salt',
      'Raw banana fry|rawbanana|rawbanana redchilli turmeric mustard curryleaves oil salt',
      'Keerai masiyal (greens)|spinach|spinach moong garlic jeera drychilli mustard oil salt',
      'Ash gourd kootu|ashgourd|ashgourd moong coconut jeera chilli mustard curryleaves oil salt'
    ],
    'Snacks': [
      'Medu vada (garelu)|uradwhole|uradwhole chilli ginger pepper onion curryleaves oil salt',
      'Mirchi bajji|chilli|chilli besan riceflour jeera oil salt',
      'Paruppu vada|chana|chana onion chilli saunf curryleaves oil salt',
      'Onion pakoda|onion|onion besan riceflour chilli curryleaves oil salt',
      'Potato bonda|potato|potato besan onion chilli mustard turmeric curryleaves oil salt',
      'Banana bajji|rawbanana|rawbanana besan riceflour redchilli hing oil salt',
      'Murukku|riceflour|riceflour urad butter jeera hing oil salt',
      'Chundal|chickpeas|chickpeas coconut mustard drychilli curryleaves hing oil salt',
      'Kuzhi paniyaram|idlirice|idlirice uradwhole onion chilli curryleaves oil salt',
      'Sundal peanut salad|peanuts|peanuts onion tomato lemon coriander salt'
    ],
    'Chutneys': [
      'Coconut chutney|coconut|coconut chilli ginger chana mustard curryleaves salt',
      'Peanut (palli) chutney|peanuts|peanuts drychilli garlic tamarind mustard curryleaves oil salt',
      'Tomato chutney|tomato|tomato onion garlic drychilli mustard curryleaves oil salt',
      'Gongura pachadi|gongura|gongura drychilli garlic onion mustard fenugreek oil salt',
      'Allam (ginger) pachadi|ginger|ginger tamarind jaggery drychilli mustard oil salt',
      'Mango pachadi|rawmango|rawmango jaggery chilli mustard curryleaves oil salt',
      'Onion chutney|onion|onion drychilli tamarind garlic mustard oil salt',
      'Mint chutney|mint|mint urad chilli tamarind coconut oil salt',
      'Coriander chutney|coriander|coriander chilli ginger tamarind urad oil salt',
      'Curry leaf thogayal|curryleaves|curryleaves urad drychilli tamarind hing oil salt',
      'Idli podi|urad|urad chana drychilli hing salt oil'
    ],
    'Sweets': [
      'Semiya payasam|vermicelli|vermicelli milk sugar cashews ghee',
      'Sakkarai pongal|jaggery|rice moong jaggery ghee cashews milk',
      'Bobbatlu (puran poli)|chana|chana jaggery maida ghee salt',
      'Ariselu|riceflour|riceflour jaggery ghee oil',
      'Paruppu payasam|jaggery|moong jaggery coconut cashews ghee',
      'Rava kesari|rava|rava sugar ghee cashews milk',
      'Coconut burfi|coconut|coconut sugar ghee cashews',
      'Mysore pak|besan|besan sugar ghee',
      'Kozhukattai|riceflour|riceflour coconut jaggery ghee',
      'Ragi ladoo|ragi|ragi jaggery ghee almonds'
    ]
  };
  root.DISH_GROUPS = Object.keys(BOOK);
  root.DISHES = [];
  root.DISH_GROUPS.forEach(function (group) {
    BOOK[group].forEach(function (line) {
      var f = line.split('|');
      root.DISHES.push({ group: group, name: f[0], picture: f[1], ingredients: f[2].split(' '), video: f[3] || '' });
    });
  });
})(typeof window !== 'undefined' ? window : global);
