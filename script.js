const categoryMap=window.PLANT_CATALOGUE||{};
const cats=Object.keys(categoryMap);
// Only show a photograph when it is mapped to the matching plant. Never rotate unrelated photos.
const plantImageMap={
  // Only verified image files are mapped.
  "Monstera Deliciosa": "ai-imported-monstera-deliciosa.jpg",
  "Philodendron Birkin": "ai-imported-philodendron-birkin.jpg",
  "Philodendron Pink Princess": "ai-imported-philodendron-pink-princess.jpg",
  "Alocasia Polly": "ai-imported-alocasia-polly.jpg",
  "Alocasia Frydek": "ai-imported-alocasia-frydek.jpg",
  "Calathea Orbifolia": "ai-imported-calathea-orbifolia.jpg",
  "Calathea Medallion": "ai-imported-calathea-medallion.jpg",
  "Aglaonema Red Siam": "ai-imported-aglaonema-red-siam.jpg",
  "Aglaonema Pink Dalmatian": "ai-imported-aglaonema-pink-dalmatian.jpg",
  "Anthurium Andraeanum": "ai-imported-anthurium-andraeanum.jpg",
  "Anthurium Crystallinum": "ai-imported-anthurium-crystallinum.jpg",
  "Ficus Lyrata": "ai-imported-ficus-lyrata.jpg",
  "Ficus Elastica Burgundy": "ai-imported-ficus-elastica-burgundy.jpg",
  "Bird of Paradise": "ai-imported-bird-of-paradise.jpg",
  "Strelitzia Nicolai": "ai-imported-strelitzia-nicolai.jpg",
  "Dracaena Marginata": "ai-imported-dracaena-marginata.jpg",
  "Dracaena Lemon Lime": "ai-imported-dracaena-lemon-lime.jpg",
  "Cordyline Red Sister": "ai-imported-cordyline-red-sister.jpg",
  "Croton Petra": "ai-imported-croton-petra.jpg",
  "Bromeliad": "ai-imported-bromeliad.jpg",
  "Orchid Phalaenopsis": "ai-imported-orchid-phalaenopsis.jpg",
  "Hoya Carnosa": "ai-imported-hoya-carnosa.jpg",
  "String of Pearls": "ai-imported-string-of-pearls.jpg",
  "String of Hearts": "ai-imported-string-of-hearts.jpg",
  "Raven ZZ Plant": "ai-imported-raven-zz-plant.jpg",
  "Rhapis Excelsa": "ai-imported-rhapis-excelsa.jpg",
  "Kentia Palm": "ai-imported-kentia-palm.jpg",
  "Ponytail Palm": "ai-imported-ponytail-palm.jpg",
  "Euphorbia Lactea": "ai-imported-euphorbia-lactea.jpg",
  "Echeveria": "ai-imported-echeveria.jpg",
  "Neem": "plant-01.jpg",
  "Narinja (Bitter Orange)": "ai-fruit-narinja-bitter-orange.jpg",
  "Nimma (Lemon)": "ai-fruit-nimma-lemon.jpg",
  "Malbari (Mulberry)": "ai-fruit-malbari-mulberry.jpg",
  "Apple Ber": "ai-fruit-apple-ber.jpg",
  "Anjeer (Fig)": "ai-fruit-anjeer-fig.jpg",
  "Danimma (Pomegranate)": "ai-fruit-danimma-pomegranate.jpg",
  "Dragon Fruit": "ai-fruit-dragon-fruit.jpg",
  "Kamala (Sweet Orange)": "ai-fruit-kamala-sweet-orange.jpg",
  "Sweet Chintha": "ai-fruit-sweet-chintha.jpg",
  "Chintha (Tamarind)": "ai-fruit-chintha-tamarind.jpg",
  "Litchi": "ai-fruit-litchi.jpg",
  "Royal Palm": "ai-palm-royal-palm.jpg",
  "Coconut Palm": "ai-palm-coconut-palm.jpg",
  "Date Palm": "ai-palm-date-palm.jpg",
  "Pygmy Date Palm": "ai-palm-pygmy-date-palm.jpg",
  "Christmas Palm": "ai-palm-christmas-palm.jpg",
  "Bismarck Palm": "ai-palm-bismarck-palm.jpg",
  "Triangle Palm": "ai-palm-triangle-palm.jpg",
  "Chinese Fan Palm": "ai-palm-chinese-fan-palm.jpg",
  "Washingtonia Palm": "ai-palm-washingtonia-palm.jpg",
  "Badam": "ai-avenue-badam.jpg",
  "Tabebuia Pink": "ai-avenue-tabebuia-pink.jpg",
  "Tabebuia Yellow": "ai-avenue-tabebuia-yellow.jpg",
  "Cassia Fistula (Golden Shower)": "ai-avenue-cassia-fistula.jpg",
  "Ashoka (Polyalthia)": "ai-avenue-ashoka-polyalthia.jpg",
  "False Ashoka": "ai-avenue-false-ashoka.jpg",
  "Arjun Tree": "ai-avenue-arjun-tree.jpg",
  "Mahogany": "ai-avenue-mahogany.jpg",
  "Teak": "ai-avenue-teak.jpg",
  "Banyan": "ai-avenue-banyan.jpg",
  "Peepal": "ai-avenue-peepal.jpg",
  "Karanj": "ai-avenue-karanj.jpg",
  "Mimusops (Bullet Wood)": "ai-avenue-mimusops-bullet-wood.jpg",
  "Peltophorum": "ai-avenue-peltophorum.jpg",
  "Jacaranda": "ai-avenue-jacaranda.jpg",
  "African Tulip Tree": "ai-avenue-african-tulip-tree.jpg",
  "Moringa": "ai-avenue-moringa.jpg",
  "Indian Cork Tree": "ai-avenue-indian-cork-tree.jpg",
  "Spathodea": "ai-avenue-spathodea.jpg",
  "Millingtonia": "ai-avenue-millingtonia.jpg",
  "Rose": "ai-shrub-rose.jpg",
  "Jasmine (Malli)": "ai-shrub-jasmine-malli.jpg",
  "Crossandra": "ai-shrub-crossandra.jpg",
  "Kanakambaram": "ai-shrub-kanakambaram.jpg",
  "Tabernaemontana": "ai-shrub-tabernaemontana.jpg",
  "Nerium": "ai-shrub-nerium-oleander.jpg",
  "Tecoma": "ai-shrub-tecoma.jpg",
  "Allamanda": "ai-shrub-allamanda.jpg",
  "Gardenia": "ai-shrub-gardenia.jpg",
  "Mussaenda": "ai-shrub-mussaenda.jpg",
  "Duranta": "ai-shrub-duranta.jpg",
  "Red Duranta": "ai-shrub-red-duranta.jpg",
  "Eranthemum Black": "ai-shrub-eranthemum-black.jpg",
  "Murraya paniculata": "ai-shrub-murraya-paniculata.jpg",
  "Hamelia patens": "ai-shrub-hamelia-patens.jpg",
  "Pent as (Pentas)": "ai-shrub-pentas.jpg",
  "Lantana": "ai-shrub-lantana.jpg",
  "Acalypha": "ai-shrub-acalypha.jpg",
  "Croton": "ai-shrub-croton.jpg",
  "Jatropha": "ai-shrub-jatropha.jpg",
  "Rhoeo (Moses-in-the-Cradle)": "ai-ground-rhoeo-moses-in-cradle.jpg",
  "Ruellia (Mexican Petunia)": "ai-ground-ruellia-mexican-petunia.jpg",
  "Wedelia": "ai-ground-wedelia.jpg",
  "Alternanthera": "ai-ground-alternanthera.jpg",
  "Portulaca": "ai-ground-portulaca.jpg",
  "Aptenia": "ai-ground-aptenia.jpg",
  "Vinca": "ai-ground-vinca.jpg",
  "Asystasia": "ai-ground-asystasia.jpg",
  "Ophiopogon": "ai-ground-ophiopogon.jpg",
  "mondo Grass": "ai-ground-mondo-grass.jpg",
  "Dwarf Lilyturf": "ai-ground-dwarf-lilyturf.jpg",
  "Singapore Daisy": "ai-ground-singapore-daisy.jpg",
  "Dichondra": "ai-ground-dichondra.jpg",
  "Tradescantia": "ai-ground-tradescantia.jpg",
  "Purple Heart": "ai-ground-purple-heart.jpg",
  "Peperomia": "ai-indoor-peperomia.jpg",
  "Baby Sun Rose": "ai-ground-baby-sun-rose.jpg",
  "Creeping Fig": "ai-ground-creeping-fig.jpg",
  "Money Plant": "ai-indoor-money-plant.jpg",
  "English Ivy": "ai-ground-english-ivy.jpg",
  "Jasmine Creeper": "ai-ground-jasmine-creeper.jpg",
  "Railway Creeper": "ai-ground-railway-creeper.jpg",
  "Allamanda Creeper": "ai-ground-allamanda-creeper.jpg",
  "Morning Glory": "ai-ground-morning-glory.jpg",
  "Antigonon (Coral Vine)": "ai-ground-antigonon-coral-vine.jpg",
  "Clitoria (Butterfly Pea)": "ai-ground-clitoria-butterfly-pea.jpg",
  "Thunbergia": "ai-ground-thunbergia.jpg",
  "Bleeding Heart Vine": "ai-ground-bleeding-heart-vine.jpg",
  "Clerodendrum Creeper": "ai-ground-clerodendrum-creeper.jpg",
  "Hedera": "ai-ground-hedera.jpg",
  "Areca Palm": "ai-indoor-areca-palm.jpg",
  "Snake Plant": "ai-indoor-snake-plant.jpg",
  "Peace Lily": "ai-indoor-peace-lily.jpg",
  "ZZ Plant": "ai-indoor-zz-plant.jpg",
  "Syngonium": "ai-indoor-syngonium.jpg",
  "Aglaonema": "ai-indoor-aglaonema.jpg",
  "Dieffenbachia": "ai-indoor-dieffenbachia.jpg",
  "Dracaena": "ai-indoor-dracaena.jpg",
  "Lucky Bamboo": "ai-indoor-lucky-bamboo.jpg",
  "Philodendron": "ai-indoor-philodendron.jpg",
  "Monstera": "ai-indoor-monstera.jpg",
  "Spider Plant": "ai-indoor-spider-plant.jpg",
  "Rubber Plant": "ai-indoor-rubber-plant.jpg",
  "Fiddle Leaf Fig": "ai-indoor-fiddle-leaf-fig.jpg",
  "Kentia Palm": "ai-indoor-kentia-palm.jpg",
  "Parlour Palm": "ai-indoor-parlour-palm.jpg",
  "Boston Fern": "ai-indoor-boston-fern.jpg",
  "Bird's Nest Fern": "ai-indoor-bird-s-nest-fern.jpg",
  "Calathea": "ai-indoor-calathea.jpg",
  "Maranta": "ai-indoor-maranta.jpg",
  "Anthurium": "ai-indoor-anthurium.jpg",
  "Spathiphyllum": "ai-indoor-spathiphyllum.jpg",
  "Chinese Evergreen": "ai-indoor-chinese-evergreen.jpg",
  "Pothos": "ai-indoor-pothos.jpg",
  "Jade Plant": "ai-indoor-jade-plant.jpg",
  "Aloe Vera": "ai-indoor-aloe-vera.jpg",
  "Pilea": "ai-indoor-pilea.jpg",
  "Ponytail Palm": "ai-indoor-ponytail-palm.jpg",
  "Lotus": "ai-water-lotus.jpg",
  "Water Lily": "ai-water-water-lily.jpg",
  "Water Hyacinth": "ai-water-water-hyacinth.jpg",
  "Water Lettuce": "ai-water-water-lettuce.jpg",
  "Azolla": "ai-water-azolla.jpg",
  "Duckweed": "ai-water-duckweed.jpg",
  "Hydrilla": "ai-water-hydrilla.jpg",
  "Vallisneria": "ai-water-vallisneria.jpg",
  "Cabomba": "ai-water-cabomba.jpg",
  "Hornwort": "ai-water-hornwort.jpg",
  "Water Poppy": "ai-water-water-poppy.jpg",
  "Water Canna": "ai-water-water-canna.jpg",
  "Pickerel Rush": "ai-water-pickerel-rush.jpg",
  "Umbrella Papyrus": "ai-water-umbrella-papyrus.jpg",
  "Dwarf Papyrus": "ai-water-dwarf-papyrus.jpg",
  "Cyperus": "ai-water-cyperus.jpg",
  "Bacopa": "ai-water-bacopa.jpg",
  "Ludwigia": "ai-water-ludwigia.jpg",
  "Rotala": "ai-water-rotala.jpg",
  "Anubias": "ai-water-anubias.jpg",
  "Java Fern": "ai-water-java-fern.jpg",
  "Amazon Sword": "ai-water-amazon-sword.jpg",
  "Sagittaria": "ai-water-sagittaria.jpg",
  "Acorus": "ai-water-acorus.jpg",
  "Taro (Colocasia)": "ai-water-taro-colocasia.jpg",
  "Thalia": "ai-water-thalia.jpg",
  "Iris Louisiana": "ai-water-iris-louisiana.jpg",
  "Water Clover": "ai-water-water-clover.jpg",
  "Parrot Feather": "ai-water-parrot-feather.jpg",
  "submerged Oxygenating Plants": "ai-water-submerged-oxygenating-plants.jpg",
  "Golden Bamboo": "ai-bamboo-golden-bamboo.jpg",
  "Black Bamboo": "ai-bamboo-black-bamboo.jpg",
  "Buddha Belly Bamboo": "ai-bamboo-buddha-belly-bamboo.jpg",
  "Bambusa Tulda": "ai-bamboo-bambusa-tulda.jpg",
  "Bambusa Balcooa": "ai-bamboo-bambusa-balcooa.jpg",
  "Bambusa Nutans": "ai-bamboo-bambusa-nutans.jpg",
  "Bambusa Vulgaris": "ai-bamboo-bambusa-vulgaris.jpg",
  "Dendrocalamus Strictus": "ai-bamboo-dendrocalamus-strictus.jpg",
  "Dendrocalamus Asper": "ai-bamboo-dendrocalamus-asper.jpg",
  "Bambusa Multiplex": "ai-bamboo-bambusa-multiplex.jpg",
  "Bambusa Textilis": "ai-bamboo-bambusa-textilis.jpg",
  "Bambusa Oldhamii": "ai-bamboo-bambusa-oldhamii.jpg",
  "Clumping Bamboo": "ai-bamboo-clumping-bamboo.jpg",
  "Running Bamboo": "ai-bamboo-running-bamboo.jpg",
  "Hedge Bamboo": "ai-bamboo-hedge-bamboo.jpg",
  "Heliconia Dwarf Orange": "ai-landscape-heliconia-dwarf-orange.jpg",
  "Heliconia Rostrata": "ai-landscape-heliconia-rostrata.jpg",
  "Dracaena Mahatma": "ai-landscape-dracaena-mahatma.jpg",
  "Colourmia White (name to verify)": "ai-landscape-colourmia-white-name-to-verify.jpg",
  "Nikodia (name to verify)": "ai-landscape-nikodia-name-to-verify.jpg",
  "Rhoeo": "ai-landscape-rhoeo.jpg",
  "Murraya Paniculata": "ai-landscape-murraya-paniculata.jpg",
  "Cordyline": "ai-landscape-cordyline.jpg",
  "Canna Lily": "ai-landscape-canna-lily.jpg",
  "Alpinia": "ai-landscape-alpinia.jpg",
  // Batch 18: 30 newly generated fruit and palm reference photos.
  "Mango": "ai-batch18-mango.jpg",
  "Coconut": "ai-batch18-coconut.jpg",
  "Usiri (Indian Gooseberry)": "ai-batch18-usiri-indian-gooseberry.jpg",
  "Jama (Guava)": "ai-batch18-jama-guava.jpg",
  "Neradu (Jamun)": "ai-batch18-neradu-jamun.jpg",
  "Sapota": "ai-batch18-sapota.jpg",
  "Sitaphal (Custard Apple)": "ai-batch18-sitaphal-custard-apple.jpg",
  "Rama Phalam": "ai-batch18-rama-phalam.jpg",
  "Lakshman Phalam": "ai-batch18-lakshman-phalam.jpg",
  "Hanuman Phalam": "ai-batch18-hanuman-phalam.jpg",
  "Avocado": "ai-batch18-avocado.jpg",
  "Panasa (Jackfruit)": "ai-batch18-panasa-jackfruit.jpg",
  "Water Apple": "ai-batch18-water-apple.jpg",
  "Noni Fruit": "ai-batch18-noni-fruit.jpg",
  "Koora Panasa": "ai-batch18-koora-panasa.jpg",
  "Star Fruit": "ai-batch18-star-fruit.jpg",
  "Bathayi (Mosambi)": "ai-batch18-bathayi-mosambi.jpg",
  "Vaka": "ai-batch18-vaka.jpg",
  "Wood Apple": "ai-batch18-wood-apple.jpg",
  "Foxtail Palm": "ai-batch18-foxtail-palm.jpg",
  "Bottle Palm": "ai-batch18-bottle-palm.jpg",
  "Mexican Fan Palm": "ai-batch18-mexican-fan-palm.jpg",
  "Fishtail Palm": "ai-batch18-fishtail-palm.jpg",
  "Manila Palm": "ai-batch18-manila-palm.jpg",
  "Macarthur Palm": "ai-batch18-macarthur-palm.jpg",
  "Alexandra Palm": "ai-batch18-alexandra-palm.jpg",
  "Lady Palm": "ai-batch18-lady-palm.jpg",
  "Majesty Palm": "ai-batch18-majesty-palm.jpg",
  "Golden Cane Palm": "ai-batch18-golden-cane-palm.jpg",
  "Queen Palm": "ai-batch18-queen-palm.jpg",

  // Final batch: 42 remaining catalogue plant reference photos.
  "Senegal Date Palm": "ai-final-senegal-date-palm.jpg",
  "Talipot Palm": "ai-final-talipot-palm.jpg",
  "Toddy Palm": "ai-final-toddy-palm.jpg",
  "Silver Date Palm": "ai-final-silver-date-palm.jpg",
  "Cuban Royal Palm": "ai-final-cuban-royal-palm.jpg",
  "Ruffled Fan Palm": "ai-final-ruffled-fan-palm.jpg",
  "Sago Palm (Cycad)": "ai-final-sago-palm-cycad.jpg",
  "Traveller's Palm": "ai-final-traveller-s-palm.jpg",
  "Pongamia (Kanuga)": "ai-final-pongamia-kanuga.jpg",
  "Rain Tree": "ai-final-rain-tree.jpg",
  "Gulmohar": "ai-final-gulmohar.jpg",
  "Copperpod": "ai-final-copperpod.jpg",
  "Indian Almond": "ai-final-indian-almond.jpg",
  "Putranjiva": "ai-final-putranjiva.jpg",
  "Kadamba": "ai-final-kadamba.jpg",
  "Indian Beech": "ai-final-indian-beech.jpg",
  "Lagerstroemia (Pride of India)": "ai-final-lagerstroemia-pride-of-india.jpg",
  "Hibiscus": "ai-final-hibiscus.jpg",
  "Ixora": "ai-final-ixora.jpg",
  "Bougainvillea": "ai-final-bougainvillea.jpg",
  "Plumbago": "ai-final-plumbago.jpg",
  "Rangoon Creeper": "ai-final-rangoon-creeper.jpg",
  "Clerodendrum": "ai-final-clerodendrum.jpg",
  "Crape Jasmine": "ai-final-crape-jasmine.jpg",
  "Chrysanthemum": "ai-final-chrysanthemum.jpg",
  "Dwarf Ixora": "ai-final-dwarf-ixora.jpg",
  "Golden Duranta": "ai-final-golden-duranta.jpg",
  "Philodendron Xanadu": "ai-final-philodendron-xanadu.jpg",
  "Agave": "ai-final-agave.jpg",
  "Yucca": "ai-final-yucca.jpg",
  "Furcraea": "ai-final-furcraea.jpg",
  "Pandanus": "ai-final-pandanus.jpg",
  "Dwarf Schefflera": "ai-final-dwarf-schefflera.jpg",
  "Ficus Panda": "ai-final-ficus-panda.jpg",
  "Podocarpus": "ai-final-podocarpus.jpg",
  "Thuja": "ai-final-thuja.jpg",
  "Juniper": "ai-final-juniper.jpg",
  "Golden Cypress": "ai-final-golden-cypress.jpg",
  "Chamaedorea": "ai-final-chamaedorea.jpg",
  "Liriope": "ai-final-liriope.jpg",
  "Dietes": "ai-final-dietes.jpg",
  "Dwarf Ruellia": "ai-final-dwarf-ruellia.jpg",

};
const photoFor=name=>plantImageMap[name]?`assets/plants/${plantImageMap[name]}`:"assets/plants/photo-coming-soon.svg";
const plants=cats.flatMap((cat,ci)=>categoryMap[cat].map((name,ni)=>{const photo=photoFor(name);return {id:`p-${ci}-${ni}`,cat,name,desc:`Enquire with Green Frames Nursery about ${name}. Availability and exact variety can be confirmed by Ravi.`,imgs:[photo]};}));
let activeCategory="",query="",basket=[],lang="en",currentPage=1;
const PAGE_SIZE=10;
let toastTimer=null;
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const categoryVisuals={
  "Fruit Plants & Trees":"fruit-trees.jpg","Palm Trees":"palm-trees.jpg","Avenue Trees":"avenue-trees.jpg",
  "Shrubs & Flowering Plants":"flowering-plants.jpg","Ground Covers & Creepers":"ground-covers.jpg","Indoor Plants":"indoor-plants.jpg",
  "Water Plants":"water-plants.jpg","Imported Plants":"imported-plants.jpg","Bamboo Trees":"bamboo-trees.jpg","Landscaping & Foliage Plants":"landscaping-foliage.jpg"
};
function renderCategorySlider(){
  const slider=$("#categorySlider");
  slider.innerHTML=cats.map((c,i)=>`<button type="button" class="category-visual-card ${c===activeCategory?"active":""}" data-cat="${esc(c)}" aria-pressed="${c===activeCategory}"><img src="assets/categories/${categoryVisuals[c]}" alt="${esc(c)}" loading="lazy"><span class="category-visual-shade"></span><span class="category-visual-copy"><small>0${i+1} · ${categoryMap[c].length} PLANTS</small><b>${esc(c)}</b><span>Explore collection ↗</span></span></button>`).join("");
}
function renderCategories(){
  const choices=["All plants",...cats];
  $("#categoryChips").innerHTML=choices.map(c=>{
    const count=c==="All plants"?plants.length:categoryMap[c].length;
    return `<button class="chip ${c===activeCategory?"active":""}" data-cat="${esc(c)}" aria-pressed="${c===activeCategory}">${esc(c)} <span class="category-count">${count}</span></button>`;
  }).join("");
  renderCategorySlider();
}
function showToast(message){const el=$("#actionToast");if(!el)return;el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2100);}
function renderPagination(total){
  const pages=Math.ceil(total/PAGE_SIZE),el=$("#pagination");
  if(!el)return;
  if(pages<=1){el.innerHTML="";return;}
  let buttons=`<button data-page="${currentPage-1}" ${currentPage===1?"disabled":""} aria-label="Previous page">‹</button>`;
  for(let p=1;p<=pages;p++)buttons+=`<button data-page="${p}" class="${p===currentPage?"active":""}" aria-current="${p===currentPage?"page":"false"}">${p}</button>`;
  buttons+=`<button data-page="${currentPage+1}" ${currentPage===pages?"disabled":""} aria-label="Next page">›</button>`;
  el.innerHTML=buttons;
}
function renderPlants(){
  const hasCategory=!!activeCategory;
  const filtered=plants.filter(p=>(!hasCategory||activeCategory==="All plants"||p.cat===activeCategory)&&(p.name+" "+p.cat).toLowerCase().includes(query));
  const grid=$("#plantGrid"),empty=$("#emptyState"),pagination=$("#pagination");
  if(!hasCategory&&!query){grid.innerHTML="";grid.hidden=true;empty.hidden=false;empty.textContent="Choose a category above to start exploring our plants. You can also search by plant name.";$("#resultCount").textContent="Choose a category to explore the collection.";if(pagination)pagination.innerHTML="";return;}
  grid.hidden=false;
  if(!filtered.length){grid.innerHTML="";empty.hidden=false;empty.textContent="No plants found. Try another search or send us a custom request.";$("#resultCount").textContent="0 plants found";if(pagination)pagination.innerHTML="";return;}
  empty.hidden=true;
  const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));currentPage=Math.min(currentPage,pages);
  const visible=filtered.slice((currentPage-1)*PAGE_SIZE,currentPage*PAGE_SIZE);
  grid.innerHTML=visible.map(p=>{const selected=basket.some(x=>x.id===p.id);return `<article class="plant-card ${selected?"is-selected":""}"><div class="plant-photo" data-view="${p.id}" role="button" tabindex="0" aria-label="View ${esc(p.name)} details"><img loading="lazy" src="${p.imgs[0]}" alt="${esc(p.name)}"><span class="view-tag">View details ↗</span></div><div class="plant-info"><small>${esc(p.cat)}</small><h3>${esc(p.name)}</h3><p>Ask us about availability, plant size and suitable options.</p><div class="plant-actions"><button data-view="${p.id}">Details</button><button class="add ${selected?"added":""}" data-add="${p.id}">${selected?"✓ Added · Add again":"＋ Add to basket"}</button></div></div></article>`;}).join("");
  const first=(currentPage-1)*PAGE_SIZE+1,last=Math.min(currentPage*PAGE_SIZE,filtered.length);
  $("#resultCount").textContent=`Showing ${first}–${last} of ${filtered.length} plants${activeCategory&&activeCategory!=="All plants"?` in ${activeCategory}`:""}`;
  renderPagination(filtered.length);
}
function renderFeatured(){let picks=["Neem","Hibiscus","Lotus"].map(n=>plants.find(p=>p.name===n)).filter(Boolean);$("#featuredGrid").innerHTML=picks.map(p=>`<article class="feature-card"><img src="${p.imgs[0]}" alt="${esc(p.name)}"><div class="card-copy"><small>${esc(p.cat)}</small><h3>${esc(p.name)}</h3><p>Explore this plant and enquire with our nursery team.</p></div></article>`).join("");}
function renderBasket(){let count=basket.reduce((a,x)=>a+x.qty,0);$("#basketCount").textContent=count;$("#basketItems").innerHTML=basket.length?basket.map((x,i)=>`<div class="basket-line"><img src="${x.img}" alt=""><div><b>${esc(x.name)}</b><small>${esc(x.cat)}</small><div class="qty-control"><button data-dec="${i}">−</button><span>${x.qty}</span><button data-inc="${i}">+</button><button class="remove-line" data-remove="${i}">Remove</button></div></div></div>`).join(""):`<p class="muted">Your basket is empty. Browse the catalogue to add plants.</p>`;renderPlants();}
function openDrawer(){$("#basketDrawer").classList.add("open");$("#overlay").classList.add("show");}
function closeDrawer(){$("#basketDrawer").classList.remove("open");$("#overlay").classList.remove("show");}
function addItem(id){let p=plants.find(x=>x.id===id),it=basket.find(x=>x.id===id);if(it)it.qty++;else basket.push({id,name:p.name,cat:p.cat,qty:1,img:p.imgs[0]});renderBasket();}
function openPlant(id){let p=plants.find(x=>x.id===id);$("#modalContent").innerHTML=`<div class="modal-layout"><div><img id="modalMainImg" class="modal-main-img" src="${p.imgs[0]}" alt="${esc(p.name)}"><div class="gallery-thumbs">${p.imgs.length>1?p.imgs.map((im,i)=>`<img class="${i===0?"selected":""}" data-gallery="${i}" src="${im}" alt="${esc(p.name)} gallery ${i+1}">`).join(""):'<small class=\"photo-note\">Reference photograph shown where available. Ask the nursery for current stock photos.</small>'}</div></div><div class="modal-info"><small class="eyebrow">${esc(p.cat)}</small><h2>${esc(p.name)}</h2><p>Interested in ${esc(p.name)}? Add it to your enquiry. Ravi can share actual plant photographs, current availability, sizes and pricing through WhatsApp.</p><div class="detail-list"><div><small>AVAILABILITY</small><b>Confirm with nursery</b></div><div><small>PLANT SIZE</small><b>Ask for options</b></div><div><small>PHOTOGRAPHS</small><b>Request actual stock photos</b></div><div><small>PRICE</small><b>Quotation on request</b></div></div><div class="modal-add"><input id="modalQty" type="number" min="1" value="1"><button class="primary-btn" id="modalAdd">Add to basket</button></div></div></div>`;$("#plantModal").dataset.plant=id;$("#plantModal").classList.add("show");$("#overlay").classList.add("show");}
function closeModal(){$("#plantModal").classList.remove("show");$("#overlay").classList.remove("show");}
function validate(){if(!basket.length){alert("Please add at least one plant.");return false;}return true;}
function message(){const details=[];const name=$("#customerName").value.trim(),phone=$("#customerPhone").value.trim(),location=$("#customerLocation").value.trim(),note=$("#customerNote").value.trim();if(name)details.push(`Name: ${name}`);if(phone)details.push(`WhatsApp / contact: ${phone}`);if(location)details.push(`Location: ${location}`);if(note)details.push(`Message: ${note}`);return `Hello Green Frames Nursery,\n\nI would like to enquire about:\n${basket.map((x,i)=>`${i+1}. ${x.name} (${x.cat}) — Quantity: ${x.qty}`).join("\n")}${details.length?`\n\n${details.join("\n")}`:""}\n\nPlease share availability, actual plant photos and quotation. Thank you.`;}
let enquiryFiles=[];
const fileInput=$("#enquiryFiles"),fileList=$("#selectedFiles"),shareFilesBtn=$("#shareFilesBtn");
function formatBytes(bytes){if(bytes<1024*1024)return `${Math.max(1,Math.round(bytes/1024))} KB`;return `${(bytes/1024/1024).toFixed(1)} MB`;}
function renderSelectedFiles(){
  if(!enquiryFiles.length){fileList.innerHTML="<small>No files selected yet.</small>";shareFilesBtn.hidden=true;return;}
  fileList.innerHTML=enquiryFiles.map((file,i)=>`<div class="selected-file">${file.type.startsWith("image/")?`<img class="file-thumb" src="${file.previewUrl}" alt="Preview of ${esc(file.name)}">`:`<span class="file-kind">DOC</span>`}<span class="file-name"><b>${esc(file.name)}</b><small>${formatBytes(file.size)}</small></span><button type="button" data-file-remove="${i}" aria-label="Remove ${esc(file.name)}">×</button></div>`).join("");
  shareFilesBtn.hidden=false;
}
fileInput.addEventListener("change",()=>{
  const incoming=Array.from(fileInput.files||[]);const allowed=/^(image\/(jpeg|png|webp)|application\/pdf|application\/msword|application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.document)$/;
  for(const file of incoming){if(!allowed.test(file.type)&&!(/\.docx?$/i.test(file.name))){showToast(`Skipped unsupported file: ${file.name}`);continue;}if(file.size>20*1024*1024){showToast(`${file.name} is over 20 MB and was skipped`);continue;}if(!enquiryFiles.some(x=>x.name===file.name&&x.size===file.size)){if(file.type.startsWith("image/"))file.previewUrl=URL.createObjectURL(file);enquiryFiles.push(file);}}
  renderSelectedFiles();fileInput.value="";
});
fileList.addEventListener("click",e=>{const b=e.target.closest("[data-file-remove]");if(b){const removed=enquiryFiles.splice(Number(b.dataset.fileRemove),1)[0];if(removed?.previewUrl)URL.revokeObjectURL(removed.previewUrl);renderSelectedFiles();}});
function shareEnquiryFiles(){
  if(!validate())return;
  const textMessage=message();
  if(!enquiryFiles.length){window.open("https://wa.me/919533325551?text="+encodeURIComponent(textMessage),"_blank","noopener");return;}
  if(navigator.share&&navigator.canShare&&navigator.canShare({files:enquiryFiles})){
    navigator.share({title:"Green Frames Nursery enquiry",text:textMessage,files:enquiryFiles}).catch(err=>{if(err.name!=="AbortError")showToast("Sharing was not completed. Please try again.");});
  }else{
    window.open("https://wa.me/919533325551?text="+encodeURIComponent(textMessage+"\n\nI have selected "+enquiryFiles.length+" attachment(s). I will attach them in this WhatsApp chat."),"_blank","noopener");
    showToast("WhatsApp opened. Tap the attachment icon to add your selected files.");
  }
}
function pdf(){if(!validate())return;if(!window.jspdf){alert("PDF library unavailable. Please try again.");return;}const {jsPDF}=window.jspdf,d=new jsPDF();d.setFont("helvetica","bold");d.setFontSize(18);d.text("GREEN FRAMES NURSERY",14,20);d.setFont("helvetica","normal");d.setFontSize(11);d.text("Plant Enquiry Summary",14,30);d.setFontSize(9);let y=42;const fields=[["Customer",$("#customerName").value.trim()],["WhatsApp / contact",$("#customerPhone").value.trim()],["Location",$("#customerLocation").value.trim()],["Message",$("#customerNote").value.trim()]];fields.forEach(([label,value])=>{if(value){d.text(`${label}: ${value}`,14,y);y+=7;}});y+=7;basket.forEach((x,i)=>{if(y>275){d.addPage();y=20;}d.text(`${i+1}. ${x.name} — ${x.cat} — Qty ${x.qty}`,14,y);y+=8;});y+=8;d.text("This is an enquiry only, not a quotation or invoice.",14,y);d.save("Green-Frames-Enquiry.pdf");}
function chooseCategory(name){activeCategory=name;currentPage=1;renderCategories();renderPlants();document.querySelector("#plants").scrollIntoView({behavior:"smooth",block:"start"});}
["#categoryChips","#categorySlider"].forEach(sel=>$(sel).addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(b)chooseCategory(b.dataset.cat);}));
$("#categoryPrev").addEventListener("click",()=>$("#categorySlider").scrollBy({left:-300,behavior:"smooth"}));
$("#categoryNext").addEventListener("click",()=>$("#categorySlider").scrollBy({left:300,behavior:"smooth"}));
$("#plantGrid").addEventListener("click",e=>{let a=e.target.closest("[data-add]"),v=e.target.closest("[data-view]");if(a){addItem(a.dataset.add);showToast("Added to your enquiry basket · You can continue browsing");}else if(v)openPlant(v.dataset.view);});
$("#plantGrid").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-view][role=button]")){e.preventDefault();openPlant(e.target.dataset.view);}});
$("#pagination").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(!b||b.disabled)return;currentPage=Number(b.dataset.page);renderPlants();$("#plants").scrollIntoView({behavior:"smooth",block:"start"});});
$("#featuredGrid").addEventListener("click",()=>document.querySelector("#plants").scrollIntoView({behavior:"smooth"}));
$("#searchInput").addEventListener("input",e=>{query=e.target.value.toLowerCase().trim();currentPage=1;renderPlants();});
$("#basketOpen").addEventListener("click",openDrawer);$("#overlay").addEventListener("click",()=>{closeDrawer();closeModal();});document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closeDrawer));document.querySelectorAll("[data-modal-close]").forEach(b=>b.addEventListener("click",closeModal));
$("#basketItems").addEventListener("click",e=>{let i;if((i=e.target.dataset.inc)!==undefined)basket[i].qty++;else if((i=e.target.dataset.dec)!==undefined)basket[i].qty=Math.max(1,basket[i].qty-1);else if((i=e.target.dataset.remove)!==undefined)basket.splice(i,1);renderBasket();});
$("#modalContent").addEventListener("click",e=>{let g=e.target.closest("[data-gallery]");if(g){let p=plants.find(x=>x.id===$("#plantModal").dataset.plant);$("#modalMainImg").src=p.imgs[+g.dataset.gallery];document.querySelectorAll(".gallery-thumbs img").forEach(x=>x.classList.remove("selected"));g.classList.add("selected");}if(e.target.id==="modalAdd"){let id=$("#plantModal").dataset.plant,p=plants.find(x=>x.id===id),q=Math.max(1,parseInt($("#modalQty").value)||1),it=basket.find(x=>x.id===id);if(it)it.qty+=q;else basket.push({id,name:p.name,cat:p.cat,qty:q,img:p.imgs[0]});closeModal();renderBasket();showToast("Added to your enquiry basket · Continue browsing or open Basket when ready");}});
$("#addCustom").addEventListener("click",()=>{let n=$("#customName").value.trim(),q=Math.max(1,parseInt($("#customQty").value)||1);if(!n){alert("Enter a plant name.");return;}basket.push({id:"custom-"+Date.now(),name:n,cat:"Custom request",qty:q,img:"assets/plants/photo-coming-soon.svg"});$("#customName").value="";renderBasket();});
$("#downloadPdf").addEventListener("click",pdf);$("#shareFilesBtn").addEventListener("click",shareEnquiryFiles);$("#enquiryForm").addEventListener("submit",e=>{e.preventDefault();shareEnquiryFiles();});
$("#langBtn").addEventListener("click",()=>{lang=lang==="en"?"te":"en";document.querySelectorAll("[data-en][data-te]").forEach(el=>el.innerHTML=el.dataset[lang]);$("#langBtn").textContent=lang==="en"?"తెలుగు":"English";});
$("#menuBtn").addEventListener("click",()=>document.querySelector(".site-header nav").classList.toggle("show"));$("#year").textContent=new Date().getFullYear();
renderCategories();renderPlants();renderFeatured();renderBasket();renderSelectedFiles();
