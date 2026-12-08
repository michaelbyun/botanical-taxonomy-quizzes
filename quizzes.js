// Taxonomy data (APG IV, 2016; gymnosperms per Christenhusz et al. 2011) and quiz
// definitions derived from it.
//
// Quizzes come in two modes:
//   sort: click one of `categories` per item. Items: {name, sub, cat, note}
//   type: type the answer.                    Items: {name, sub, answer, note}
//   tree: type the order at each leaf of `tree` (see treeQuiz).
//   families: name the families of each of `sample` orders (see ORDER_FAMILIES).

// ---------------------------------------------------------------------------
// Orders. group: gymnosperm | basal | monocot | eudicot.
// clade: finer placement used by the sorting quizzes.
// obscure: tiny/obscure orders, left out of the order-sorting quizzes.
// ---------------------------------------------------------------------------
const ORDERS = {
  // Gymnosperms (Christenhusz et al. 2011)
  Cycadales:    { group: "gymnosperm", clade: "gymnosperms", ex: "cycads, sago palm" },
  Ginkgoales:   { group: "gymnosperm", clade: "gymnosperms", ex: "ginkgo" },
  Gnetales:     { group: "gymnosperm", clade: "gymnosperms", ex: "Ephedra, Gnetum, Welwitschia" },
  Pinales:      { group: "gymnosperm", clade: "gymnosperms", ex: "pines, firs, spruces, larches, cedars" },
  Araucariales: { group: "gymnosperm", clade: "gymnosperms", ex: "monkey puzzle, kauri, podocarps" },
  Cupressales:  { group: "gymnosperm", clade: "gymnosperms", ex: "cypresses, junipers, redwoods, yews" },

  // ANA grade, magnoliids, and other non-monocot, non-eudicot lineages
  Amborellales:       { group: "basal", clade: "ANA grade", ex: "Amborella" },
  Nymphaeales:        { group: "basal", clade: "ANA grade", ex: "water lilies" },
  Austrobaileyales:   { group: "basal", clade: "ANA grade", ex: "star anise, Schisandra" },
  Chloranthales:      { group: "basal", clade: "mesangiosperms, unplaced", ex: "Chloranthus" },
  Magnoliales:        { group: "basal", clade: "magnoliids", ex: "magnolias, tulip tree, nutmeg, pawpaw" },
  Laurales:           { group: "basal", clade: "magnoliids", ex: "avocado, bay laurel, cinnamon" },
  Canellales:         { group: "basal", clade: "magnoliids", ex: "winter's bark, canella" },
  Piperales:          { group: "basal", clade: "magnoliids", ex: "black pepper, pipevines, wild ginger" },
  Ceratophyllales:    { group: "basal", clade: "sister to eudicots", ex: "hornworts (Ceratophyllum)" },

  // Monocots
  Acorales:      { group: "monocot", clade: "non-commelinid", ex: "sweet flag" },
  Alismatales:   { group: "monocot", clade: "non-commelinid", ex: "aroids, duckweeds, seagrasses" },
  Petrosaviales: { group: "monocot", clade: "non-commelinid", ex: "Petrosavia (mycoheterotrophs)" },
  Dioscoreales:  { group: "monocot", clade: "non-commelinid", ex: "yams" },
  Pandanales:    { group: "monocot", clade: "non-commelinid", ex: "screwpines, Panama hat palm" },
  Liliales:      { group: "monocot", clade: "non-commelinid", ex: "lilies, tulips, trilliums" },
  Asparagales:   { group: "monocot", clade: "non-commelinid", ex: "orchids, onions, irises, agaves" },
  Arecales:      { group: "monocot", clade: "commelinid", ex: "palms" },
  Commelinales:  { group: "monocot", clade: "commelinid", ex: "spiderworts, water hyacinth" },
  Zingiberales:  { group: "monocot", clade: "commelinid", ex: "bananas, gingers, cannas" },
  Poales:        { group: "monocot", clade: "commelinid", ex: "grasses, sedges, bromeliads" },

  // Early-diverging eudicots
  Ranunculales:   { group: "eudicot", clade: "early-diverging eudicot", ex: "buttercups, poppies, barberries" },
  Proteales:      { group: "eudicot", clade: "early-diverging eudicot", ex: "sacred lotus, plane trees, proteas" },
  Trochodendrales:{ group: "eudicot", clade: "early-diverging eudicot", ex: "wheel tree" },
  Buxales:        { group: "eudicot", clade: "early-diverging eudicot", ex: "boxwood" },

  // Core eudicots outside rosids/asterids
  Gunnerales:        { group: "eudicot", clade: "neither", sub: "core eudicots, outside Pentapetalae", ex: "Gunnera" },
  Dilleniales:       { group: "eudicot", clade: "neither", sub: "Pentapetalae, unplaced", ex: "Dillenia, Hibbertia" },
  Saxifragales:      { group: "eudicot", clade: "neither", sub: "superrosids", ex: "peonies, currants, stonecrops, sweetgum, witch hazel" },
  Berberidopsidales: { group: "eudicot", clade: "neither", sub: "superasterids", ex: "coral plant", obscure: true },
  Santalales:        { group: "eudicot", clade: "neither", sub: "superasterids", ex: "sandalwood, mistletoes" },
  Caryophyllales:    { group: "eudicot", clade: "neither", sub: "superasterids", ex: "carnations, cacti, spinach, sundews, buckwheat" },

  // Rosids
  Vitales:         { group: "eudicot", clade: "rosid", sub: "rosids, sister to the rest", ex: "grapes" },
  Zygophyllales:   { group: "eudicot", clade: "rosid", sub: "fabids", ex: "creosote bush, lignum vitae" },
  Celastrales:     { group: "eudicot", clade: "rosid", sub: "fabids", ex: "spindle trees, bittersweet" },
  Oxalidales:      { group: "eudicot", clade: "rosid", sub: "fabids", ex: "wood sorrels, starfruit" },
  Malpighiales:    { group: "eudicot", clade: "rosid", sub: "fabids", ex: "willows, violets, spurges, passionflowers" },
  Fabales:         { group: "eudicot", clade: "rosid", sub: "fabids", ex: "legumes, milkworts" },
  Rosales:         { group: "eudicot", clade: "rosid", sub: "fabids", ex: "roses, figs, nettles, hemp, elms" },
  Fagales:         { group: "eudicot", clade: "rosid", sub: "fabids", ex: "oaks, birches, walnuts, she-oaks" },
  Cucurbitales:    { group: "eudicot", clade: "rosid", sub: "fabids", ex: "gourds, begonias" },
  Geraniales:      { group: "eudicot", clade: "rosid", sub: "malvids", ex: "cranesbills, pelargoniums" },
  Myrtales:        { group: "eudicot", clade: "rosid", sub: "malvids", ex: "myrtles, eucalypts, fuchsias, pomegranate" },
  Crossosomatales: { group: "eudicot", clade: "rosid", sub: "malvids", ex: "bladdernuts, Stachyurus, Crossosoma" },
  Picramniales:    { group: "eudicot", clade: "rosid", sub: "malvids", ex: "Picramnia", obscure: true },
  Huerteales:      { group: "eudicot", clade: "rosid", sub: "malvids", ex: "Tapiscia", obscure: true },
  Sapindales:      { group: "eudicot", clade: "rosid", sub: "malvids", ex: "citrus, maples, mango, mahogany" },
  Malvales:        { group: "eudicot", clade: "rosid", sub: "malvids", ex: "mallows, cacao, cotton, dipterocarps" },
  Brassicales:     { group: "eudicot", clade: "rosid", sub: "malvids", ex: "mustards, capers, papaya" },

  // Asterids
  Cornales:       { group: "eudicot", clade: "asterid", sub: "asterids, early-diverging", ex: "dogwoods, hydrangeas" },
  Ericales:       { group: "eudicot", clade: "asterid", sub: "asterids, early-diverging", ex: "heaths, tea, primroses, persimmons, kiwifruit" },
  Icacinales:     { group: "eudicot", clade: "asterid", sub: "lamiids", ex: "false yam (Icacina), Pyrenacantha" },
  Metteniusales:  { group: "eudicot", clade: "asterid", sub: "lamiids", ex: "Metteniusa", obscure: true },
  Garryales:      { group: "eudicot", clade: "asterid", sub: "lamiids", ex: "silk tassels, Aucuba, Eucommia" },
  Gentianales:    { group: "eudicot", clade: "asterid", sub: "lamiids", ex: "coffee, gentians, milkweeds, periwinkles" },
  Boraginales:    { group: "eudicot", clade: "asterid", sub: "lamiids", ex: "borage, forget-me-nots, comfrey" },
  Vahliales:      { group: "eudicot", clade: "asterid", sub: "lamiids", ex: "Vahlia", obscure: true },
  Solanales:      { group: "eudicot", clade: "asterid", sub: "lamiids", ex: "nightshades, morning glories" },
  Lamiales:       { group: "eudicot", clade: "asterid", sub: "lamiids", ex: "mints, olives, snapdragons, plantains" },
  Aquifoliales:   { group: "eudicot", clade: "asterid", sub: "campanulids", ex: "hollies" },
  Asterales:      { group: "eudicot", clade: "asterid", sub: "campanulids", ex: "daisies, bellflowers" },
  Escalloniales:  { group: "eudicot", clade: "asterid", sub: "campanulids", ex: "Escallonia, Polyosma" },
  Bruniales:      { group: "eudicot", clade: "asterid", sub: "campanulids", ex: "Brunia, Desfontainia" },
  Paracryphiales: { group: "eudicot", clade: "asterid", sub: "campanulids", ex: "Paracryphia", obscure: true },
  Dipsacales:     { group: "eudicot", clade: "asterid", sub: "campanulids", ex: "honeysuckles, teasels, viburnums" },
  Apiales:        { group: "eudicot", clade: "asterid", sub: "campanulids", ex: "carrots, ivies, ginseng" },
};

// ---------------------------------------------------------------------------
// Species: [common name, binomial, order, family, optional extra note]
// ---------------------------------------------------------------------------
const DICOT_SPECIES = [
  // Asterids
  ["Tomato", "Solanum lycopersicum", "Solanales", "Solanaceae"],
  ["Potato", "Solanum tuberosum", "Solanales", "Solanaceae"],
  ["Tobacco", "Nicotiana tabacum", "Solanales", "Solanaceae"],
  ["Sweet potato", "Ipomoea batatas", "Solanales", "Convolvulaceae"],
  ["Field dodder", "Cuscuta campestris", "Solanales", "Convolvulaceae", "parasitic morning glory"],
  ["Common morning glory", "Ipomoea purpurea", "Solanales", "Convolvulaceae"],
  ["Field bindweed", "Convolvulus arvensis", "Solanales", "Convolvulaceae"],
  ["Eggplant", "Solanum melongena", "Solanales", "Solanaceae"],
  ["Chili pepper", "Capsicum annuum", "Solanales", "Solanaceae", "not related to black pepper"],
  ["Garden petunia", "Petunia × atkinsiana", "Solanales", "Solanaceae"],
  ["Sunflower", "Helianthus annuus", "Asterales", "Asteraceae"],
  ["Lettuce", "Lactuca sativa", "Asterales", "Asteraceae"],
  ["Dandelion", "Taraxacum officinale", "Asterales", "Asteraceae"],
  ["Clustered bellflower", "Campanula glomerata", "Asterales", "Campanulaceae"],
  ["Globe artichoke", "Cynara cardunculus", "Asterales", "Asteraceae"],
  ["Florist's chrysanthemum", "Chrysanthemum × morifolium", "Asterales", "Asteraceae"],
  ["Dahlia", "Dahlia pinnata", "Asterales", "Asteraceae"],
  ["African marigold", "Tagetes erecta", "Asterales", "Asteraceae"],
  ["Cardinal flower", "Lobelia cardinalis", "Asterales", "Campanulaceae"],
  ["Coyote brush", "Baccharis pilularis", "Asterales", "Asteraceae", "California native"],
  ["California sagebrush", "Artemisia californica", "Asterales", "Asteraceae", "not a sage; California native"],
  ["Common yarrow", "Achillea millefolium", "Asterales", "Asteraceae", "California native"],
  ["Yellow star-thistle", "Centaurea solstitialis", "Asterales", "Asteraceae", "invasive in California"],
  ["Cape ivy", "Delairea odorata", "Asterales", "Asteraceae", "not an ivy; invasive in California"],
  ["Stevia", "Stevia rebaudiana", "Asterales", "Asteraceae"],
  ["Garden cosmos", "Cosmos bipinnatus", "Asterales", "Asteraceae"],
  ["Haleakalā silversword", "Argyroxiphium sandwicense", "Asterales", "Asteraceae"],
  ["Grass trigger plant", "Stylidium graminifolium", "Asterales", "Stylidiaceae"],
  ["California goldfields", "Lasthenia californica", "Asterales", "Asteraceae", "California native"],
  ["Narrowleaf mule's ears", "Wyethia angustifolia", "Asterales", "Asteraceae", "California native"],
  ["Sunchoke", "Helianthus tuberosus", "Asterales", "Asteraceae", "not an artichoke"],
  ["Bull thistle", "Cirsium vulgare", "Asterales", "Asteraceae", "invasive in California"],
  ["Purple coneflower", "Echinacea purpurea", "Asterales", "Asteraceae"],
  ["Tarragon", "Artemisia dracunculus", "Asterales", "Asteraceae"],
  ["Common ragweed", "Ambrosia artemisiifolia", "Asterales", "Asteraceae"],
  ["Canada goldenrod", "Solidago canadensis", "Asterales", "Asteraceae"],
  ["Red escallonia", "Escallonia rubra", "Escalloniales", "Escalloniaceae"],
  ["Silver brunia", "Brunia laevis", "Bruniales", "Bruniaceae"],
  ["Coffee", "Coffea arabica", "Gentianales", "Rubiaceae"],
  ["Oleander", "Nerium oleander", "Gentianales", "Apocynaceae"],
  ["Stemless gentian", "Gentiana acaulis", "Gentianales", "Gentianaceae"],
  ["Narrowleaf milkweed", "Asclepias fascicularis", "Gentianales", "Apocynaceae", "California native"],
  ["Madagascar periwinkle", "Catharanthus roseus", "Gentianales", "Apocynaceae"],
  ["Madagascar palm", "Pachypodium lamerei", "Gentianales", "Apocynaceae", "not a palm"],
  ["Frangipani", "Plumeria rubra", "Gentianales", "Apocynaceae"],
  ["Quinine tree", "Cinchona officinalis", "Gentianales", "Rubiaceae"],
  ["Gardenia", "Gardenia jasminoides", "Gentianales", "Rubiaceae"],
  ["Wax plant", "Hoya carnosa", "Gentianales", "Apocynaceae"],
  ["Bigleaf periwinkle", "Vinca major", "Gentianales", "Apocynaceae", "invasive in California"],
  ["Strychnine tree", "Strychnos nux-vomica", "Gentianales", "Loganiaceae"],
  ["Cleavers", "Galium aparine", "Gentianales", "Rubiaceae", "California native"],
  ["Madder", "Rubia tinctorum", "Gentianales", "Rubiaceae"],
  ["Noni", "Morinda citrifolia", "Gentianales", "Rubiaceae"],
  ["Borage", "Borago officinalis", "Boraginales", "Boraginaceae"],
  ["Pride of Madeira", "Echium candicans", "Boraginales", "Boraginaceae"],
  ["California phacelia", "Phacelia californica", "Boraginales", "Boraginaceae (Hydrophyllaceae)", "California native"],
  ["Spotted laurel", "Aucuba japonica", "Garryales", "Garryaceae"],
  ["Coast silktassel", "Garrya elliptica", "Garryales", "Garryaceae", "California native"],
  ["Olive", "Olea europaea", "Lamiales", "Oleaceae"],
  ["Spearmint", "Mentha spicata", "Lamiales", "Lamiaceae"],
  ["Basil", "Ocimum basilicum", "Lamiales", "Lamiaceae"],
  ["Sesame", "Sesamum indicum", "Lamiales", "Pedaliaceae"],
  ["Snapdragon", "Antirrhinum majus", "Lamiales", "Plantaginaceae"],
  ["Teak", "Tectona grandis", "Lamiales", "Lamiaceae"],
  ["Ribwort plantain", "Plantago lanceolata", "Lamiales", "Plantaginaceae", "not the banana-like plantain"],
  ["Black mangrove", "Avicennia germinans", "Lamiales", "Acanthaceae", "unlike red mangrove!"],
  ["English lavender", "Lavandula angustifolia", "Lamiales", "Lamiaceae"],
  ["Rosemary", "Salvia rosmarinus", "Lamiales", "Lamiaceae"],
  ["Foxglove", "Digitalis purpurea", "Lamiales", "Plantaginaceae"],
  ["African violet", "Streptocarpus ionanthus", "Lamiales", "Gesneriaceae", "not a violet; formerly Saintpaulia"],
  ["Common broomrape", "Orobanche minor", "Lamiales", "Orobanchaceae"],
  ["Empress tree", "Paulownia tomentosa", "Lamiales", "Paulowniaceae"],
  ["Jacaranda", "Jacaranda mimosifolia", "Lamiales", "Bignoniaceae"],
  ["Common jasmine", "Jasminum officinale", "Lamiales", "Oleaceae"],
  ["Black sage", "Salvia mellifera", "Lamiales", "Lamiaceae", "California native"],
  ["Yerba buena", "Clinopodium douglasii", "Lamiales", "Lamiaceae", "California native"],
  ["Sticky monkeyflower", "Diplacus aurantiacus", "Lamiales", "Phrymaceae", "California native"],
  ["Indian paintbrush", "Castilleja affinis", "Lamiales", "Orobanchaceae", "California native"],
  ["Oregon ash", "Fraxinus latifolia", "Lamiales", "Oleaceae", "California native"],
  ["Common lilac", "Syringa vulgaris", "Lamiales", "Oleaceae"],
  ["Common sage", "Salvia officinalis", "Lamiales", "Lamiaceae"],
  ["Purpletop vervain", "Verbena bonariensis", "Lamiales", "Verbenaceae"],
  ["Southern catalpa", "Catalpa bignonioides", "Lamiales", "Bignoniaceae"],
  ["African tulip tree", "Spathodea campanulata", "Lamiales", "Bignoniaceae"],
  ["Sausage tree", "Kigelia africana", "Lamiales", "Bignoniaceae"],
  ["Cape honeysuckle", "Tecoma capensis", "Lamiales", "Bignoniaceae", "not a honeysuckle"],
  ["Bear's breeches", "Acanthus mollis", "Lamiales", "Acanthaceae"],
  ["Common bladderwort", "Utricularia vulgaris", "Lamiales", "Lentibulariaceae"],
  ["Common butterwort", "Pinguicula vulgaris", "Lamiales", "Lentibulariaceae"],
  ["Great mullein", "Verbascum thapsus", "Lamiales", "Scrophulariaceae"],
  ["Butterfly bush", "Buddleja davidii", "Lamiales", "Scrophulariaceae"],
  ["Darwin's slipper", "Calceolaria uniflora", "Lamiales", "Calceolariaceae"],
  ["Carrot", "Daucus carota", "Apiales", "Apiaceae"],
  ["Ginseng", "Panax ginseng", "Apiales", "Araliaceae"],
  ["English ivy", "Hedera helix", "Apiales", "Araliaceae"],
  ["Japanese aralia", "Fatsia japonica", "Apiales", "Araliaceae"],
  ["Fennel", "Foeniculum vulgare", "Apiales", "Apiaceae"],
  ["Poison hemlock", "Conium maculatum", "Apiales", "Apiaceae"],
  ["Japanese pittosporum", "Pittosporum tobira", "Apiales", "Pittosporaceae"],
  ["Elderberry", "Sambucus nigra", "Dipsacales", "Viburnaceae (Adoxaceae)"],
  ["Japanese honeysuckle", "Lonicera japonica", "Dipsacales", "Caprifoliaceae"],
  ["Wild teasel", "Dipsacus fullonum", "Dipsacales", "Caprifoliaceae"],
  ["Common snowberry", "Symphoricarpos albus", "Dipsacales", "Caprifoliaceae", "California native"],
  ["Sweet scabious", "Scabiosa atropurpurea", "Dipsacales", "Caprifoliaceae"],
  ["English holly", "Ilex aquifolium", "Aquifoliales", "Aquifoliaceae"],
  ["Yerba mate", "Ilex paraguariensis", "Aquifoliales", "Aquifoliaceae"],
  ["Tea", "Camellia sinensis", "Ericales", "Theaceae"],
  ["Japanese camellia", "Camellia japonica", "Ericales", "Theaceae"],
  ["Blueberry", "Vaccinium corymbosum", "Ericales", "Ericaceae"],
  ["Kiwifruit", "Actinidia deliciosa", "Ericales", "Actinidiaceae"],
  ["Persimmon", "Diospyros kaki", "Ericales", "Ebenaceae"],
  ["Ceylon ebony", "Diospyros ebenum", "Ericales", "Ebenaceae"],
  ["Purple pitcher plant", "Sarracenia purpurea", "Ericales", "Sarraceniaceae", "unlike Nepenthes!"],
  ["Ocotillo", "Fouquieria splendens", "Ericales", "Fouquieriaceae", "not a cactus"],
  ["Busy Lizzie", "Impatiens walleriana", "Ericales", "Balsaminaceae"],
  ["Garden balsam", "Impatiens balsamina", "Ericales", "Balsaminaceae"],
  ["Pacific madrone", "Arbutus menziesii", "Ericales", "Ericaceae", "California native"],
  ["Common manzanita", "Arctostaphylos manzanita", "Ericales", "Ericaceae", "California native"],
  ["Salal", "Gaultheria shallon", "Ericales", "Ericaceae", "California native"],
  ["California huckleberry", "Vaccinium ovatum", "Ericales", "Ericaceae", "California native"],
  ["Pacific rhododendron", "Rhododendron macrophyllum", "Ericales", "Ericaceae", "California native"],
  ["Winter heath", "Erica carnea", "Ericales", "Ericaceae"],
  ["Heather", "Calluna vulgaris", "Ericales", "Ericaceae"],
  ["Common primrose", "Primula vulgaris", "Ericales", "Primulaceae"],
  ["Henderson's shooting star", "Primula hendersonii", "Ericales", "Primulaceae", "formerly Dodecatheon; California native"],
  ["Mamey sapote", "Pouteria sapota", "Ericales", "Sapotaceae"],
  ["Shea", "Vitellaria paradoxa", "Ericales", "Sapotaceae"],
  ["Argan", "Sideroxylon spinosum", "Ericales", "Sapotaceae"],
  ["Bigleaf hydrangea", "Hydrangea macrophylla", "Cornales", "Hydrangeaceae"],
  ["Flowering dogwood", "Cornus florida", "Cornales", "Cornaceae"],
  ["Pacific dogwood", "Cornus nuttallii", "Cornales", "Cornaceae", "California native"],

  // Rosids
  ["Apple", "Malus domestica", "Rosales", "Rosaceae"],
  ["Garden strawberry", "Fragaria × ananassa", "Rosales", "Rosaceae"],
  ["Fig", "Ficus carica", "Rosales", "Moraceae"],
  ["Hemp", "Cannabis sativa", "Rosales", "Cannabaceae"],
  ["Hops", "Humulus lupulus", "Rosales", "Cannabaceae"],
  ["Stinging nettle", "Urtica dioica", "Rosales", "Urticaceae"],
  ["American elm", "Ulmus americana", "Rosales", "Ulmaceae"],
  ["Japanese zelkova", "Zelkova serrata", "Rosales", "Ulmaceae"],
  ["Chinese elm", "Ulmus parvifolia", "Rosales", "Ulmaceae"],
  ["White mulberry", "Morus alba", "Rosales", "Moraceae"],
  ["Breadfruit", "Artocarpus altilis", "Rosales", "Moraceae"],
  ["Creeping fig", "Ficus pumila", "Rosales", "Moraceae"],
  ["Indian laurel fig", "Ficus microcarpa", "Rosales", "Moraceae"],
  ["Jujube", "Ziziphus jujuba", "Rosales", "Rhamnaceae"],
  ["Almond", "Prunus amygdalus", "Rosales", "Rosaceae"],
  ["Loquat", "Eriobotrya japonica", "Rosales", "Rosaceae"],
  ["Toyon", "Heteromeles arbutifolia", "Rosales", "Rosaceae", "California native"],
  ["Chamise", "Adenostoma fasciculatum", "Rosales", "Rosaceae", "California native"],
  ["Thimbleberry", "Rubus parviflorus", "Rosales", "Rosaceae", "California native"],
  ["Himalayan blackberry", "Rubus armeniacus", "Rosales", "Rosaceae", "invasive in California"],
  ["Red tip photinia", "Photinia × fraseri", "Rosales", "Rosaceae"],
  ["Blueblossom", "Ceanothus thyrsiflorus", "Rosales", "Rhamnaceae", "\"California lilac\", not a lilac; California native"],
  ["California coffeeberry", "Frangula californica", "Rosales", "Rhamnaceae", "California native"],
  ["Garden pea", "Pisum sativum", "Fabales", "Fabaceae"],
  ["Soybean", "Glycine max", "Fabales", "Fabaceae"],
  ["Tamarind", "Tamarindus indica", "Fabales", "Fabaceae"],
  ["Peanut", "Arachis hypogaea", "Fabales", "Fabaceae"],
  ["Alfalfa", "Medicago sativa", "Fabales", "Fabaceae"],
  ["True indigo", "Indigofera tinctoria", "Fabales", "Fabaceae"],
  ["Silver wattle", "Acacia dealbata", "Fabales", "Fabaceae"],
  ["Western redbud", "Cercis occidentalis", "Fabales", "Fabaceae", "California native"],
  ["Silver bush lupine", "Lupinus albifrons", "Fabales", "Fabaceae", "California native"],
  ["French broom", "Genista monspessulana", "Fabales", "Fabaceae", "invasive in California"],
  ["Chickpea", "Cicer arietinum", "Fabales", "Fabaceae"],
  ["Lentil", "Lens culinaris", "Fabales", "Fabaceae"],
  ["Common bean", "Phaseolus vulgaris", "Fabales", "Fabaceae"],
  ["Honey mesquite", "Prosopis glandulosa", "Fabales", "Fabaceae"],
  ["Sensitive plant", "Mimosa pudica", "Fabales", "Fabaceae"],
  ["Chinese wisteria", "Wisteria sinensis", "Fabales", "Fabaceae"],
  ["Black locust", "Robinia pseudoacacia", "Fabales", "Fabaceae"],
  ["Common milkwort", "Polygala vulgaris", "Fabales", "Polygalaceae", "not a legume"],
  ["English oak", "Quercus robur", "Fagales", "Fagaceae"],
  ["Silver birch", "Betula pendula", "Fagales", "Betulaceae"],
  ["Walnut", "Juglans regia", "Fagales", "Juglandaceae"],
  ["Beach she-oak", "Casuarina equisetifolia", "Fagales", "Casuarinaceae", "not an oak"],
  ["Sweet chestnut", "Castanea sativa", "Fagales", "Fagaceae"],
  ["Common hazel", "Corylus avellana", "Fagales", "Betulaceae"],
  ["Cork oak", "Quercus suber", "Fagales", "Fagaceae"],
  ["Coast live oak", "Quercus agrifolia", "Fagales", "Fagaceae", "California native"],
  ["Valley oak", "Quercus lobata", "Fagales", "Fagaceae", "California native"],
  ["Tanoak", "Notholithocarpus densiflorus", "Fagales", "Fagaceae", "California native"],
  ["European beech", "Fagus sylvatica", "Fagales", "Fagaceae"],
  ["White alder", "Alnus rhombifolia", "Fagales", "Betulaceae", "California native"],
  ["European hornbeam", "Carpinus betulus", "Fagales", "Betulaceae"],
  ["California black walnut", "Juglans hindsii", "Fagales", "Juglandaceae", "California native"],
  ["Pacific wax myrtle", "Morella californica", "Fagales", "Myricaceae", "not a myrtle; California native"],
  ["Cucumber", "Cucumis sativus", "Cucurbitales", "Cucurbitaceae"],
  ["Pumpkin", "Cucurbita pepo", "Cucurbitales", "Cucurbitaceae"],
  ["Wax begonia", "Begonia cucullata", "Cucurbitales", "Begoniaceae"],
  ["California manroot", "Marah fabacea", "Cucurbitales", "Cucurbitaceae", "California native"],
  ["Squirting cucumber", "Ecballium elaterium", "Cucurbitales", "Cucurbitaceae"],
  ["Black cottonwood", "Populus trichocarpa", "Malpighiales", "Salicaceae"],
  ["Cassava", "Manihot esculenta", "Malpighiales", "Euphorbiaceae"],
  ["Passionfruit", "Passiflora edulis", "Malpighiales", "Passifloraceae"],
  ["Rafflesia", "Rafflesia arnoldii", "Malpighiales", "Rafflesiaceae"],
  ["Sweet violet", "Viola odorata", "Malpighiales", "Violaceae"],
  ["Flax", "Linum usitatissimum", "Malpighiales", "Linaceae"],
  ["Poinsettia", "Euphorbia pulcherrima", "Malpighiales", "Euphorbiaceae"],
  ["Castor bean", "Ricinus communis", "Malpighiales", "Euphorbiaceae", "not a legume"],
  ["Red mangrove", "Rhizophora mangle", "Malpighiales", "Rhizophoraceae"],
  ["Coca", "Erythroxylum coca", "Malpighiales", "Erythroxylaceae"],
  ["Fremont cottonwood", "Populus fremontii", "Malpighiales", "Salicaceae", "California native"],
  ["Arroyo willow", "Salix lasiolepis", "Malpighiales", "Salicaceae", "California native"],
  ["Quaking aspen", "Populus tremuloides", "Malpighiales", "Salicaceae", "California native"],
  ["Chinese tallow", "Triadica sebifera", "Malpighiales", "Euphorbiaceae"],
  ["Rubber tree", "Hevea brasiliensis", "Malpighiales", "Euphorbiaceae"],
  ["Mediterranean spurge", "Euphorbia characias", "Malpighiales", "Euphorbiaceae"],
  ["Garden pansy", "Viola × wittrockiana", "Malpighiales", "Violaceae"],
  ["Autograph tree", "Clusia rosea", "Malpighiales", "Clusiaceae"],
  ["Wood sorrel", "Oxalis acetosella", "Oxalidales", "Oxalidaceae"],
  ["Redwood sorrel", "Oxalis oregana", "Oxalidales", "Oxalidaceae", "California native"],
  ["Bermuda buttercup", "Oxalis pes-caprae", "Oxalidales", "Oxalidaceae", "not a buttercup; invasive in California"],
  ["Starfruit", "Averrhoa carambola", "Oxalidales", "Oxalidaceae"],
  ["Albany pitcher plant", "Cephalotus follicularis", "Oxalidales", "Cephalotaceae"],
  ["Spindle", "Euonymus europaeus", "Celastrales", "Celastraceae"],
  ["Creosote bush", "Larrea tridentata", "Zygophyllales", "Zygophyllaceae"],
  ["Zonal geranium", "Pelargonium × hortorum", "Geraniales", "Geraniaceae"],
  ["Giant honeybush", "Melianthus major", "Geraniales", "Francoaceae"],
  ["Redstem filaree", "Erodium cicutarium", "Geraniales", "Geraniaceae"],
  ["Thale cress", "Arabidopsis thaliana", "Brassicales", "Brassicaceae"],
  ["Cabbage", "Brassica oleracea", "Brassicales", "Brassicaceae"],
  ["Papaya", "Carica papaya", "Brassicales", "Caricaceae"],
  ["Garden nasturtium", "Tropaeolum majus", "Brassicales", "Tropaeolaceae"],
  ["Caper", "Capparis spinosa", "Brassicales", "Capparaceae"],
  ["Wasabi", "Eutrema japonicum", "Brassicales", "Brassicaceae"],
  ["Bok choy", "Brassica rapa", "Brassicales", "Brassicaceae"],
  ["Radish", "Raphanus sativus", "Brassicales", "Brassicaceae"],
  ["Black mustard", "Brassica nigra", "Brassicales", "Brassicaceae"],
  ["Stock", "Matthiola incana", "Brassicales", "Brassicaceae"],
  ["Upland cotton", "Gossypium hirsutum", "Malvales", "Malvaceae"],
  ["Cacao", "Theobroma cacao", "Malvales", "Malvaceae"],
  ["Durian", "Durio zibethinus", "Malvales", "Malvaceae"],
  ["Baobab", "Adansonia digitata", "Malvales", "Malvaceae"],
  ["Kapok", "Ceiba pentandra", "Malvales", "Malvaceae"],
  ["Small-leaved linden", "Tilia cordata", "Malvales", "Malvaceae"],
  ["Winter daphne", "Daphne odora", "Malvales", "Thymelaeaceae"],
  ["Gum rockrose", "Cistus ladanifer", "Malvales", "Cistaceae"],
  ["Snow-in-summer", "Melaleuca linariifolia", "Myrtales", "Myrtaceae"],
  ["Sweet orange", "Citrus × sinensis", "Sapindales", "Rutaceae"],
  ["Sugar maple", "Acer saccharum", "Sapindales", "Sapindaceae"],
  ["Mango", "Mangifera indica", "Sapindales", "Anacardiaceae"],
  ["Lychee", "Litchi chinensis", "Sapindales", "Sapindaceae"],
  ["Cashew", "Anacardium occidentale", "Sapindales", "Anacardiaceae"],
  ["Pacific poison oak", "Toxicodendron diversilobum", "Sapindales", "Anacardiaceae", "not an oak; California native"],
  ["Horse chestnut", "Aesculus hippocastanum", "Sapindales", "Sapindaceae", "not a true chestnut"],
  ["California buckeye", "Aesculus californica", "Sapindales", "Sapindaceae", "California native"],
  ["Japanese maple", "Acer palmatum", "Sapindales", "Sapindaceae"],
  ["Bigleaf maple", "Acer macrophyllum", "Sapindales", "Sapindaceae", "California native"],
  ["Hopbush", "Dodonaea viscosa", "Sapindales", "Sapindaceae"],
  ["Lemon", "Citrus × limon", "Sapindales", "Rutaceae"],
  ["Sichuan pepper", "Zanthoxylum bungeanum", "Sapindales", "Rutaceae", "not related to black pepper"],
  ["Myrrh", "Commiphora myrrha", "Sapindales", "Burseraceae"],
  ["Honduran mahogany", "Swietenia macrophylla", "Sapindales", "Meliaceae"],
  ["Tasmanian blue gum", "Eucalyptus globulus", "Myrtales", "Myrtaceae"],
  ["Pomegranate", "Punica granatum", "Myrtales", "Lythraceae"],
  ["Hardy fuchsia", "Fuchsia magellanica", "Myrtales", "Onagraceae"],
  ["Clove", "Syzygium aromaticum", "Myrtales", "Myrtaceae"],
  ["Guava", "Psidium guajava", "Myrtales", "Myrtaceae"],
  ["Common evening primrose", "Oenothera biennis", "Myrtales", "Onagraceae", "not a primrose"],
  ["ʻŌhiʻa lehua", "Metrosideros polymorpha", "Myrtales", "Myrtaceae"],
  ["Pōhutukawa", "Metrosideros excelsa", "Myrtales", "Myrtaceae"],
  ["California fuchsia", "Epilobium canum", "Myrtales", "Onagraceae", "California native"],
  ["Crape myrtle", "Lagerstroemia indica", "Myrtales", "Lythraceae", "not a true myrtle"],
  ["Princess flower", "Pleroma urvilleanum", "Myrtales", "Melastomataceae", "formerly Tibouchina"],
  ["Miconia", "Miconia calvescens", "Myrtales", "Melastomataceae", "invasive in Hawaiʻi and Tahiti"],
  ["Rose grape", "Medinilla magnifica", "Myrtales", "Melastomataceae"],
  ["Crimson bottlebrush", "Melaleuca citrina", "Myrtales", "Myrtaceae", "formerly Callistemon"],
  ["Feijoa", "Acca sellowiana", "Myrtales", "Myrtaceae"],
  ["Allspice", "Pimenta dioica", "Myrtales", "Myrtaceae"],
  ["Farewell-to-spring", "Clarkia amoena", "Myrtales", "Onagraceae", "California native"],
  ["Grape", "Vitis vinifera", "Vitales", "Vitaceae", "rosid per APG IV"],
  ["Virginia creeper", "Parthenocissus quinquefolia", "Vitales", "Vitaceae"],
  ["Mayten", "Maytenus boaria", "Celastrales", "Celastraceae"],

  // Core eudicots outside rosids/asterids
  ["Spinach", "Spinacia oleracea", "Caryophyllales", "Amaranthaceae"],
  ["Beet", "Beta vulgaris", "Caryophyllales", "Amaranthaceae"],
  ["Quinoa", "Chenopodium quinoa", "Caryophyllales", "Amaranthaceae"],
  ["Carnation", "Dianthus caryophyllus", "Caryophyllales", "Caryophyllaceae"],
  ["Saguaro", "Carnegiea gigantea", "Caryophyllales", "Cactaceae"],
  ["Prickly pear", "Opuntia ficus-indica", "Caryophyllales", "Cactaceae"],
  ["Mistletoe cactus", "Rhipsalis baccifera", "Caryophyllales", "Cactaceae", "only cactus native outside the Americas"],
  ["Queen of the night", "Epiphyllum oxypetalum", "Caryophyllales", "Cactaceae"],
  ["Barbados gooseberry", "Pereskia aculeata", "Caryophyllales", "Cactaceae", "a leafy cactus"],
  ["Buckwheat", "Fagopyrum esculentum", "Caryophyllales", "Polygonaceae"],
  ["Rhubarb", "Rheum rhabarbarum", "Caryophyllales", "Polygonaceae"],
  ["Venus flytrap", "Dionaea muscipula", "Caryophyllales", "Droseraceae"],
  ["Tropical pitcher plant", "Nepenthes alata", "Caryophyllales", "Nepenthaceae", "unlike Sarracenia!"],
  ["Giant Malaysian pitcher plant", "Nepenthes maxima", "Caryophyllales", "Nepenthaceae"],
  ["Bougainvillea", "Bougainvillea glabra", "Caryophyllales", "Nyctaginaceae"],
  ["Pink sand verbena", "Abronia umbellata", "Caryophyllales", "Nyctaginaceae", "not a verbena; California native"],
  ["Jojoba", "Simmondsia chinensis", "Caryophyllales", "Simmondsiaceae"],
  ["Round-leaved sundew", "Drosera rotundifolia", "Caryophyllales", "Droseraceae"],
  ["Highway ice plant", "Carpobrotus edulis", "Caryophyllales", "Aizoaceae"],
  ["Living stones", "Lithops lesliei", "Caryophyllales", "Aizoaceae"],
  ["Alluaudia", "Alluaudia procera", "Caryophyllales", "Didiereaceae", "not a cactus"],
  ["Elephant bush", "Portulacaria afra", "Caryophyllales", "Didiereaceae"],
  ["Epazote", "Dysphania ambrosioides", "Caryophyllales", "Amaranthaceae"],
  ["Globe amaranth", "Gomphrena globosa", "Caryophyllales", "Amaranthaceae"],
  ["Love-lies-bleeding", "Amaranthus caudatus", "Caryophyllales", "Amaranthaceae"],
  ["Purslane", "Portulaca oleracea", "Caryophyllales", "Portulacaceae"],
  ["Miner's lettuce", "Claytonia perfoliata", "Caryophyllales", "Montiaceae", "California native"],
  ["Red maids", "Calandrinia menziesii", "Caryophyllales", "Montiaceae", "California native"],
  ["Siskiyou lewisia", "Lewisia cotyledon", "Caryophyllales", "Montiaceae", "California native"],
  ["Rock purslane", "Cistanthe grandiflora", "Caryophyllales", "Montiaceae"],
  ["California buckwheat", "Eriogonum fasciculatum", "Caryophyllales", "Polygonaceae", "California native"],
  ["Japanese knotweed", "Reynoutria japonica", "Caryophyllales", "Polygonaceae"],
  ["Pickleweed", "Salicornia pacifica", "Caryophyllales", "Amaranthaceae", "California native"],
  ["American pokeweed", "Phytolacca americana", "Caryophyllales", "Phytolaccaceae"],
  ["Cape leadwort", "Plumbago auriculata", "Caryophyllales", "Plumbaginaceae"],
  ["Sand rose", "Anacampseros rufescens", "Caryophyllales", "Anacampserotaceae"],
  ["European mistletoe", "Viscum album", "Santalales", "Santalaceae"],
  ["Indian sandalwood", "Santalum album", "Santalales", "Santalaceae"],
  ["Oak mistletoe", "Phoradendron leucarpum", "Santalales", "Santalaceae", "California native"],
  ["Chinese peony", "Paeonia lactiflora", "Saxifragales", "Paeoniaceae"],
  ["Blackcurrant", "Ribes nigrum", "Saxifragales", "Grossulariaceae"],
  ["Red-flowering currant", "Ribes sanguineum", "Saxifragales", "Grossulariaceae", "California native"],
  ["Sweetgum", "Liquidambar styraciflua", "Saxifragales", "Altingiaceae"],
  ["Jade plant", "Crassula ovata", "Saxifragales", "Crassulaceae"],
  ["Witch hazel", "Hamamelis virginiana", "Saxifragales", "Hamamelidaceae"],
  ["Tree aeonium", "Aeonium arboreum", "Saxifragales", "Crassulaceae"],
  ["Bluff lettuce", "Dudleya farinosa", "Saxifragales", "Crassulaceae", "California native"],
  ["Purple saxifrage", "Saxifraga oppositifolia", "Saxifragales", "Saxifragaceae"],
  ["Indian rhubarb", "Darmera peltata", "Saxifragales", "Saxifragaceae", "California native"],
  ["Elephant apple", "Dillenia indica", "Dilleniales", "Dilleniaceae"],
  ["Giant rhubarb", "Gunnera manicata", "Gunnerales", "Gunneraceae", "core eudicot but not Pentapetalae"],

  // Early-diverging eudicots
  ["Meadow buttercup", "Ranunculus acris", "Ranunculales", "Ranunculaceae"],
  ["Opium poppy", "Papaver somniferum", "Ranunculales", "Papaveraceae"],
  ["Common barberry", "Berberis vulgaris", "Ranunculales", "Berberidaceae"],
  ["Western columbine", "Aquilegia formosa", "Ranunculales", "Ranunculaceae", "California native"],
  ["California poppy", "Eschscholzia californica", "Ranunculales", "Papaveraceae", "California native"],
  ["Western bleeding heart", "Dicentra formosa", "Ranunculales", "Papaveraceae", "California native"],
  ["Oregon grape", "Berberis aquifolium", "Ranunculales", "Berberidaceae", "not a grape"],
  ["Heavenly bamboo", "Nandina domestica", "Ranunculales", "Berberidaceae", "not a bamboo"],
  ["Sacred lotus", "Nelumbo nucifera", "Proteales", "Nelumbonaceae", "not a water lily!"],
  ["London plane", "Platanus × hispanica", "Proteales", "Platanaceae"],
  ["Macadamia", "Macadamia integrifolia", "Proteales", "Proteaceae"],
  ["Coast banksia", "Banksia integrifolia", "Proteales", "Proteaceae"],
  ["Pincushion protea", "Leucospermum cordifolium", "Proteales", "Proteaceae", "not a Protea"],
  ["Western sycamore", "Platanus racemosa", "Proteales", "Platanaceae", "California native"],
  ["Common boxwood", "Buxus sempervirens", "Buxales", "Buxaceae"],

  // Magnoliids, ANA grade, and other non-eudicot dicots
  ["Southern magnolia", "Magnolia grandiflora", "Magnoliales", "Magnoliaceae"],
  ["Tulip tree", "Liriodendron tulipifera", "Magnoliales", "Magnoliaceae"],
  ["Nutmeg", "Myristica fragrans", "Magnoliales", "Myristicaceae"],
  ["Pawpaw", "Asimina triloba", "Magnoliales", "Annonaceae"],
  ["Cherimoya", "Annona cherimola", "Magnoliales", "Annonaceae"],
  ["Avocado", "Persea americana", "Laurales", "Lauraceae"],
  ["Cinnamon", "Cinnamomum verum", "Laurales", "Lauraceae"],
  ["Bay laurel", "Laurus nobilis", "Laurales", "Lauraceae"],
  ["Sassafras", "Sassafras albidum", "Laurales", "Lauraceae"],
  ["California bay laurel", "Umbellularia californica", "Laurales", "Lauraceae", "California native"],
  ["Western spicebush", "Calycanthus occidentalis", "Laurales", "Calycanthaceae", "California native"],
  ["Black pepper", "Piper nigrum", "Piperales", "Piperaceae"],
  ["Canadian wild ginger", "Asarum canadense", "Piperales", "Aristolochiaceae", "not a true ginger"],
  ["Baby rubber plant", "Peperomia obtusifolia", "Piperales", "Piperaceae"],
  ["California pipevine", "Aristolochia californica", "Piperales", "Aristolochiaceae", "California native"],
  ["Western wild ginger", "Asarum caudatum", "Piperales", "Aristolochiaceae", "not a true ginger; California native"],
  ["Hydnora", "Hydnora africana", "Piperales", "Aristolochiaceae", "root parasite"],
  ["White water lily", "Nymphaea alba", "Nymphaeales", "Nymphaeaceae"],
  ["Giant water lily", "Victoria amazonica", "Nymphaeales", "Nymphaeaceae"],
  ["Star anise", "Illicium verum", "Austrobaileyales", "Schisandraceae"],
  ["Amborella", "Amborella trichopoda", "Amborellales", "Amborellaceae"],
  ["Rigid hornwort", "Ceratophyllum demersum", "Ceratophyllales", "Ceratophyllaceae"],
  // Added December 2026
  ["Peruvian pepper tree", "Schinus molle", "Sapindales", "Anacardiaceae", "not a true pepper; invasive in California"],
  ["Silk floss tree", "Ceiba speciosa", "Malvales", "Malvaceae"],
  ["Sal", "Shorea robusta", "Malvales", "Dipterocarpaceae", "a dipterocarp"],
  ["Mountain papaya", "Vasconcellea pubescens", "Brassicales", "Caricaceae"],
  ["Bear's paw", "Cotyledon tomentosa", "Saxifragales", "Crassulaceae"],
  ["Shrimp plant", "Justicia brandegeeana", "Lamiales", "Acanthaceae"],
  ["Goldfish plant", "Columnea gloriosa", "Lamiales", "Gesneriaceae"],
  ["Lipstick plant", "Aeschynanthus longicaulis", "Lamiales", "Gesneriaceae"],
  ["String of pearls", "Curio rowleyanus", "Asterales", "Asteraceae"],
  ["Trailing watermelon begonia", "Pellionia repens", "Rosales", "Urticaceae", "not a begonia; formerly Procris"],
  ["Ant plant", "Myrmecodia tuberosa", "Gentianales", "Rubiaceae"],
  ["Silver tree", "Leucadendron argenteum", "Proteales", "Proteaceae"],
  ["Indian hawthorn", "Rhaphiolepis indica", "Rosales", "Rosaceae", "not a true hawthorn"],
  ["Mountain cabbage tree", "Cussonia paniculata", "Apiales", "Araliaceae"],
  ["Queensland bottle tree", "Brachychiton rupestris", "Malvales", "Malvaceae"],
  ["Kurrajong", "Brachychiton populneus", "Malvales", "Malvaceae"],
  ["Silky oak", "Grevillea robusta", "Proteales", "Proteaceae", "not an oak"],
  ["Tree of heaven", "Ailanthus altissima", "Sapindales", "Simaroubaceae", "invasive in California"],
  ["St. John's wort", "Hypericum perforatum", "Malpighiales", "Hypericaceae"],
  ["Moringa", "Moringa oleifera", "Brassicales", "Moringaceae"],
  ["Frankincense", "Boswellia sacra", "Sapindales", "Burseraceae"],
  ["Wintergreen", "Gaultheria procumbens", "Ericales", "Ericaceae"],
  ["Ceratostema", "Ceratostema rauhii", "Ericales", "Ericaceae"],
  ["Persian buttercup", "Ranunculus asiaticus", "Ranunculales", "Ranunculaceae"],
  ["Pomelo", "Citrus maxima", "Sapindales", "Rutaceae"],
  ["Rex begonia", "Begonia rex", "Cucurbitales", "Begoniaceae"],
  ["Bottle gourd", "Lagenaria siceraria", "Cucurbitales", "Cucurbitaceae"],
  ["Cobra lily", "Darlingtonia californica", "Ericales", "Sarraceniaceae", "not a lily; California native"],
  ["Lion's tail", "Leonotis leonurus", "Lamiales", "Lamiaceae"],
  ["Carolina laurel cherry", "Prunus caroliniana", "Rosales", "Rosaceae", "not a laurel"],
  ["Kangaroo vine", "Cissus antarctica", "Vitales", "Vitaceae"],
  ["Koa", "Acacia koa", "Fabales", "Fabaceae"],
  ["Strawberry tree", "Arbutus unedo", "Ericales", "Ericaceae"],
  ["Osage orange", "Maclura pomifera", "Rosales", "Moraceae", "not an orange"],
  ["Soursop", "Annona muricata", "Magnoliales", "Annonaceae"],
  ["Wintercreeper", "Euonymus fortunei", "Celastrales", "Celastraceae"],
  ["Silver carpet", "Dymondia margaretae", "Asterales", "Asteraceae"],
  ["Statice", "Limonium sinuatum", "Caryophyllales", "Plumbaginaceae"],
  ["Desert rose", "Adenium obesum", "Gentianales", "Apocynaceae", "not a rose"],
  ["Shield aralia", "Polyscias scutellaria", "Apiales", "Araliaceae"],
  ["Brassaiopsis", "Brassaiopsis ciliata", "Apiales", "Araliaceae"],
  ["Bradford pear", "Pyrus calleryana", "Rosales", "Rosaceae", "a Callery pear cultivar; invasive"],
  ["Lantana", "Lantana camara", "Lamiales", "Verbenaceae"],
  ["Chayote", "Sechium edule", "Cucurbitales", "Cucurbitaceae"],
  ["Biophytum", "Biophytum sensitivum", "Oxalidales", "Oxalidaceae"],
  ["Red alder", "Cunonia capensis", "Oxalidales", "Cunoniaceae", "not an alder"],
  ["Sierra bladdernut", "Staphylea bolanderi", "Crossosomatales", "Staphyleaceae", "California native"],
  ["Yaupon", "Ilex vomitoria", "Aquifoliales", "Aquifoliaceae"],
  ["Tristerix aphyllus", "Tristerix aphyllus", "Santalales", "Loranthaceae", "leafless mistletoe that lives inside cacti"],
  ["Western Australian Christmas tree", "Nuytsia floribunda", "Santalales", "Loranthaceae", "a tree-sized mistletoe"],
  ["Rainbow plant", "Byblis liniflora", "Lamiales", "Byblidaceae"],
  ["Oriental bittersweet", "Celastrus orbiculatus", "Celastrales", "Celastraceae"],
  ["Yellow meranti", "Shorea faguetiana", "Malvales", "Dipterocarpaceae", "a dipterocarp"],
  ["Mountain ash", "Eucalyptus regnans", "Myrtales", "Myrtaceae", "not an ash"],
  ["Ramie", "Boehmeria nivea", "Rosales", "Urticaceae"],
  ["Jackfruit", "Artocarpus heterophyllus", "Rosales", "Moraceae"],
  ["Giant blazing star", "Mentzelia laevicaulis", "Cornales", "Loasaceae", "California native"],
  ["Black-eyed Susan vine", "Thunbergia alata", "Lamiales", "Acanthaceae"],
  ["Persian shield", "Strobilanthes dyeriana", "Lamiales", "Acanthaceae"],
  ["Trumpet vine", "Campsis radicans", "Lamiales", "Bignoniaceae"],
  ["Cannonball tree", "Couroupita guianensis", "Ericales", "Lecythidaceae"],
];

const MONOCOT_SPECIES = [
  ["Sweet flag", "Acorus calamus", "Acorales", "Acoraceae"],
  ["Calla lily", "Zantedeschia aethiopica", "Alismatales", "Araceae", "not a true lily"],
  ["Taro", "Colocasia esculenta", "Alismatales", "Araceae"],
  ["Swiss cheese plant", "Monstera deliciosa", "Alismatales", "Araceae"],
  ["Common duckweed", "Lemna minor", "Alismatales", "Araceae"],
  ["Eelgrass", "Zostera marina", "Alismatales", "Zosteraceae"],
  ["Broadleaf arrowhead", "Sagittaria latifolia", "Alismatales", "Alismataceae"],
  ["Canadian waterweed", "Elodea canadensis", "Alismatales", "Hydrocharitaceae"],
  ["Western skunk cabbage", "Lysichiton americanus", "Alismatales", "Araceae", "California native"],
  ["Titan arum", "Amorphophallus titanum", "Alismatales", "Araceae"],
  ["Tree philodendron", "Thaumatophyllum bipinnatifidum", "Alismatales", "Araceae"],
  ["Water lettuce", "Pistia stratiotes", "Alismatales", "Araceae"],
  ["Manatee grass", "Syringodium filiforme", "Alismatales", "Cymodoceaceae", "seagrass"],
  ["Water yam", "Dioscorea alata", "Dioscoreales", "Dioscoreaceae"],
  ["Bat flower", "Tacca chantrieri", "Dioscoreales", "Dioscoreaceae"],
  ["Elephant's foot", "Dioscorea elephantipes", "Dioscoreales", "Dioscoreaceae"],
  ["Screwpine", "Pandanus tectorius", "Pandanales", "Pandanaceae"],
  ["Panama hat palm", "Carludovica palmata", "Pandanales", "Cyclanthaceae", "not a true palm"],
  ["Garden tulip", "Tulipa gesneriana", "Liliales", "Liliaceae"],
  ["Easter lily", "Lilium longiflorum", "Liliales", "Liliaceae"],
  ["Great white trillium", "Trillium grandiflorum", "Liliales", "Melanthiaceae"],
  ["Roundleaf greenbrier", "Smilax rotundifolia", "Liliales", "Smilacaceae"],
  ["Peruvian lily", "Alstroemeria aurea", "Liliales", "Alstroemeriaceae"],
  ["Autumn crocus", "Colchicum autumnale", "Liliales", "Colchicaceae", "not a true crocus"],
  ["Leopard lily", "Lilium pardalinum", "Liliales", "Liliaceae", "California native"],
  ["Mariposa lily", "Calochortus venustus", "Liliales", "Liliaceae", "California native"],
  ["Bear grass", "Xerophyllum tenax", "Liliales", "Melanthiaceae", "not a grass; California native"],
  ["California corn lily", "Veratrum californicum", "Liliales", "Melanthiaceae", "California native"],
  ["Vanilla", "Vanilla planifolia", "Asparagales", "Orchidaceae"],
  ["Moth orchid", "Phalaenopsis amabilis", "Asparagales", "Orchidaceae"],
  ["Onion", "Allium cepa", "Asparagales", "Amaryllidaceae"],
  ["Garlic", "Allium sativum", "Asparagales", "Amaryllidaceae"],
  ["Wild daffodil", "Narcissus pseudonarcissus", "Asparagales", "Amaryllidaceae"],
  ["Asparagus", "Asparagus officinalis", "Asparagales", "Asparagaceae"],
  ["Blue agave", "Agave tequilana", "Asparagales", "Asparagaceae"],
  ["Sisal", "Agave sisalana", "Asparagales", "Asparagaceae"],
  ["Joshua tree", "Yucca brevifolia", "Asparagales", "Asparagaceae"],
  ["Aloe vera", "Aloe vera", "Asparagales", "Asphodelaceae"],
  ["Bearded iris", "Iris germanica", "Asparagales", "Iridaceae"],
  ["Saffron crocus", "Crocus sativus", "Asparagales", "Iridaceae"],
  ["Daylily", "Hemerocallis fulva", "Asparagales", "Asphodelaceae", "not a true lily"],
  ["Dragon tree", "Dracaena draco", "Asparagales", "Asparagaceae"],
  ["Ti plant", "Cordyline fruticosa", "Asparagales", "Asparagaceae"],
  ["New Zealand flax", "Phormium tenax", "Asparagales", "Asphodelaceae", "not a true flax"],
  ["Common hyacinth", "Hyacinthus orientalis", "Asparagales", "Asparagaceae"],
  ["Hosta", "Hosta sieboldiana", "Asparagales", "Asparagaceae"],
  ["Lily of the Nile", "Agapanthus africanus", "Asparagales", "Amaryllidaceae", "not a true lily"],
  ["Soap plant", "Chlorogalum pomeridianum", "Asparagales", "Asparagaceae", "California native"],
  ["Blue dicks", "Dipterostemon capitatus", "Asparagales", "Asparagaceae", "California native"],
  ["Douglas iris", "Iris douglasiana", "Asparagales", "Iridaceae", "California native"],
  ["Western blue-eyed grass", "Sisyrinchium bellum", "Asparagales", "Iridaceae", "not a grass; California native"],
  ["Lady's slipper orchid", "Cypripedium calceolus", "Asparagales", "Orchidaceae"],
  ["Noble dendrobium", "Dendrobium nobile", "Asparagales", "Orchidaceae"],
  ["Dancing-lady orchid", "Oncidium sphacelatum", "Asparagales", "Orchidaceae"],
  ["Broad-leaved helleborine", "Epipactis helleborine", "Asparagales", "Orchidaceae"],
  ["Golden-thread orchid", "Cymbidium ensifolium", "Asparagales", "Orchidaceae"],
  ["Spotted coralroot", "Corallorhiza maculata", "Asparagales", "Orchidaceae", "leafless mycoheterotroph; California native"],
  ["Early purple orchid", "Orchis mascula", "Asparagales", "Orchidaceae"],
  ["Naked lady", "Amaryllis belladonna", "Asparagales", "Amaryllidaceae", "naturalized in California"],
  ["Common cornflag", "Gladiolus communis", "Asparagales", "Iridaceae"],
  ["Ramps", "Allium tricoccum", "Asparagales", "Amaryllidaceae"],
  ["Silver spear", "Astelia chathamica", "Asparagales", "Asteliaceae"],
  ["Gymea lily", "Doryanthes excelsa", "Asparagales", "Doryanthaceae"],
  ["Coconut", "Cocos nucifera", "Arecales", "Arecaceae"],
  ["Date palm", "Phoenix dactylifera", "Arecales", "Arecaceae"],
  ["Oil palm", "Elaeis guineensis", "Arecales", "Arecaceae"],
  ["Rattan", "Calamus rotang", "Arecales", "Arecaceae"],
  ["California fan palm", "Washingtonia filifera", "Arecales", "Arecaceae", "California native"],
  ["Dasypogon", "Dasypogon bromeliifolius", "Arecales", "Dasypogonaceae"],
  ["Virginia spiderwort", "Tradescantia virginiana", "Commelinales", "Commelinaceae"],
  ["Water hyacinth", "Pontederia crassipes", "Commelinales", "Pontederiaceae"],
  ["Red kangaroo paw", "Anigozanthos rufus", "Commelinales", "Haemodoraceae"],
  ["Wandering dude", "Tradescantia zebrina", "Commelinales", "Commelinaceae"],
  ["Banana", "Musa acuminata", "Zingiberales", "Musaceae"],
  ["False banana", "Ensete ventricosum", "Zingiberales", "Musaceae"],
  ["Ginger", "Zingiber officinale", "Zingiberales", "Zingiberaceae"],
  ["Turmeric", "Curcuma longa", "Zingiberales", "Zingiberaceae"],
  ["Cardamom", "Elettaria cardamomum", "Zingiberales", "Zingiberaceae"],
  ["Bird of paradise", "Strelitzia reginae", "Zingiberales", "Strelitziaceae"],
  ["Indian shot", "Canna indica", "Zingiberales", "Cannaceae"],
  ["Prayer plant", "Maranta leuconeura", "Zingiberales", "Marantaceae"],
  ["Spiral ginger", "Costus barbatus", "Zingiberales", "Costaceae"],
  ["Lobster claw", "Heliconia rostrata", "Zingiberales", "Heliconiaceae"],
  ["Rice", "Oryza sativa", "Poales", "Poaceae"],
  ["Bread wheat", "Triticum aestivum", "Poales", "Poaceae"],
  ["Maize", "Zea mays", "Poales", "Poaceae"],
  ["Sugarcane", "Saccharum officinarum", "Poales", "Poaceae"],
  ["Moso bamboo", "Phyllostachys edulis", "Poales", "Poaceae"],
  ["Pineapple", "Ananas comosus", "Poales", "Bromeliaceae"],
  ["Spanish moss", "Tillandsia usneoides", "Poales", "Bromeliaceae", "not a moss"],
  ["Papyrus", "Cyperus papyrus", "Poales", "Cyperaceae"],
  ["Broadleaf cattail", "Typha latifolia", "Poales", "Typhaceae"],
  ["Soft rush", "Juncus effusus", "Poales", "Juncaceae"],
  ["Barley", "Hordeum vulgare", "Poales", "Poaceae"],
  ["Oats", "Avena sativa", "Poales", "Poaceae"],
  ["Cape thatching reed", "Elegia tectorum", "Poales", "Restionaceae"],
  ["Purple needlegrass", "Stipa pulchra", "Poales", "Poaceae", "California's state grass"],
  ["Jubata grass", "Cortaderia jubata", "Poales", "Poaceae", "invasive pampas grass in California"],
  ["Tule", "Schoenoplectus acutus", "Poales", "Cyperaceae", "California native"],
  ["Sorghum", "Sorghum bicolor", "Poales", "Poaceae"],
  ["Rye", "Secale cereale", "Poales", "Poaceae"],
  ["Kentucky bluegrass", "Poa pratensis", "Poales", "Poaceae"],
  ["Lemongrass", "Cymbopogon citratus", "Poales", "Poaceae"],
  ["Giant reed", "Arundo donax", "Poales", "Poaceae", "invasive in California"],
  ["Black bamboo", "Phyllostachys nigra", "Poales", "Poaceae"],
  ["Giant timber bamboo", "Bambusa oldhamii", "Poales", "Poaceae"],
  ["Chinese water chestnut", "Eleocharis dulcis", "Poales", "Cyperaceae", "a sedge"],
  ["California meadow sedge", "Carex pansa", "Poales", "Cyperaceae", "California native"],
  ["Flaming sword", "Vriesea splendens", "Poales", "Bromeliaceae"],
  ["Blushing bromeliad", "Neoregelia carolinae", "Poales", "Bromeliaceae"],
  ["Pipewort", "Eriocaulon aquaticum", "Poales", "Eriocaulaceae"],
  // Added December 2026
  ["Pothos", "Epipremnum aureum", "Alismatales", "Araceae"],
  ["Pandan", "Pandanus amaryllifolius", "Pandanales", "Pandanaceae"],
  ["Giant bird of paradise", "Strelitzia nicolai", "Zingiberales", "Strelitziaceae"],
  ["Calathea", "Goeppertia orbifolia", "Zingiberales", "Marantaceae", "formerly Calathea"],
  ["Goeppertia insignis", "Goeppertia insignis", "Zingiberales", "Marantaceae", "formerly Calathea"],
  ["Silver squill", "Ledebouria socialis", "Asparagales", "Asparagaceae"],
  ["Haworthia", "Haworthia cooperi", "Asparagales", "Asphodelaceae"],
  ["Horse's teeth", "Haworthia truncata", "Asparagales", "Asphodelaceae"],
  ["Asparagus fern", "Asparagus setaceus", "Asparagales", "Asparagaceae", "not a fern"],
  ["Jewel orchid", "Macodes petola", "Asparagales", "Orchidaceae"],
  ["Taiwan pleione", "Pleione formosana", "Asparagales", "Orchidaceae"],
  ["Bulbine", "Bulbine frutescens", "Asparagales", "Asphodelaceae"],
  ["Gloriosa lily", "Gloriosa superba", "Liliales", "Colchicaceae", "not a true lily"],
  ["Sarsaparilla", "Smilax ornata", "Liliales", "Smilacaceae"],
  ["Cape restio", "Rhodocoma capensis", "Poales", "Restionaceae"],
  ["Snake plant", "Dracaena trifasciata", "Asparagales", "Asparagaceae", "formerly Sansevieria trifasciata"],
  ["Vellozia", "Vellozia squamata", "Pandanales", "Velloziaceae"],
  ["Blue burmannia", "Burmannia coelestis", "Dioscoreales", "Burmanniaceae"],
  ["Golden pipewort", "Syngonanthus nitens", "Poales", "Eriocaulaceae"],
  ["Paepalanthus bromelioides", "Paepalanthus bromelioides", "Poales", "Eriocaulaceae"],
];

// Gymnosperms follow Christenhusz et al. (2011): six orders.
// [common name, binomial, order, family, optional extra note]
const GYMNOSPERM_SPECIES = [
  ["Sago palm", "Cycas revoluta", "Cycadales", "Cycadaceae", "not a palm"],
  ["Coontie", "Zamia integrifolia", "Cycadales", "Zamiaceae"],
  ["Cardboard palm", "Zamia furfuracea", "Cycadales", "Zamiaceae", "not a palm"],
  ["Wood's cycad", "Encephalartos woodii", "Cycadales", "Zamiaceae", "extinct in the wild"],
  ["Chestnut dioon", "Dioon edule", "Cycadales", "Zamiaceae"],
  ["Burrawang", "Macrozamia communis", "Cycadales", "Zamiaceae"],
  ["Natal grass cycad", "Stangeria eriopus", "Cycadales", "Zamiaceae"],
  ["Ginkgo", "Ginkgo biloba", "Ginkgoales", "Ginkgoaceae", "sole living species of its order"],
  ["Welwitschia", "Welwitschia mirabilis", "Gnetales", "Welwitschiaceae"],
  ["Ma huang", "Ephedra sinica", "Gnetales", "Ephedraceae"],
  ["Green Mormon tea", "Ephedra viridis", "Gnetales", "Ephedraceae", "California native"],
  ["Melinjo", "Gnetum gnemon", "Gnetales", "Gnetaceae"],
  ["Scots pine", "Pinus sylvestris", "Pinales", "Pinaceae"],
  ["Monterey pine", "Pinus radiata", "Pinales", "Pinaceae", "California native"],
  ["Ponderosa pine", "Pinus ponderosa", "Pinales", "Pinaceae", "California native"],
  ["Sugar pine", "Pinus lambertiana", "Pinales", "Pinaceae", "California native"],
  ["Gray pine", "Pinus sabiniana", "Pinales", "Pinaceae", "California native"],
  ["Great Basin bristlecone pine", "Pinus longaeva", "Pinales", "Pinaceae", "California native"],
  ["Stone pine", "Pinus pinea", "Pinales", "Pinaceae"],
  ["Douglas fir", "Pseudotsuga menziesii", "Pinales", "Pinaceae", "not a true fir; California native"],
  ["Norway spruce", "Picea abies", "Pinales", "Pinaceae"],
  ["Sitka spruce", "Picea sitchensis", "Pinales", "Pinaceae", "California native"],
  ["Balsam fir", "Abies balsamea", "Pinales", "Pinaceae"],
  ["White fir", "Abies concolor", "Pinales", "Pinaceae", "California native"],
  ["Western hemlock", "Tsuga heterophylla", "Pinales", "Pinaceae", "unrelated to poison hemlock; California native"],
  ["European larch", "Larix decidua", "Pinales", "Pinaceae", "deciduous"],
  ["Golden larch", "Pseudolarix amabilis", "Pinales", "Pinaceae", "not a true larch"],
  ["Cedar of Lebanon", "Cedrus libani", "Pinales", "Pinaceae", "a true cedar"],
  ["Monkey puzzle", "Araucaria araucana", "Araucariales", "Araucariaceae"],
  ["Norfolk Island pine", "Araucaria heterophylla", "Araucariales", "Araucariaceae", "not a pine"],
  ["Bunya pine", "Araucaria bidwillii", "Araucariales", "Araucariaceae", "not a pine"],
  ["Wollemi pine", "Wollemia nobilis", "Araucariales", "Araucariaceae", "not a pine"],
  ["Kauri", "Agathis australis", "Araucariales", "Araucariaceae"],
  ["Yew plum pine", "Podocarpus macrophyllus", "Araucariales", "Podocarpaceae", "neither a yew nor a pine"],
  ["Tōtara", "Podocarpus totara", "Araucariales", "Podocarpaceae"],
  ["Rimu", "Dacrydium cupressinum", "Araucariales", "Podocarpaceae"],
  ["Huon pine", "Lagarostrobos franklinii", "Araucariales", "Podocarpaceae", "not a pine"],
  ["Fern pine", "Afrocarpus gracilior", "Araucariales", "Podocarpaceae", "neither a fern nor a pine"],
  ["Corail parasite", "Parasitaxus usta", "Araucariales", "Podocarpaceae", "the only parasitic gymnosperm"],
  ["Coast redwood", "Sequoia sempervirens", "Cupressales", "Cupressaceae", "California native"],
  ["Giant sequoia", "Sequoiadendron giganteum", "Cupressales", "Cupressaceae", "California native"],
  ["Dawn redwood", "Metasequoia glyptostroboides", "Cupressales", "Cupressaceae", "deciduous"],
  ["Bald cypress", "Taxodium distichum", "Cupressales", "Cupressaceae", "deciduous"],
  ["Monterey cypress", "Hesperocyparis macrocarpa", "Cupressales", "Cupressaceae", "California native"],
  ["Italian cypress", "Cupressus sempervirens", "Cupressales", "Cupressaceae"],
  ["Incense cedar", "Calocedrus decurrens", "Cupressales", "Cupressaceae", "not a true cedar; California native"],
  ["Western red cedar", "Thuja plicata", "Cupressales", "Cupressaceae", "not a true cedar"],
  ["Port Orford cedar", "Chamaecyparis lawsoniana", "Cupressales", "Cupressaceae", "not a true cedar; California native"],
  ["Common juniper", "Juniperus communis", "Cupressales", "Cupressaceae"],
  ["Eastern red cedar", "Juniperus virginiana", "Cupressales", "Cupressaceae", "a juniper, not a cedar"],
  ["Japanese cedar", "Cryptomeria japonica", "Cupressales", "Cupressaceae", "not a true cedar"],
  ["Chinese fir", "Cunninghamia lanceolata", "Cupressales", "Cupressaceae", "not a true fir"],
  ["Japanese umbrella pine", "Sciadopitys verticillata", "Cupressales", "Sciadopityaceae", "not a pine"],
  ["English yew", "Taxus baccata", "Cupressales", "Taxaceae"],
  ["Pacific yew", "Taxus brevifolia", "Cupressales", "Taxaceae", "California native"],
  ["California nutmeg", "Torreya californica", "Cupressales", "Taxaceae", "not a nutmeg; California native"],
  ["Japanese plum yew", "Cephalotaxus harringtonia", "Cupressales", "Taxaceae"],
  // Added December 2026
  ["Noble fir", "Abies procera", "Pinales", "Pinaceae"],
  ["Bamboo cycad", "Ceratozamia hildae", "Cycadales", "Zamiaceae"],
  ["Atlas cedar", "Cedrus atlantica", "Pinales", "Pinaceae"],
  ["South Tibetan cypress", "Cupressus austrotibetica", "Cupressales", "Cupressaceae"],
];

// Non-monocot families: [family, order, examples]
const DICOT_FAMILIES = [
  ["Amborellaceae", "Amborellales", "Amborella"],
  ["Nymphaeaceae", "Nymphaeales", "water lilies, Victoria"],
  ["Cabombaceae", "Nymphaeales", "fanworts, water shield"],
  ["Schisandraceae", "Austrobaileyales", "star anise, Schisandra"],
  ["Chloranthaceae", "Chloranthales", "Chloranthus, Hedyosmum"],
  ["Magnoliaceae", "Magnoliales", "magnolias, tulip tree"],
  ["Annonaceae", "Magnoliales", "custard apple, soursop, pawpaw"],
  ["Myristicaceae", "Magnoliales", "nutmeg"],
  ["Lauraceae", "Laurales", "avocado, cinnamon, bay laurel, sassafras"],
  ["Calycanthaceae", "Laurales", "sweetshrubs, wintersweet"],
  ["Winteraceae", "Canellales", "winter's bark, pepper tree (Tasmannia)"],
  ["Piperaceae", "Piperales", "black pepper, peperomias"],
  ["Aristolochiaceae", "Piperales", "pipevines, wild ginger"],
  ["Ceratophyllaceae", "Ceratophyllales", "hornworts"],

  ["Ranunculaceae", "Ranunculales", "buttercups, clematis, delphiniums, hellebores"],
  ["Papaveraceae", "Ranunculales", "poppies, bleeding hearts, bloodroot"],
  ["Berberidaceae", "Ranunculales", "barberries, mayapple, Mahonia"],
  ["Menispermaceae", "Ranunculales", "moonseeds, curare vine"],
  ["Nelumbonaceae", "Proteales", "sacred lotus"],
  ["Platanaceae", "Proteales", "plane trees, sycamores"],
  ["Proteaceae", "Proteales", "proteas, banksias, macadamia, grevilleas"],
  ["Trochodendraceae", "Trochodendrales", "wheel tree"],
  ["Buxaceae", "Buxales", "boxwoods, sweet box"],
  ["Gunneraceae", "Gunnerales", "giant rhubarb (Gunnera)"],
  ["Dilleniaceae", "Dilleniales", "elephant apple, guinea flowers"],

  ["Paeoniaceae", "Saxifragales", "peonies"],
  ["Crassulaceae", "Saxifragales", "stonecrops, jade plant, houseleeks, Kalanchoe"],
  ["Saxifragaceae", "Saxifragales", "saxifrages, coral bells, Astilbe"],
  ["Grossulariaceae", "Saxifragales", "currants, gooseberries"],
  ["Hamamelidaceae", "Saxifragales", "witch hazels, Fothergilla"],
  ["Altingiaceae", "Saxifragales", "sweetgums"],

  ["Vitaceae", "Vitales", "grapes, Virginia creeper, Boston ivy"],
  ["Zygophyllaceae", "Zygophyllales", "creosote bush, lignum vitae, puncturevine"],
  ["Celastraceae", "Celastrales", "spindle trees, bittersweet, khat"],
  ["Oxalidaceae", "Oxalidales", "wood sorrels, starfruit"],
  ["Salicaceae", "Malpighiales", "willows, poplars, aspens"],
  ["Euphorbiaceae", "Malpighiales", "spurges, poinsettia, cassava, rubber tree, castor bean"],
  ["Violaceae", "Malpighiales", "violets, pansies"],
  ["Passifloraceae", "Malpighiales", "passionflowers"],
  ["Hypericaceae", "Malpighiales", "St John's worts"],
  ["Linaceae", "Malpighiales", "flax"],
  ["Rhizophoraceae", "Malpighiales", "red mangrove"],
  ["Erythroxylaceae", "Malpighiales", "coca"],
  ["Fabaceae", "Fabales", "peas, beans, clovers, acacias, wisteria"],
  ["Polygalaceae", "Fabales", "milkworts"],
  ["Rosaceae", "Rosales", "roses, apples, cherries, strawberries, hawthorns"],
  ["Moraceae", "Rosales", "figs, mulberries, breadfruit"],
  ["Urticaceae", "Rosales", "nettles, ramie"],
  ["Cannabaceae", "Rosales", "hemp, hops, hackberries"],
  ["Ulmaceae", "Rosales", "elms, zelkovas"],
  ["Rhamnaceae", "Rosales", "buckthorns, jujube, Ceanothus"],
  ["Elaeagnaceae", "Rosales", "oleaster, sea buckthorn"],
  ["Fagaceae", "Fagales", "oaks, beeches, chestnuts"],
  ["Betulaceae", "Fagales", "birches, alders, hazels, hornbeams"],
  ["Juglandaceae", "Fagales", "walnuts, hickories, pecan"],
  ["Casuarinaceae", "Fagales", "she-oaks"],
  ["Myricaceae", "Fagales", "bayberries, sweet gale"],
  ["Cucurbitaceae", "Cucurbitales", "squashes, melons, cucumbers"],
  ["Begoniaceae", "Cucurbitales", "begonias"],
  ["Geraniaceae", "Geraniales", "cranesbills, pelargoniums, storksbills"],
  ["Myrtaceae", "Myrtales", "eucalypts, myrtles, guava, clove"],
  ["Onagraceae", "Myrtales", "evening primroses, fuchsias, fireweed"],
  ["Lythraceae", "Myrtales", "loosestrifes, pomegranate, crape myrtle, henna"],
  ["Melastomataceae", "Myrtales", "glorybushes, meadow beauties"],
  ["Rutaceae", "Sapindales", "citrus, rue, curry leaf"],
  ["Sapindaceae", "Sapindales", "maples, horse chestnuts, lychee"],
  ["Anacardiaceae", "Sapindales", "mango, cashew, pistachio, poison ivy"],
  ["Meliaceae", "Sapindales", "mahogany, neem"],
  ["Burseraceae", "Sapindales", "frankincense, myrrh"],
  ["Malvaceae", "Malvales", "mallows, hibiscus, cotton, cacao, lindens, baobabs"],
  ["Thymelaeaceae", "Malvales", "daphnes, agarwood"],
  ["Dipterocarpaceae", "Malvales", "dipterocarps, sal"],
  ["Cistaceae", "Malvales", "rockroses"],
  ["Brassicaceae", "Brassicales", "mustards, cabbage, Arabidopsis, radish"],
  ["Capparaceae", "Brassicales", "capers"],
  ["Caricaceae", "Brassicales", "papaya"],
  ["Tropaeolaceae", "Brassicales", "nasturtiums"],

  ["Santalaceae", "Santalales", "sandalwood, European mistletoe"],
  ["Loranthaceae", "Santalales", "showy mistletoes"],
  ["Caryophyllaceae", "Caryophyllales", "pinks, carnations, chickweeds"],
  ["Cactaceae", "Caryophyllales", "cacti"],
  ["Amaranthaceae", "Caryophyllales", "amaranths, spinach, beets, quinoa"],
  ["Polygonaceae", "Caryophyllales", "buckwheat, rhubarb, docks, knotweeds"],
  ["Droseraceae", "Caryophyllales", "sundews, Venus flytrap"],
  ["Nepenthaceae", "Caryophyllales", "tropical pitcher plants"],
  ["Aizoaceae", "Caryophyllales", "ice plants, living stones"],
  ["Portulacaceae", "Caryophyllales", "purslane, moss rose"],
  ["Nyctaginaceae", "Caryophyllales", "bougainvilleas, four o'clocks"],
  ["Phytolaccaceae", "Caryophyllales", "pokeweed"],
  ["Tamaricaceae", "Caryophyllales", "tamarisks"],
  ["Plumbaginaceae", "Caryophyllales", "sea lavenders, thrift, leadwort"],

  ["Cornaceae", "Cornales", "dogwoods"],
  ["Hydrangeaceae", "Cornales", "hydrangeas, mock oranges"],
  ["Nyssaceae", "Cornales", "tupelos, dove tree"],
  ["Ericaceae", "Ericales", "heaths, rhododendrons, blueberries, cranberries"],
  ["Theaceae", "Ericales", "tea, camellias"],
  ["Primulaceae", "Ericales", "primroses, cyclamens, loosestrifes (Lysimachia)"],
  ["Ebenaceae", "Ericales", "persimmons, ebony"],
  ["Actinidiaceae", "Ericales", "kiwifruit"],
  ["Sapotaceae", "Ericales", "sapodilla, shea, gutta-percha"],
  ["Polemoniaceae", "Ericales", "phlox, Jacob's ladder"],
  ["Balsaminaceae", "Ericales", "impatiens, touch-me-nots"],
  ["Sarraceniaceae", "Ericales", "North American pitcher plants"],
  ["Lecythidaceae", "Ericales", "Brazil nut, cannonball tree"],
  ["Garryaceae", "Garryales", "silk tassels, Aucuba"],
  ["Rubiaceae", "Gentianales", "coffee, gardenias, quinine, bedstraws"],
  ["Apocynaceae", "Gentianales", "oleander, periwinkles, milkweeds, frangipani"],
  ["Gentianaceae", "Gentianales", "gentians, centauries"],
  ["Loganiaceae", "Gentianales", "strychnine tree"],
  ["Boraginaceae", "Boraginales", "borage, forget-me-nots, comfrey"],
  ["Solanaceae", "Solanales", "tomato, potato, peppers, tobacco, petunias"],
  ["Convolvulaceae", "Solanales", "morning glories, sweet potato, dodders"],
  ["Lamiaceae", "Lamiales", "mints, basil, sage, lavender, teak"],
  ["Oleaceae", "Lamiales", "olives, ashes, lilacs, jasmines"],
  ["Plantaginaceae", "Lamiales", "plantains, snapdragons, foxgloves, speedwells"],
  ["Scrophulariaceae", "Lamiales", "figworts, mulleins, butterfly bush"],
  ["Bignoniaceae", "Lamiales", "trumpet creepers, jacaranda, catalpas"],
  ["Acanthaceae", "Lamiales", "bear's breeches, shrimp plant"],
  ["Lentibulariaceae", "Lamiales", "bladderworts, butterworts"],
  ["Gesneriaceae", "Lamiales", "African violets, gloxinias"],
  ["Orobanchaceae", "Lamiales", "broomrapes, witchweeds, Indian paintbrush"],
  ["Verbenaceae", "Lamiales", "verbenas, lantana, lemon verbena"],
  ["Pedaliaceae", "Lamiales", "sesame"],
  ["Aquifoliaceae", "Aquifoliales", "hollies, yerba mate"],
  ["Asteraceae", "Asterales", "daisies, sunflowers, lettuce, dandelions"],
  ["Campanulaceae", "Asterales", "bellflowers, lobelias"],
  ["Menyanthaceae", "Asterales", "bogbean, floating hearts"],
  ["Caprifoliaceae", "Dipsacales", "honeysuckles, teasels, valerian, scabious"],
  ["Viburnaceae", "Dipsacales", "viburnums, elderberries, moschatel (aka Adoxaceae)"],
  ["Apiaceae", "Apiales", "carrots, parsley, celery, hemlock"],
  ["Araliaceae", "Apiales", "ivies, ginseng, umbrella tree"],
  ["Pittosporaceae", "Apiales", "pittosporums"],
];

// Monocot families: [family, order, examples]
const MONOCOT_FAMILIES = [
  ["Acoraceae", "Acorales", "sweet flag"],
  ["Araceae", "Alismatales", "aroids, duckweeds"],
  ["Alismataceae", "Alismatales", "water plantains, arrowheads"],
  ["Hydrocharitaceae", "Alismatales", "frogbits, Elodea"],
  ["Zosteraceae", "Alismatales", "eelgrasses"],
  ["Potamogetonaceae", "Alismatales", "pondweeds"],
  ["Tofieldiaceae", "Alismatales", "false asphodels"],
  ["Petrosaviaceae", "Petrosaviales", "Petrosavia"],
  ["Dioscoreaceae", "Dioscoreales", "yams"],
  ["Burmanniaceae", "Dioscoreales", "Burmannia"],
  ["Pandanaceae", "Pandanales", "screwpines"],
  ["Cyclanthaceae", "Pandanales", "Panama hat palm"],
  ["Velloziaceae", "Pandanales", "tree lilies"],
  ["Liliaceae", "Liliales", "lilies, tulips"],
  ["Melanthiaceae", "Liliales", "trilliums, false hellebores"],
  ["Smilacaceae", "Liliales", "greenbriers"],
  ["Colchicaceae", "Liliales", "autumn crocus, glory lily"],
  ["Alstroemeriaceae", "Liliales", "Peruvian lilies"],
  ["Orchidaceae", "Asparagales", "orchids"],
  ["Iridaceae", "Asparagales", "irises, crocuses, gladioli"],
  ["Amaryllidaceae", "Asparagales", "onions, daffodils, amaryllis"],
  ["Asparagaceae", "Asparagales", "asparagus, agaves, hyacinths, hostas"],
  ["Asphodelaceae", "Asparagales", "aloes, daylilies, red-hot pokers"],
  ["Hypoxidaceae", "Asparagales", "star grasses"],
  ["Asteliaceae", "Asparagales", "Astelia"],
  ["Arecaceae", "Arecales", "palms"],
  ["Dasypogonaceae", "Arecales", "Kingia, Dasypogon"],
  ["Commelinaceae", "Commelinales", "spiderworts, dayflowers"],
  ["Pontederiaceae", "Commelinales", "water hyacinth, pickerelweed"],
  ["Haemodoraceae", "Commelinales", "kangaroo paws, bloodworts"],
  ["Musaceae", "Zingiberales", "bananas"],
  ["Zingiberaceae", "Zingiberales", "ginger, turmeric, cardamom"],
  ["Cannaceae", "Zingiberales", "cannas"],
  ["Heliconiaceae", "Zingiberales", "lobster claws"],
  ["Strelitziaceae", "Zingiberales", "bird of paradise, traveller's palm"],
  ["Marantaceae", "Zingiberales", "prayer plants, arrowroot"],
  ["Costaceae", "Zingiberales", "spiral gingers"],
  ["Poaceae", "Poales", "grasses"],
  ["Cyperaceae", "Poales", "sedges"],
  ["Juncaceae", "Poales", "rushes"],
  ["Bromeliaceae", "Poales", "bromeliads, pineapple"],
  ["Typhaceae", "Poales", "cattails, bur-reeds"],
  ["Eriocaulaceae", "Poales", "pipeworts"],
  ["Restionaceae", "Poales", "restios (Cape reeds)"],
];

// ---------------------------------------------------------------------------
// Eudicot phylogeny (APG IV, 2016), used by the tree-filling quiz. Leaves are
// order names; internal nodes are clade(label, ...children). An empty label is
// an unnamed node. Nodes with more than two children are unresolved
// polytomies. Obscure orders are pruned at build time.
// ---------------------------------------------------------------------------
const clade = (label, ...children) => ({ label, children });

const FABIDS = clade("fabids",
  "Zygophyllales",
  clade("",
    clade("COM clade", "Celastrales", clade("", "Oxalidales", "Malpighiales")),
    clade("nitrogen-fixing clade", "Fabales", clade("", "Rosales", clade("", "Fagales", "Cucurbitales")))));

const MALVIDS = clade("malvids",
  "Geraniales",
  clade("", "Myrtales",
    clade("", "Crossosomatales",
      clade("", "Picramniales",
        clade("", "Sapindales",
          clade("", "Huerteales", clade("", "Brassicales", "Malvales")))))));

const SUPERROSIDS = clade("superrosids",
  "Saxifragales",
  clade("rosids", "Vitales", clade("", FABIDS, MALVIDS)));

const LAMIIDS = clade("lamiids",
  "Icacinales",
  clade("", "Metteniusales",
    clade("", "Garryales",
      // Relationships among these are still poorly supported.
      clade("", "Gentianales", "Boraginales", "Vahliales", "Solanales", "Lamiales"))));

const CAMPANULIDS = clade("campanulids",
  "Aquifoliales",
  clade("", "Asterales",
    clade("", "Escalloniales",
      clade("", "Bruniales",
        clade("", "Apiales", clade("", "Paracryphiales", "Dipsacales"))))));

const SUPERASTERIDS = clade("superasterids",
  "Berberidopsidales",
  clade("", "Santalales",
    clade("", "Caryophyllales",
      clade("asterids", "Cornales",
        clade("", "Ericales", clade("euasterids", LAMIIDS, CAMPANULIDS))))));

const EUDICOT_TREE = clade("eudicots",
  "Ranunculales",
  clade("", "Proteales",
    clade("", "Trochodendrales",
      clade("", "Buxales",
        clade("core eudicots", "Gunnerales",
          // Dilleniales' position relative to the two super-clades is unsettled.
          clade("Pentapetalae", "Dilleniales", SUPERROSIDS, SUPERASTERIDS))))));

// Monocots (APG IV).
const MONOCOT_TREE = clade("monocots",
  "Acorales",
  clade("", "Alismatales",
    clade("", "Petrosaviales",
      clade("", clade("", "Dioscoreales", "Pandanales"),
        clade("", "Liliales",
          clade("", "Asparagales",
            clade("commelinids", "Arecales", clade("", "Poales", clade("", "Commelinales", "Zingiberales")))))))));

// Gymnosperms: orders per Christenhusz et al. 2011, with Gnetales sister to
// Pinales within the conifers (the "gnepine" topology most phylogenomic
// studies recover).
const GYMNOSPERM_TREE = clade("gymnosperms",
  clade("", "Cycadales", "Ginkgoales"),
  clade("conifers",
    clade("", "Gnetales", "Pinales"),
    clade("cupressophytes", "Araucariales", "Cupressales")));

const ANGIOSPERM_TREE = clade("angiosperms",
  "Amborellales",
  clade("", "Nymphaeales",
    clade("", "Austrobaileyales",
      clade("mesangiosperms",
        clade("", "Chloranthales",
          clade("magnoliids", clade("", "Canellales", "Piperales"), clade("", "Magnoliales", "Laurales"))),
        clade("", MONOCOT_TREE, clade("", "Ceratophyllales", EUDICOT_TREE))))));

const SEED_PLANT_TREE = clade("seed plants", GYMNOSPERM_TREE, ANGIOSPERM_TREE);

// Paraphyletic grades drawn as dashed brackets in the tree quizzes. Each is a
// set of orders sitting directly inside the named clade `parent` (as
// successive sisters to the rest of it). For scoring they act like a clade:
// a grade's leaves accept only its own members.
const GRADES = [
  { label: "ANA grade", parent: "angiosperms",
    members: ["Amborellales", "Nymphaeales", "Austrobaileyales"] },
  { label: "lilioid monocots", parent: "monocots",
    members: ["Petrosaviales", "Dioscoreales", "Pandanales", "Liliales", "Asparagales"] },
  { label: "early-diverging eudicots", parent: "eudicots",
    members: ["Ranunculales", "Proteales", "Trochodendrales", "Buxales"] },
];

// Approximate number of accepted species per order (rounded; after
// Christenhusz & Byng 2016 and APweb). Used to weight the tree quiz.
const ORDER_SPECIES = {
  Ranunculales: 4500, Proteales: 1750, Trochodendrales: 2, Buxales: 120,
  Gunnerales: 65, Dilleniales: 430, Saxifragales: 2500, Vitales: 950,
  Zygophyllales: 285, Celastrales: 1350, Oxalidales: 1800, Malpighiales: 16000,
  Fabales: 20500, Rosales: 9500, Fagales: 1100, Cucurbitales: 3000,
  Geraniales: 900, Myrtales: 13000, Crossosomatales: 70, Picramniales: 50,
  Huerteales: 25, Sapindales: 6600, Malvales: 6000, Brassicales: 4700,
  Berberidopsidales: 4, Santalales: 2400, Caryophyllales: 12500,
  Cornales: 600, Ericales: 12000, Icacinales: 200, Metteniusales: 55,
  Garryales: 18, Gentianales: 20000, Boraginales: 2700, Vahliales: 8,
  Solanales: 4100, Lamiales: 24000, Aquifoliales: 550, Asterales: 27000,
  Escalloniales: 130, Bruniales: 80, Paracryphiales: 35, Dipsacales: 1100,
  Apiales: 5500,
  // Monocots
  Acorales: 3, Alismatales: 4500, Petrosaviales: 4, Dioscoreales: 1000,
  Pandanales: 1550, Liliales: 1700, Asparagales: 36000, Arecales: 2500,
  Commelinales: 800, Zingiberales: 2600, Poales: 23000,
  // ANA grade, magnoliids, Chloranthales, Ceratophyllales
  Amborellales: 1, Nymphaeales: 80, Austrobaileyales: 100, Chloranthales: 75,
  Magnoliales: 3000, Laurales: 3300, Canellales: 140, Piperales: 4300,
  Ceratophyllales: 6,
  // Gymnosperms
  Cycadales: 370, Ginkgoales: 1, Gnetales: 110, Pinales: 250,
  Araucariales: 230, Cupressales: 190,
};

// A colour for each order that roughly tracks phylogeny. The seed plant tree is
// laid around the hue wheel: every clade gets one contiguous arc, sized by the
// species counts of its orders (tempered by a power so tiny orders stay
// visible), with gaps between sister clades that are biggest near the root.
// The widest gap (gymnosperms | angiosperms) also spans the wheel's wraparound.
// Neighbouring orders alternate in lightness to help tell close hues apart.
const ORDER_COLORS = (() => {
  const ALPHA = 0.4, FLOOR = 3, ROOT_GAP = 30, DECAY = 0.5, START = 150;
  const weight = (n) => typeof n === "string"
    ? Math.max(ORDER_SPECIES[n] ** ALPHA, FLOOR)
    : n.children.reduce((a, c) => a + weight(c), 0);
  const colors = {};
  let i = 0;
  const assign = (n, h0, h1, depth) => {
    if (typeof n === "string") {
      colors[n] = { h: ((h0 + h1) / 2 + START) % 360, l: i++ % 2 ? 0.56 : 0.48 };
      return;
    }
    // Named clades count as a level; unnamed ladder nodes get a token gap.
    const d = depth + (n.label ? 1 : 0), k = n.children.length;
    const gap = Math.min(n.label ? ROOT_GAP * DECAY ** d : 1, (h1 - h0) * 0.3 / (k - 1));
    const avail = h1 - h0 - gap * (k - 1), total = weight(n);
    let start = h0;
    for (const c of n.children) {
      const w = (avail * weight(c)) / total;
      assign(c, start, start + w, d);
      start += w + gap;
    }
  };
  assign(SEED_PLANT_TREE, 0, 360 - ROOT_GAP, -1);
  return colors;
})();

// CSS colour for an order. `dl` shifts lightness; `light` gives a pale tint.
const orderColor = (order, { dl = 0, light = false } = {}) => {
  const { h, l } = ORDER_COLORS[order];
  return light ? `oklch(var(--order-tint-l) var(--order-tint-c) ${h.toFixed(1)})` : `oklch(${(l + dl).toFixed(3)} 0.11 ${h.toFixed(1)})`;
};

// Colour for a bin holding several orders: the circular mean of their hues.
const meanColor = (orders) => {
  const v = orders.reduce(([x, y], o) => {
    const r = (ORDER_COLORS[o].h * Math.PI) / 180;
    return [x + Math.cos(r), y + Math.sin(r)];
  }, [0, 0]);
  const h = ((Math.atan2(v[1], v[0]) * 180) / Math.PI + 360) % 360;
  return `oklch(0.52 0.11 ${h.toFixed(1)})`;
};

// Drop obscure orders and collapse unnamed nodes left with one child.
function pruneTree(node) {
  if (typeof node === "string") return ORDERS[node].obscure ? null : { name: node };
  const kids = node.children.map(pruneTree).filter(Boolean);
  if (!kids.length) return null;
  if (kids.length === 1 && !node.label) return kids[0];
  return { label: node.label, children: kids };
}

// Merge every unnamed node into its parent, so only named clades remain and
// everything directly inside one is treated as interchangeable (used for
// scoring the tree quiz).
function collapseUnnamed(node) {
  if (node.name) return node;
  const kids = node.children.map(collapseUnnamed)
    .flatMap((c) => (!c.name && !c.label ? c.children : [c]));
  return { label: node.label, children: kids };
}

// ---------------------------------------------------------------------------
// Every family in each order (APG IV, 2016; gymnosperms per Christenhusz et
// al. 2011), as "Family:species" with rounded approximate species counts
// (after Christenhusz & Byng 2016 and APweb). Viburnaceae is the conserved
// name for APG IV's Adoxaceae. Obscure orders are omitted.
// ---------------------------------------------------------------------------
const ORDER_FAMILIES = Object.fromEntries(Object.entries({
  Cycadales: "Cycadaceae:115 Zamiaceae:250",
  Ginkgoales: "Ginkgoaceae:1",
  Gnetales: "Welwitschiaceae:1 Gnetaceae:40 Ephedraceae:70",
  Pinales: "Pinaceae:250",
  Araucariales: "Araucariaceae:40 Podocarpaceae:190",
  Cupressales: "Sciadopityaceae:1 Cupressaceae:160 Taxaceae:30",

  Amborellales: "Amborellaceae:1",
  Nymphaeales: "Hydatellaceae:12 Cabombaceae:6 Nymphaeaceae:70",
  Austrobaileyales: "Austrobaileyaceae:1 Trimeniaceae:8 Schisandraceae:90",
  Chloranthales: "Chloranthaceae:75",
  Canellales: "Canellaceae:25 Winteraceae:105",
  Piperales: "Saururaceae:6 Piperaceae:3600 Aristolochiaceae:600",
  Magnoliales: "Myristicaceae:500 Magnoliaceae:300 Degeneriaceae:2 Himantandraceae:2 Eupomatiaceae:3 Annonaceae:2400",
  Laurales: "Calycanthaceae:11 Siparunaceae:75 Gomortegaceae:1 Atherospermataceae:16 Hernandiaceae:60 Monimiaceae:200 Lauraceae:2850",
  Ceratophyllales: "Ceratophyllaceae:6",

  Acorales: "Acoraceae:3",
  Alismatales: "Araceae:3750 Tofieldiaceae:30 Alismataceae:100 Butomaceae:1 Hydrocharitaceae:120 Scheuchzeriaceae:1 " +
    "Aponogetonaceae:55 Juncaginaceae:35 Maundiaceae:1 Zosteraceae:20 Potamogetonaceae:110 Posidoniaceae:9 Ruppiaceae:8 Cymodoceaceae:17",
  Petrosaviales: "Petrosaviaceae:4",
  Dioscoreales: "Nartheciaceae:40 Burmanniaceae:100 Dioscoreaceae:870",
  Pandanales: "Triuridaceae:50 Velloziaceae:250 Stemonaceae:30 Cyclanthaceae:230 Pandanaceae:1000",
  Liliales: "Campynemataceae:4 Corsiaceae:30 Melanthiaceae:170 Petermanniaceae:1 Alstroemeriaceae:250 Colchicaceae:270 " +
    "Philesiaceae:2 Ripogonaceae:6 Smilacaceae:250 Liliaceae:700",
  Asparagales: "Orchidaceae:28000 Boryaceae:12 Blandfordiaceae:4 Asteliaceae:35 Lanariaceae:1 Hypoxidaceae:160 Doryanthaceae:2 " +
    "Ixioliriaceae:3 Tecophilaeaceae:25 Iridaceae:2250 Xeronemataceae:2 Asphodelaceae:900 Amaryllidaceae:1600 Asparagaceae:2900",
  Arecales: "Dasypogonaceae:16 Arecaceae:2600",
  Commelinales: "Hanguanaceae:15 Commelinaceae:730 Philydraceae:5 Pontederiaceae:35 Haemodoraceae:100",
  Zingiberales: "Strelitziaceae:7 Lowiaceae:20 Heliconiaceae:200 Musaceae:90 Cannaceae:10 Marantaceae:550 Costaceae:130 Zingiberaceae:1600",
  Poales: "Typhaceae:50 Bromeliaceae:3400 Rapateaceae:100 Xyridaceae:400 Eriocaulaceae:1200 Mayacaceae:6 Thurniaceae:4 " +
    "Juncaceae:470 Cyperaceae:5500 Restionaceae:500 Flagellariaceae:4 Joinvilleaceae:4 Ecdeiocoleaceae:3 Poaceae:11800",

  Ranunculales: "Eupteleaceae:2 Papaveraceae:800 Circaeasteraceae:2 Lardizabalaceae:40 Menispermaceae:450 Berberidaceae:700 Ranunculaceae:2500",
  Proteales: "Sabiaceae:100 Nelumbonaceae:2 Platanaceae:10 Proteaceae:1660",
  Trochodendrales: "Trochodendraceae:2",
  Buxales: "Buxaceae:120",
  Gunnerales: "Myrothamnaceae:2 Gunneraceae:63",
  Dilleniales: "Dilleniaceae:430",
  Saxifragales: "Peridiscaceae:12 Paeoniaceae:33 Altingiaceae:15 Hamamelidaceae:100 Cercidiphyllaceae:2 Daphniphyllaceae:30 " +
    "Iteaceae:20 Grossulariaceae:150 Saxifragaceae:640 Crassulaceae:1400 Aphanopetalaceae:2 Tetracarpaeaceae:1 Penthoraceae:2 " +
    "Haloragaceae:145 Cynomoriaceae:2",
  Vitales: "Vitaceae:950",
  Zygophyllales: "Krameriaceae:18 Zygophyllaceae:285",
  Celastrales: "Lepidobotryaceae:2 Celastraceae:1350",
  Oxalidales: "Huaceae:3 Connaraceae:180 Oxalidaceae:770 Cunoniaceae:300 Elaeocarpaceae:600 Cephalotaceae:1 Brunelliaceae:55",
  Malpighiales: "Achariaceae:145 Balanopaceae:9 Bonnetiaceae:35 Calophyllaceae:460 Caryocaraceae:25 Centroplacaceae:6 " +
    "Chrysobalanaceae:530 Clusiaceae:750 Ctenolophonaceae:3 Dichapetalaceae:170 Elatinaceae:35 Erythroxylaceae:240 " +
    "Euphorbiaceae:6300 Euphroniaceae:3 Goupiaceae:2 Humiriaceae:60 Hypericaceae:590 Irvingiaceae:10 Ixonanthaceae:21 " +
    "Lacistemataceae:14 Linaceae:250 Lophopyxidaceae:1 Malpighiaceae:1300 Ochnaceae:550 Pandaceae:15 Passifloraceae:750 " +
    "Peraceae:130 Phyllanthaceae:2000 Picrodendraceae:95 Podostemaceae:300 Putranjivaceae:210 Rafflesiaceae:35 " +
    "Rhizophoraceae:150 Salicaceae:1200 Trigoniaceae:30 Violaceae:1000",
  Fabales: "Quillajaceae:2 Fabaceae:19500 Surianaceae:8 Polygalaceae:1000",
  Rosales: "Rosaceae:3000 Barbeyaceae:1 Dirachmaceae:2 Elaeagnaceae:45 Rhamnaceae:900 Ulmaceae:40 Cannabaceae:110 Moraceae:1150 Urticaceae:2600",
  Fagales: "Nothofagaceae:40 Fagaceae:950 Myricaceae:55 Juglandaceae:60 Casuarinaceae:90 Ticodendraceae:1 Betulaceae:160",
  Cucurbitales: "Apodanthaceae:10 Anisophylleaceae:35 Corynocarpaceae:6 Coriariaceae:15 Cucurbitaceae:1000 Tetramelaceae:2 " +
    "Datiscaceae:2 Begoniaceae:2000",
  Geraniales: "Geraniaceae:830 Francoaceae:70",
  Myrtales: "Combretaceae:530 Lythraceae:620 Onagraceae:660 Vochysiaceae:200 Myrtaceae:5950 Melastomataceae:5100 " +
    "Crypteroniaceae:10 Alzateaceae:1 Penaeaceae:30",
  Crossosomatales: "Aphloiaceae:1 Geissolomataceae:1 Strasburgeriaceae:2 Staphyleaceae:45 Guamatelaceae:1 Stachyuraceae:8 Crossosomataceae:12",
  Sapindales: "Biebersteiniaceae:4 Nitrariaceae:16 Kirkiaceae:6 Burseraceae:700 Anacardiaceae:800 Sapindaceae:1900 " +
    "Rutaceae:2100 Simaroubaceae:110 Meliaceae:700",
  Malvales: "Cytinaceae:10 Muntingiaceae:3 Neuradaceae:10 Malvaceae:4300 Sphaerosepalaceae:20 Thymelaeaceae:900 Bixaceae:25 " +
    "Cistaceae:200 Sarcolaenaceae:70 Dipterocarpaceae:700",
  Brassicales: "Akaniaceae:2 Tropaeolaceae:95 Moringaceae:13 Caricaceae:35 Limnanthaceae:8 Setchellanthaceae:1 " +
    "Koeberliniaceae:2 Bataceae:2 Salvadoraceae:11 Emblingiaceae:1 Tovariaceae:2 Pentadiplandraceae:1 Gyrostemonaceae:18 " +
    "Resedaceae:85 Capparaceae:450 Cleomaceae:270 Brassicaceae:4000",

  Santalales: "Balanophoraceae:45 Loranthaceae:1000 Misodendraceae:8 Olacaceae:180 Opiliaceae:35 Santalaceae:1000 Schoepfiaceae:55",
  Caryophyllales: "Frankeniaceae:90 Tamaricaceae:80 Plumbaginaceae:840 Polygonaceae:1200 Droseraceae:190 Nepenthaceae:170 " +
    "Drosophyllaceae:1 Dioncophyllaceae:3 Ancistrocladaceae:20 Rhabdodendraceae:3 Simmondsiaceae:1 Physenaceae:2 " +
    "Asteropeiaceae:8 Macarthuriaceae:10 Microteaceae:9 Caryophyllaceae:2600 Achatocarpaceae:10 Amaranthaceae:2050 " +
    "Stegnospermataceae:3 Limeaceae:20 Lophiocarpaceae:6 Kewaceae:8 Barbeuiaceae:1 Gisekiaceae:7 Aizoaceae:1900 " +
    "Phytolaccaceae:35 Petiveriaceae:20 Sarcobataceae:2 Nyctaginaceae:400 Molluginaceae:90 Montiaceae:230 Didiereaceae:20 " +
    "Basellaceae:20 Halophytaceae:1 Talinaceae:27 Portulacaceae:115 Anacampserotaceae:35 Cactaceae:1850",
  Cornales: "Nyssaceae:37 Hydrostachyaceae:22 Hydrangeaceae:220 Loasaceae:300 Curtisiaceae:1 Grubbiaceae:3 Cornaceae:85",
  Ericales: "Balsaminaceae:1000 Marcgraviaceae:130 Tetrameristaceae:5 Fouquieriaceae:11 Polemoniaceae:400 Lecythidaceae:300 " +
    "Sladeniaceae:3 Pentaphylacaceae:340 Sapotaceae:1250 Ebenaceae:750 Primulaceae:2600 Theaceae:250 Symplocaceae:320 " +
    "Styracaceae:160 Diapensiaceae:18 Sarraceniaceae:34 Roridulaceae:2 Actinidiaceae:360 Clethraceae:90 Cyrillaceae:2 " +
    "Ericaceae:4250 Mitrastemonaceae:2",
  Icacinales: "Oncothecaceae:2 Icacinaceae:160",
  Garryales: "Eucommiaceae:1 Garryaceae:17",
  Gentianales: "Rubiaceae:13500 Gentianaceae:1700 Loganiaceae:400 Gelsemiaceae:13 Apocynaceae:5000",
  Boraginales: "Boraginaceae:2700",
  Solanales: "Convolvulaceae:1650 Solanaceae:2700 Montiniaceae:5 Sphenocleaceae:2 Hydroleaceae:12",
  Lamiales: "Plocospermataceae:1 Carlemanniaceae:5 Oleaceae:700 Tetrachondraceae:3 Calceolariaceae:260 Gesneriaceae:3400 " +
    "Plantaginaceae:1900 Scrophulariaceae:1800 Stilbaceae:40 Linderniaceae:250 Byblidaceae:8 Martyniaceae:16 Pedaliaceae:70 " +
    "Acanthaceae:4000 Bignoniaceae:850 Lentibulariaceae:350 Schlegeliaceae:30 Thomandersiaceae:6 Verbenaceae:800 " +
    "Lamiaceae:7500 Mazaceae:30 Phrymaceae:190 Paulowniaceae:8 Orobanchaceae:2100",
  Aquifoliales: "Stemonuraceae:95 Cardiopteridaceae:45 Phyllonomaceae:4 Helwingiaceae:4 Aquifoliaceae:500",
  Asterales: "Rousseaceae:13 Campanulaceae:2400 Pentaphragmataceae:30 Stylidiaceae:300 Alseuosmiaceae:10 Phellinaceae:11 " +
    "Argophyllaceae:20 Menyanthaceae:60 Goodeniaceae:430 Calyceraceae:60 Asteraceae:25000",
  Escalloniales: "Escalloniaceae:130",
  Bruniales: "Columelliaceae:5 Bruniaceae:80",
  Dipsacales: "Viburnaceae:200 Caprifoliaceae:900",
  Apiales: "Pennantiaceae:4 Torricelliaceae:10 Griseliniaceae:7 Pittosporaceae:250 Araliaceae:1500 Myodocarpaceae:20 Apiaceae:3800",
}).map(([order, s]) => [order, s.split(" ").map((f) => { const [name, n] = f.split(":"); return { name, spp: +n }; })]));

// Alternative names that map to an APG IV family: the conserved descriptive
// names, plus older segregate families since sunk into a larger one.
const FAMILY_SYNONYMS = Object.fromEntries(Object.entries({
  Fabaceae: "Leguminosae Mimosaceae Caesalpiniaceae Papilionaceae",
  Asteraceae: "Compositae",
  Poaceae: "Gramineae",
  Brassicaceae: "Cruciferae",
  Apiaceae: "Umbelliferae",
  Lamiaceae: "Labiatae",
  Arecaceae: "Palmae",
  Clusiaceae: "Guttiferae",
  Asparagaceae: "Agavaceae Hyacinthaceae Ruscaceae Convallariaceae Themidaceae Hostaceae Anthericaceae Nolinaceae Dracaenaceae Laxmanniaceae Aphyllanthaceae",
  Amaryllidaceae: "Alliaceae Agapanthaceae",
  Asphodelaceae: "Xanthorrhoeaceae Hemerocallidaceae",
  Malvaceae: "Sterculiaceae Tiliaceae Bombacaceae",
  Apocynaceae: "Asclepiadaceae",
  Amaranthaceae: "Chenopodiaceae",
  Sapindaceae: "Aceraceae Hippocastanaceae",
  Scrophulariaceae: "Buddlejaceae Myoporaceae",
  Plantaginaceae: "Callitrichaceae Hippuridaceae Globulariaceae Veronicaceae",
  Passifloraceae: "Turneraceae Malesherbiaceae",
  Salicaceae: "Flacourtiaceae",
  Santalaceae: "Viscaceae",
  Ericaceae: "Epacridaceae Empetraceae Pyrolaceae Monotropaceae Vacciniaceae",
  Primulaceae: "Myrsinaceae Theophrastaceae",
  Caprifoliaceae: "Valerianaceae Dipsacaceae Linnaeaceae Diervillaceae Morinaceae",
  Viburnaceae: "Adoxaceae Sambucaceae",
  Boraginaceae: "Hydrophyllaceae Heliotropiaceae Cordiaceae Ehretiaceae Namaceae Lennoaceae Codonaceae Wellstediaceae",
  Araceae: "Lemnaceae",
  Alismataceae: "Limnocharitaceae",
  Hydrocharitaceae: "Najadaceae",
  Potamogetonaceae: "Zannichelliaceae",
  Melanthiaceae: "Trilliaceae",
  Liliaceae: "Calochortaceae",
  Dioscoreaceae: "Taccaceae",
  Typhaceae: "Sparganiaceae",
  Urticaceae: "Cecropiaceae",
  Cannabaceae: "Celtidaceae",
  Papaveraceae: "Fumariaceae",
  Schisandraceae: "Illiciaceae",
  Aristolochiaceae: "Asaraceae Lactoridaceae Hydnoraceae",
  Francoaceae: "Melianthaceae Vivianiaceae Ledocarpaceae Greyiaceae",
  Lythraceae: "Sonneratiaceae Punicaceae Trapaceae",
  Ochnaceae: "Medusagynaceae Quiinaceae",
  Buxaceae: "Haptanthaceae",
  Taxaceae: "Cephalotaxaceae",
  Cupressaceae: "Taxodiaceae",
  Campanulaceae: "Lobeliaceae",
  Convolvulaceae: "Cuscutaceae",
  Solanaceae: "Nolanaceae",
  Hydrangeaceae: "Philadelphaceae",
  Celastraceae: "Parnassiaceae Hippocrateaceae",
  Acanthaceae: "Avicenniaceae Mendonciaceae",
  Saxifragaceae: "Heucheraceae",
  Orobanchaceae: "Rhinanthaceae",
  Anacardiaceae: "Julianiaceae",
}).flatMap(([fam, s]) => s.split(" ").map((syn) => [syn, fam])));

// ---------------------------------------------------------------------------
// Quiz builders
// ---------------------------------------------------------------------------
const orderNames = (pred) =>
  Object.entries(ORDERS).filter(([n, o]) => pred(o, n) && !o.obscure);

const speciesItem = ([common, binomial, order, family, extra]) => ({
  name: common,
  sub: binomial,
  wiki: binomial,
  order,
  note: `${order} · ${family}` + (extra ? ` (${extra})` : ""),
});

const SEED_PLANT_SPECIES = [...GYMNOSPERM_SPECIES, ...DICOT_SPECIES, ...MONOCOT_SPECIES];

// Short description of where an order sits, e.g. "fabids", "magnoliids".
const placement = (o) =>
  o.group === "monocot" ? `monocots, ${o.clade}` : o.group === "basal" ? o.clade : o.sub || o.clade;

const PENTAPETALAE_CATS = [
  { key: "asterid", label: "Asterid", hotkey: "a" },
  { key: "rosid", label: "Rosid", hotkey: "r" },
  { key: "neither", label: "Neither", hotkey: "n" },
];

// Major eudicot clades whose membership has held up well across recent
// phylogenomic studies, even where the relationships between them haven't.
const EUDICOT_CATS = [
  { key: "basal", label: "Basal / unplaced", hotkey: "b" },
  { key: "fabids", label: "Fabid", hotkey: "f" },
  { key: "malvids", label: "Malvid", hotkey: "m" },
  { key: "superrosid", label: "Other superrosid", hotkey: "r" },
  { key: "lamiids", label: "Lamiid", hotkey: "l" },
  { key: "campanulids", label: "Campanulid", hotkey: "c" },
  { key: "superasterid", label: "Other superasterid", hotkey: "a" },
];

const eudicotCat = (o) =>
  ["fabids", "malvids", "lamiids", "campanulids"].includes(o.sub) ? o.sub
  : o.clade === "rosid" || o.sub === "superrosids" ? "superrosid"
  : o.clade === "asterid" || o.sub === "superasterids" ? "superasterid"
  : "basal";

// A tree-filling quiz. `what` names the tree in the blurb; `example` contrasts
// a big order with a tiny one.
const treeQuiz = (id, title, tree, timeLimit, what, example) => {
  const pruned = pruneTree(tree);
  const n = JSON.stringify(pruned).split('"name"').length - 1;
  const labels = JSON.stringify(pruned).match(/"label":"[^"]+"/g).map((l) => l.slice(9, -1));
  const grades = GRADES.filter((g) => labels.includes(g.parent));
  return {
    id, title, mode: "tree", timeLimit, tree: pruned, grades,
    blurb:
      `Fill in the ${what} tree, one order per leaf (${n} in all). The cursor jumps between empty ` +
      "leaves at random; type the order that belongs there. Any order belonging directly to a named " +
      "clade can go in any of that clade's empty leaves; the branching within the clade is revealed " +
      "as you place its orders. " +
      (grades.length ? "Dashed brackets mark paraphyletic grades rather than clades; a bracketed " +
        "leaf takes only a member of that grade. " : "") +
      `Each order is worth its approximate species count, so ${example}.` +
      (JSON.stringify(tree).match(/\w+ales/g).some((o) => ORDERS[o].obscure)
        ? " (A handful of tiny eudicot orders are left out.)" : ""),
  };
};

const QUIZZES = [
  {
    id: "pentapetalae-species",
    title: "Species: asterid, rosid, or neither?",
    blurb:
      "Each of these is a member of Pentapetalae (core eudicots minus Gunnerales). " +
      "Is it an asterid, a rosid (APG IV — Vitales included), or neither " +
      "(Saxifragales, Caryophyllales, Santalales, Dilleniales, Berberidopsidales)? " +
      "Each round draws 50 species at random.",
    mode: "sort",
    sample: 50,
    timeLimit: 480,
    categories: PENTAPETALAE_CATS,
    items: DICOT_SPECIES.map(speciesItem)
      .filter((s) => ORDERS[s.order].group === "eudicot" &&
                     ORDERS[s.order].clade !== "early-diverging eudicot" &&
                     s.order !== "Gunnerales")
      .map((s) => ({ ...s, cat: ORDERS[s.order].clade })),
  },
  {
    id: "eudicot-orders",
    title: "Eudicot orders: which clade?",
    blurb:
      "Sort the eudicot orders into their major clades. \"Basal / unplaced\" covers the " +
      "early-diverging eudicot grade plus core eudicots that fall outside both superrosids and " +
      "superasterids or lack a settled position. Placements follow APG IV. " +
      "(A handful of tiny orders are left out.)",
    mode: "sort",
    timeLimit: 480,
    categories: EUDICOT_CATS,
    items: orderNames((o) => o.group === "eudicot").map(([n, o]) => ({
      name: n, sub: "", cat: eudicotCat(o), note: `${o.sub || o.clade} · e.g. ${o.ex}`,
    })),
  },
  treeQuiz("eudicot-tree", "Eudicot phylogeny: fill in the tree", EUDICOT_TREE, 600,
    "APG IV eudicot", "Asterales matters far more than Trochodendrales"),
  treeQuiz("monocot-tree", "Monocot phylogeny: fill in the tree", MONOCOT_TREE, 240,
    "APG IV monocot", "Asparagales (orchids!) matters far more than Acorales"),
  treeQuiz("gymnosperm-tree", "Gymnosperm phylogeny: fill in the tree", GYMNOSPERM_TREE, 120,
    "gymnosperm", "the cycads matter far more than Ginkgo"),
  treeQuiz("seed-plant-tree", "Seed plant phylogeny: fill in the tree", SEED_PLANT_TREE, 1080,
    "seed plant (APG IV angiosperms plus gymnosperms)", "Asterales matters far more than Amborellales"),
  {
    id: "order-families",
    title: "Orders: name the families",
    blurb:
      "Given an order, name as many of its families as you can (APG IV; gymnosperms per " +
      "Christenhusz et al. 2011). Each family is worth its approximate species count, so Orchidaceae " +
      "matters far more than Lanariaceae. Alternative and older names (Compositae, Agavaceae, " +
      "Asclepiadaceae…) are credited to the APG IV family they now belong to. Once you've named " +
      "every family in an order you move on automatically; press Enter on a blank to move on early, " +
      "or Tab to come back to it later. Each round draws 15 orders at random from the orders with " +
      "more than one family.",
    mode: "families",
    sample: 15,
    // Draw orders in proportion to ln(ln(species)): big orders come up more often,
    // but only mildly (Asparagales ~2x as likely as Garryales).
    weight: (o) => Math.log(Math.log(Math.max(ORDER_SPECIES[o] || 0, 3))),
    timeLimit: 900,
    orders: Object.keys(ORDER_FAMILIES).filter((o) => ORDER_FAMILIES[o].length > 1),
  },
  {
    id: "angiosperm-orders",
    title: "Angiosperm orders: monocot, eudicot, or basal?",
    blurb:
      "Sort angiosperm orders into monocots, eudicots, or everything else — the ANA grade, " +
      "magnoliids, Chloranthales, and Ceratophyllales. (A handful of tiny eudicot orders are left out.)",
    mode: "sort",
    timeLimit: 540,
    categories: [
      { key: "monocot", label: "Monocot", hotkey: "m" },
      { key: "eudicot", label: "Eudicot", hotkey: "e" },
      { key: "basal", label: "Basal / other", hotkey: "b" },
    ],
    items: orderNames((o) => o.group !== "gymnosperm").map(([n, o]) => ({
      name: n, sub: "", cat: o.group,
      note: (o.group === "eudicot" ? (o.sub || o.clade) : o.clade) + ` · e.g. ${o.ex}`,
    })),
  },
  {
    id: "family-orders",
    title: "Families: sort into orders",
    blurb:
      "Type the APG IV order of each angiosperm family. Each round draws 50 families at random " +
      `from a pool of ${DICOT_FAMILIES.length + MONOCOT_FAMILIES.length}; the board below groups them by order, arranged phylogenetically.`,
    mode: "type",
    board: "grouped",
    sample: 50,
    timeLimit: 900,
    items: [...DICOT_FAMILIES, ...MONOCOT_FAMILIES].map(([fam, order, ex]) => ({
      name: fam, sub: ex, answer: order, note: `${order} · ${placement(ORDERS[order])}`,
    })),
  },
  {
    id: "species-orders",
    title: "Species: sort into orders",
    blurb:
      "Type the order of each seed plant species (APG IV for angiosperms, Christenhusz et al. 2011 " +
      `for gymnosperms). Each round draws 50 species at random from a pool of ${SEED_PLANT_SPECIES.length}; ` +
      "the board below groups them by order, arranged phylogenetically.",
    mode: "type",
    board: "grouped",
    sample: 50,
    timeLimit: 750,
    items: SEED_PLANT_SPECIES.map(speciesItem).map((s) => ({ ...s, answer: s.order })),
  },
  {
    id: "species-families",
    title: "Species: sort into families",
    blurb:
      "Type the family of each seed plant species (APG IV for angiosperms, Christenhusz et al. 2011 " +
      `for gymnosperms). Each round draws 50 species at random from a pool of ${SEED_PLANT_SPECIES.length}; ` +
      "the board below groups them by family, with families arranged by order.",
    mode: "type",
    board: "grouped",
    sample: 50,
    timeLimit: 900,
    // Family strings may carry a former name in parentheses; the answer is the current one.
    items: SEED_PLANT_SPECIES.map((sp) => ({ ...speciesItem(sp), answer: sp[3].split(" ")[0] })),
  },
  {
    id: "dicot-species-orders",
    title: "Dicots: name the order",
    blurb:
      "Type the APG IV order of each species. Includes eudicots plus the magnoliids and " +
      "ANA grade (the old \"dicots\"). " +
      `Each round draws 30 species at random from a pool of ${DICOT_SPECIES.length}. ` +
      "Correct answers are accepted as soon as you type them; " +
      "press Enter to submit a wrong answer or give up on one.",
    mode: "type",
    sample: 30,
    timeLimit: 480,
    items: DICOT_SPECIES.map(speciesItem).map((s) => ({ ...s, answer: s.order })),
  },
  {
    id: "monocot-species-orders",
    title: "Monocots: name the order",
    blurb:
      "Type the APG IV order of each monocot species. Each round draws 20 species at random " +
      `from a pool of ${MONOCOT_SPECIES.length}. ` + "Correct answers are accepted as soon as " +
      "you type them; press Enter to submit a wrong answer or give up on one.",
    mode: "type",
    sample: 20,
    timeLimit: 340,
    items: MONOCOT_SPECIES.map(speciesItem).map((s) => ({ ...s, answer: s.order })),
  },
  {
    id: "gymnosperm-species-orders",
    title: "Gymnosperms: which order?",
    blurb:
      "Sort each gymnosperm species into its order (Christenhusz et al. 2011). " +
      `Each round draws 30 species at random from a pool of ${GYMNOSPERM_SPECIES.length}.`,
    mode: "sort",
    sample: 30,
    timeLimit: 300,
    categories: [
      { key: "Cycadales", label: "Cycadales", hotkey: "c" },
      { key: "Ginkgoales", label: "Ginkgoales", hotkey: "g" },
      { key: "Gnetales", label: "Gnetales", hotkey: "n" },
      { key: "Pinales", label: "Pinales", hotkey: "p" },
      { key: "Araucariales", label: "Araucariales", hotkey: "a" },
      { key: "Cupressales", label: "Cupressales", hotkey: "u" },
    ],
    items: GYMNOSPERM_SPECIES.map(speciesItem).map((s) => ({ ...s, cat: s.order })),
  },
];

// How the quiz menu is organised: broad to fine, then by group within each.
const QUIZ_GROUPS = [
  { label: "Phylogeny", ids: ["seed-plant-tree", "eudicot-tree", "monocot-tree", "gymnosperm-tree"] },
  { label: "Orders", ids: ["angiosperm-orders", "eudicot-orders", "order-families"] },
  { label: "Families", ids: ["family-orders"] },
  { label: "Species", ids: ["pentapetalae-species", "dicot-species-orders", "monocot-species-orders",
                           "gymnosperm-species-orders", "species-orders", "species-families"] },
];
