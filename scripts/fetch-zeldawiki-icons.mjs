import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const API_URL = 'https://zeldawiki.wiki/w/api.php';
const USER_AGENT = 'EchoesCompanionFansite/1.0 (non-commercial Zelda fansite)';

const TARGETS = [
  // 127 Échos (public/images/echoes/<id>.png)
  { id: 'echo-table', cat: 'echoes', names: ['Table'] },
  { id: 'echo-wooden-box', cat: 'echoes', names: ['Wooden Box'] },
  { id: 'echo-castle-pot', cat: 'echoes', names: ['Hyrule Castle Pot'] },
  { id: 'echo-decorative-plant', cat: 'echoes', names: ['Decorative Shrub'] },
  { id: 'echo-old-bed', cat: 'echoes', names: ['Old Bed'] },
  { id: 'echo-boulder', cat: 'echoes', names: ['Boulder', 'Large Boulder'] },
  { id: 'echo-stone', cat: 'echoes', names: ['Rock', 'Stone'] },
  { id: 'echo-pot', cat: 'echoes', names: ['Pot'] },
  { id: 'echo-meat', cat: 'echoes', names: ['Meat'] },
  { id: 'echo-trampoline', cat: 'echoes', names: ['Trampoline'] },
  { id: 'echo-sign', cat: 'echoes', names: ['Sign'] },
  { id: 'echo-flambeau', cat: 'echoes', names: ['Brazier', 'Torch'] },
  { id: 'echo-soft-bed', cat: 'echoes', names: ['Soft Bed'] },
  { id: 'echo-zelda-bed', cat: 'echoes', names: ["Zelda's Bed", 'Zeldas Bed'] },
  { id: 'echo-gerudo-pot', cat: 'echoes', names: ['Gerudo Pot'] },
  { id: 'echo-wind-blower', cat: 'echoes', names: ['Wind Cannon'] },
  { id: 'echo-flying-tile', cat: 'echoes', names: ['Flying Tile'] },
  { id: 'echo-snake-statue', cat: 'echoes', names: ['Snake Statue'] },
  { id: 'echo-cat-statue', cat: 'echoes', names: ['Cat Statue'] },
  { id: 'echo-elephant-statue', cat: 'echoes', names: ['Elephant Statue'] },
  { id: 'echo-hawk-statue', cat: 'echoes', names: ['Hawk Statue'] },
  { id: 'echo-baked-fish', cat: 'echoes', names: ['Grilled Fish'] },
  { id: 'echo-water-block', cat: 'echoes', names: ['Water Block'] },
  { id: 'echo-carrot', cat: 'echoes', names: ['Carrot'] },
  { id: 'echo-plush', cat: 'echoes', names: ['Stuffed Toy'] },
  { id: 'echo-spiked-log', cat: 'echoes', names: ['Spiked Roller'] },
  { id: 'echo-roasted-rock', cat: 'echoes', names: ['Rock Roast'] },
  { id: 'echo-lava-rock', cat: 'echoes', names: ['Lava Rock'] },
  { id: 'echo-ice-block', cat: 'echoes', names: ['Ice Block'] },
  { id: 'echo-snowball', cat: 'echoes', names: ['Snowball'] },
  { id: 'echo-cloud', cat: 'echoes', names: ['Cloud'] },
  { id: 'echo-beetle-mound', cat: 'echoes', names: ['Beetle Mound'] },
  { id: 'echo-firework', cat: 'echoes', names: ['Firework'] },
  { id: 'echo-ancient-orb', cat: 'echoes', names: ['Ancient Orb'] },
  { id: 'echo-zol', cat: 'echoes', names: ['Zol'] },
  { id: 'echo-ignizol', cat: 'echoes', names: ['Ignizol'] },
  { id: 'echo-hydrozol', cat: 'echoes', names: ['Hydrozol'] },
  { id: 'echo-buzz-blob', cat: 'echoes', names: ['Buzz Blob', 'Buzz-Blob'] },
  { id: 'echo-spear-moblin', cat: 'echoes', names: ['Spear Moblin'] },
  { id: 'echo-spear-moblin-2', cat: 'echoes', names: ['Spear Moblin Lv 2', 'Spear Moblin Lv. 2'] },
  { id: 'echo-sword-moblin', cat: 'echoes', names: ['Sword Moblin'] },
  { id: 'echo-sword-moblin-2', cat: 'echoes', names: ['Sword Moblin Lv 2', 'Sword Moblin Lv. 2'] },
  { id: 'echo-sword-moblin-3', cat: 'echoes', names: ['Sword Moblin Lv 3', 'Sword Moblin Lv. 3'] },
  { id: 'echo-club-boarblin', cat: 'echoes', names: ['Club Boarblin'] },
  { id: 'echo-club-boarblin-2', cat: 'echoes', names: ['Club Boarblin Lv 2', 'Club Boarblin Lv. 2'] },
  { id: 'echo-boomerang-boarblin', cat: 'echoes', names: ['Boomerang Boarblin'] },
  { id: 'echo-boomerang-boarblin-2', cat: 'echoes', names: ['Boomerang Boarblin Lv 2', 'Boomerang Boarblin Lv. 2'] },
  { id: 'echo-lynel', cat: 'echoes', names: ['Lynel'] },
  { id: 'echo-lizalfos', cat: 'echoes', names: ['Lizalfos'] },
  { id: 'echo-lizalfos-2', cat: 'echoes', names: ['Lizalfos Lv 2', 'Lizalfos Lv. 2'] },
  { id: 'echo-lizalfos-3', cat: 'echoes', names: ['Lizalfos Lv 3', 'Lizalfos Lv. 3'] },
  { id: 'echo-darknut', cat: 'echoes', names: ['Darknut'] },
  { id: 'echo-darknut-2', cat: 'echoes', names: ['Darknut Lv 2', 'Darknut Lv. 2'] },
  { id: 'echo-darknut-3', cat: 'echoes', names: ['Darknut Lv 3', 'Darknut Lv. 3'] },
  { id: 'echo-armos', cat: 'echoes', names: ['Armos'] },
  { id: 'echo-ball-chain-trooper', cat: 'echoes', names: ['Ball-and-Chain Trooper', 'Ball and Chain Trooper'] },
  { id: 'echo-gibdo', cat: 'echoes', names: ['Gibdo'] },
  { id: 'echo-gibdo-2', cat: 'echoes', names: ['Gibdo Lv 2', 'Gibdo Lv. 2'] },
  { id: 'echo-redead', cat: 'echoes', names: ['ReDead'] },
  { id: 'echo-fire-wizzrobe', cat: 'echoes', names: ['Fire Wizzrobe'] },
  { id: 'echo-ice-wizzrobe', cat: 'echoes', names: ['Ice Wizzrobe'] },
  { id: 'echo-electric-wizzrobe', cat: 'echoes', names: ['Electric Wizzrobe'] },
  { id: 'echo-caromadillo', cat: 'echoes', names: ['Caromadillo'] },
  { id: 'echo-caromadillo-2', cat: 'echoes', names: ['Caromadillo Lv 2', 'Caromadillo Lv. 2'] },
  { id: 'echo-rope', cat: 'echoes', names: ['Rope'] },
  { id: 'echo-tornando', cat: 'echoes', names: ['Tornando'] },
  { id: 'echo-ribbitune', cat: 'echoes', names: ['Ribbitune'] },
  { id: 'echo-drippitune', cat: 'echoes', names: ['Drippitune'] },
  { id: 'echo-torch-slug', cat: 'echoes', names: ['Torch Slug'] },
  { id: 'echo-freeze-slug', cat: 'echoes', names: ['Freeze Slug'] },
  { id: 'echo-holmill', cat: 'echoes', names: ['Holmill'] },
  { id: 'echo-wolfos', cat: 'echoes', names: ['Wolfos'] },
  { id: 'echo-white-wolfos', cat: 'echoes', names: ['White Wolfos'] },
  { id: 'echo-keese', cat: 'echoes', names: ['Keese'] },
  { id: 'echo-fire-keese', cat: 'echoes', names: ['Fire Keese'] },
  { id: 'echo-ice-keese', cat: 'echoes', names: ['Ice Keese'] },
  { id: 'echo-electric-keese', cat: 'echoes', names: ['Electric Keese'] },
  { id: 'echo-mothula', cat: 'echoes', names: ['Mothula'] },
  { id: 'echo-mothula-2', cat: 'echoes', names: ['Mothula Lv 2', 'Mothula Lv. 2'] },
  { id: 'echo-needlefly', cat: 'echoes', names: ['Needlefly'] },
  { id: 'echo-albatrawl', cat: 'echoes', names: ['Albatrawl'] },
  { id: 'echo-crow', cat: 'echoes', names: ['Crow'] },
  { id: 'echo-beakon', cat: 'echoes', names: ['Beakon'] },
  { id: 'echo-guay', cat: 'echoes', names: ['Guay'] },
  { id: 'echo-octorok', cat: 'echoes', names: ['Octorok'] },
  { id: 'echo-fire-octo', cat: 'echoes', names: ['Fire Octo'] },
  { id: 'echo-ice-octo', cat: 'echoes', names: ['Ice Octo'] },
  { id: 'echo-sea-urchin', cat: 'echoes', names: ['Sea Urchin'] },
  { id: 'echo-sand-crab', cat: 'echoes', names: ['Sand Crab'] },
  { id: 'echo-biri', cat: 'echoes', names: ['Biri'] },
  { id: 'echo-tangler', cat: 'echoes', names: ['Tangler'] },
  { id: 'echo-tangler-2', cat: 'echoes', names: ['Tangler Lv 2', 'Tangler Lv. 2'] },
  { id: 'echo-bombfish', cat: 'echoes', names: ['Bombfish'] },
  { id: 'echo-chompfin', cat: 'echoes', names: ['Chompfin'] },
  { id: 'echo-piranha', cat: 'echoes', names: ['Piranha'] },
  { id: 'echo-sand-piranha', cat: 'echoes', names: ['Sand Piranha'] },
  { id: 'echo-deku-baba', cat: 'echoes', names: ['Deku Baba'] },
  { id: 'echo-bio-deku-baba', cat: 'echoes', names: ['Bio Deku Baba'] },
  { id: 'echo-deku-baba-2', cat: 'echoes', names: ['Deku Baba Lv 2', 'Deku Baba Lv. 2'] },
  { id: 'echo-peahat', cat: 'echoes', names: ['Peahat'] },
  { id: 'echo-giant-goponga', cat: 'echoes', names: ['Giant Goponga Flower', 'Goponga Flower'] },
  { id: 'echo-zirro', cat: 'echoes', names: ['Zirro'] },
  { id: 'echo-ghirro', cat: 'echoes', names: ['Ghirro'] },
  { id: 'echo-mini-moldorm', cat: 'echoes', names: ['Mini-Moldorm', 'Mini Moldorm'] },
  { id: 'echo-strandtula', cat: 'echoes', names: ['Strandtula'] },
  { id: 'echo-crawltula', cat: 'echoes', names: ['Crawltula'] },
  { id: 'echo-baby-gohma', cat: 'echoes', names: ['Baby Gohma'] },
  { id: 'echo-beetle', cat: 'echoes', names: ['Beetle'] },
  { id: 'echo-aruroda', cat: 'echoes', names: ['Aruroda'] },
  { id: 'echo-tektite', cat: 'echoes', names: ['Tektite'] },
  { id: 'echo-tektite-2', cat: 'echoes', names: ['Tektite Lv 2', 'Tektite Lv. 2'] },
  { id: 'echo-hoarder', cat: 'echoes', names: ['Hoarder'] },
  { id: 'echo-poe', cat: 'echoes', names: ['Poe'] },
  { id: 'echo-moa', cat: 'echoes', names: ['Moa'] },
  { id: 'echo-goo-specter', cat: 'echoes', names: ['Goo Specter', 'Gel'] },
  { id: 'echo-ghini', cat: 'echoes', names: ['Ghini'] },
  { id: 'echo-ghini-2', cat: 'echoes', names: ['Ghini Lv 2', 'Ghini Lv. 2'] },
  { id: 'echo-leever', cat: 'echoes', names: ['Leever'] },
  { id: 'echo-pathblade', cat: 'echoes', names: ['Pathblade'] },
  { id: 'echo-gustmaster', cat: 'echoes', names: ['Gustmaster'] },
  { id: 'echo-tweelus', cat: 'echoes', names: ['Tweelus'] },
  { id: 'echo-temperock', cat: 'echoes', names: ['Temper Tweelus', 'Temperock'] },
  { id: 'echo-freezard', cat: 'echoes', names: ['Freezard'] },
  { id: 'echo-snowman', cat: 'echoes', names: ['Snomaul', 'Snowman'] },
  { id: 'echo-spark', cat: 'echoes', names: ['Spark'] },
  { id: 'echo-platboom', cat: 'echoes', names: ['Platboom'] },
  { id: 'echo-beamos', cat: 'echoes', names: ['Beamos'] },

  // 16 Ingrédients (public/images/ingredients/<id>.png)
  { id: 'ingredient-algue-aero', cat: 'ingredients', names: ['Bubble Kelp'] },
  { id: 'ingredient-cheval-de-riviere', cat: 'ingredients', names: ['Riverhorse'] },
  { id: 'ingredient-raisin-potentio', cat: 'ingredients', names: ['Refreshing Grapes'] },
  { id: 'ingredient-pomme-volt', cat: 'ingredients', names: ['Electro Apple'] },
  { id: 'ingredient-epices-piment', cat: 'ingredients', names: ['Warm Pepper', 'Warming Pepper'] },
  { id: 'ingredient-nectar-de-fleur', cat: 'ingredients', names: ['Floral Nectar'] },
  { id: 'ingredient-lait-frais', cat: 'ingredients', names: ['Fresh Milk'] },
  { id: 'ingredient-cactus-glagla', cat: 'ingredients', names: ['Chilly Cactus'] },
  { id: 'ingredient-pomme-de-pierre', cat: 'ingredients', names: ['Rocktato'] },
  { id: 'ingredient-cristal-de-sel', cat: 'ingredients', names: ['Rock Salt'] },
  { id: 'ingredient-beurre-phosphos', cat: 'ingredients', names: ['Radiant Butter'] },
  { id: 'ingredient-citrouille-spirale', cat: 'ingredients', names: ['Twisted Pumpkin'] },
  { id: 'ingredient-viscere-de-monstre', cat: 'ingredients', names: ['Monster Guts'] },
  { id: 'ingredient-dent-de-monstre', cat: 'ingredients', names: ['Monster Fang'] },
  { id: 'ingredient-mangue-armo', cat: 'ingredients', names: ['Tough Mango'] },
  { id: 'ingredient-oeuf-dor', cat: 'ingredients', names: ['Golden Egg'] },

  // 69 Recettes (public/images/recipes/<id>.png)
  { id: 'recipe-01', cat: 'recipes', names: ['Sweet Smoothie'] },
  { id: 'recipe-02', cat: 'recipes', names: ['Milky Sweet Smoothie'] },
  { id: 'recipe-03', cat: 'recipes', names: ['Refreshing Smoothie'] },
  { id: 'recipe-04', cat: 'recipes', names: ['Refreshing Mixed Smoothie', 'Mixed Smoothie'] },
  { id: 'recipe-05', cat: 'recipes', names: ['Sweet Refreshing Smoothie'] },
  { id: 'recipe-06', cat: 'recipes', names: ['Refreshing Milky Smoothie', 'Milky Refreshing Smoothie'] },
  { id: 'recipe-07', cat: 'recipes', names: ['Milky Smoothie'] },
  { id: 'recipe-08', cat: 'recipes', names: ['Mixed Milky Smoothie'] },
  { id: 'recipe-09', cat: 'recipes', names: ['Salted Milky Smoothie'] },
  { id: 'recipe-10', cat: 'recipes', names: ['Tough Smoothie'] },
  { id: 'recipe-11', cat: 'recipes', names: ['Mixed Tough Smoothie'] },
  { id: 'recipe-12', cat: 'recipes', names: ['Sweet Tough Smoothie'] },
  { id: 'recipe-13', cat: 'recipes', names: ['Milky Tough Smoothie'] },
  { id: 'recipe-14', cat: 'recipes', names: ['Salted Tough Smoothie'] },
  { id: 'recipe-15', cat: 'recipes', names: ['Cactus Smoothie'] },
  { id: 'recipe-16', cat: 'recipes', names: ['Salted Cactus Smoothie'] },
  { id: 'recipe-17', cat: 'recipes', names: ['Warm Smoothie'] },
  { id: 'recipe-18', cat: 'recipes', names: ['Warm Mixed Smoothie'] },
  { id: 'recipe-19', cat: 'recipes', names: ['Warm Rocktato Smoothie'] },
  { id: 'recipe-20', cat: 'recipes', names: ['Warm Special Smoothie', 'Special Warm Smoothie', 'Piping-Hot Smoothie'] },
  { id: 'recipe-21', cat: 'recipes', names: ['Apple Smoothie'] },
  { id: 'recipe-22', cat: 'recipes', names: ['Mixed Apple Smoothie'] },
  { id: 'recipe-23', cat: 'recipes', names: ['Salted Apple Smoothie'] },
  { id: 'recipe-24', cat: 'recipes', names: ['Bubble Smoothie'] },
  { id: 'recipe-25', cat: 'recipes', names: ['Mixed Bubble Smoothie', 'Bubble Mixed Smoothie'] },
  { id: 'recipe-26', cat: 'recipes', names: ['Pumpkin Bubble Smoothie', 'Bubble Pumpkin Smoothie'] },
  { id: 'recipe-27', cat: 'recipes', names: ['Milky Bubble Smoothie', 'Bubble Milky Smoothie'] },
  { id: 'recipe-28', cat: 'recipes', names: ['Salted Bubble Smoothie', 'Bubble Salted Smoothie'] },
  { id: 'recipe-29', cat: 'recipes', names: ['Rapid Smoothie'] },
  { id: 'recipe-30', cat: 'recipes', names: ['Milky Rapid Smoothie', 'Rapid Mixed Smoothie'] },
  { id: 'recipe-31', cat: 'recipes', names: ['Climbing Smoothie'] },
  { id: 'recipe-32', cat: 'recipes', names: ['Mixed Climbing Smoothie'] },
  { id: 'recipe-33', cat: 'recipes', names: ['Sweet Climbing Smoothie'] },
  { id: 'recipe-34', cat: 'recipes', names: ['Milky Climbing Smoothie'] },
  { id: 'recipe-35', cat: 'recipes', names: ['Mango Climbing Smoothie'] },
  { id: 'recipe-36', cat: 'recipes', names: ['Salted Climbing Smoothie'] },
  { id: 'recipe-37', cat: 'recipes', names: ['Radiant Smoothie'] },
  { id: 'recipe-38', cat: 'recipes', names: ['Apple Radiant Smoothie', 'Radiant Apple Smoothie'] },
  { id: 'recipe-39', cat: 'recipes', names: ['Mixed Radiant Smoothie', 'Radiant Mixed Smoothie'] },
  { id: 'recipe-40', cat: 'recipes', names: ['Sweet Radiant Smoothie', 'Radiant Sweet Smoothie'] },
  { id: 'recipe-41', cat: 'recipes', names: ['Pumpkin Radiant Smoothie', 'Radiant Pumpkin Smoothie'] },
  { id: 'recipe-42', cat: 'recipes', names: ['Milky Radiant Smoothie', 'Radiant Milky Smoothie'] },
  { id: 'recipe-43', cat: 'recipes', names: ['Salted Radiant Smoothie', 'Radiant Salted Smoothie'] },
  { id: 'recipe-44', cat: 'recipes', names: ['Twisty Smoothie', 'Twisted Smoothie'] },
  { id: 'recipe-45', cat: 'recipes', names: ['Mixed Twisty Smoothie', 'Twisted Mixed Smoothie'] },
  { id: 'recipe-46', cat: 'recipes', names: ['Sweet Twisty Smoothie', 'Twisted Sweet Smoothie'] },
  { id: 'recipe-47', cat: 'recipes', names: ['Milky Twisty Smoothie', 'Twisted Milky Smoothie'] },
  { id: 'recipe-48', cat: 'recipes', names: ['Mango Twisty Smoothie', 'Twisted Mango Smoothie'] },
  { id: 'recipe-49', cat: 'recipes', names: ['Salted Twisty Smoothie', 'Twisted Salted Smoothie'] },
  { id: 'recipe-50', cat: 'recipes', names: ['Golden Smoothie'] },
  { id: 'recipe-51', cat: 'recipes', names: ['Golden Tough Smoothie'] },
  { id: 'recipe-52', cat: 'recipes', names: ['Golden Chilly Smoothie'] },
  { id: 'recipe-53', cat: 'recipes', names: ['Golden Piping-Hot Smoothie', 'Golden Warm Smoothie'] },
  { id: 'recipe-54', cat: 'recipes', names: ['Golden Volt Smoothie', 'Golden Electro Smoothie'] },
  { id: 'recipe-55', cat: 'recipes', names: ['Golden Bubble Smoothie'] },
  { id: 'recipe-56', cat: 'recipes', names: ['Golden Rapid Smoothie'] },
  { id: 'recipe-57', cat: 'recipes', names: ['Golden Climbing Smoothie'] },
  { id: 'recipe-58', cat: 'recipes', names: ['Golden Radiant Smoothie'] },
  { id: 'recipe-59', cat: 'recipes', names: ['Golden Twisty Smoothie', 'Golden Twisted Smoothie'] },
  { id: 'recipe-60', cat: 'recipes', names: ['Tough Potion', 'Tough Elixir'] },
  { id: 'recipe-61', cat: 'recipes', names: ['Chilly Potion', 'Chilly Elixir'] },
  { id: 'recipe-62', cat: 'recipes', names: ['Warm Potion', 'Warming Potion', 'Warm Elixir'] },
  { id: 'recipe-63', cat: 'recipes', names: ['Piping-Hot Potion', 'Piping Hot Potion', 'Piping-Hot Elixir'] },
  { id: 'recipe-64', cat: 'recipes', names: ['Electro Potion', 'Electro Elixir'] },
  { id: 'recipe-65', cat: 'recipes', names: ['Bubble Potion', 'Bubble Elixir'] },
  { id: 'recipe-66', cat: 'recipes', names: ['Rapid Potion', 'Rapid Elixir'] },
  { id: 'recipe-67', cat: 'recipes', names: ['Climbing Potion', 'Climbing Elixir'] },
  { id: 'recipe-68', cat: 'recipes', names: ['Radiant Potion', 'Radiant Elixir'] },
  { id: 'recipe-69', cat: 'recipes', names: ['Twisty Potion', 'Twisted Potion', 'Twisted Elixir'] },

  // 28 Accessoires (public/images/accessories/<id>.png)
  { id: 'acc-heart-pin', cat: 'accessories', names: ['Heart Pin'] },
  { id: 'acc-heart-barrette', cat: 'accessories', names: ['Heart Barrette'] },
  { id: 'acc-silver-brooch', cat: 'accessories', names: ['Silver Brooch'] },
  { id: 'acc-gold-brooch', cat: 'accessories', names: ['Gold Brooch'] },
  { id: 'acc-energy-glove', cat: 'accessories', names: ['Energy Glove'] },
  { id: 'acc-energy-belt', cat: 'accessories', names: ['Energy Belt'] },
  { id: 'acc-fairy-flower', cat: 'accessories', names: ['Fairy Flower'] },
  { id: 'acc-fairy-fragrance', cat: 'accessories', names: ['Fairy Fragrance', 'Fairy Cologne'] },
  { id: 'acc-survey-scope', cat: 'accessories', names: ['Survey Scope'] },
  { id: 'acc-survey-binoculars', cat: 'accessories', names: ['Survey Binoculars'] },
  { id: 'acc-zora-flippers', cat: 'accessories', names: ["Zora's Flippers", 'Zora Flippers'] },
  { id: 'acc-zora-scale', cat: 'accessories', names: ['Zora Scale'] },
  { id: 'acc-gerudo-sandals', cat: 'accessories', names: ['Gerudo Sandals'] },
  { id: 'acc-gold-sash', cat: 'accessories', names: ['Gold Sash'] },
  { id: 'acc-climbing-band', cat: 'accessories', names: ['Climbing Band'] },
  { id: 'acc-goron-bracelet', cat: 'accessories', names: ["Goron's Bracelet", 'Goron Bracelet'] },
  { id: 'acc-frog-ring', cat: 'accessories', names: ['Frog Ring'] },
  { id: 'acc-ice-spikes', cat: 'accessories', names: ['Ice Spikes'] },
  { id: 'acc-charging-horn', cat: 'accessories', names: ['Charging Horn'] },
  { id: 'acc-spin-brace', cat: 'accessories', names: ['Spin Brace'] },
  { id: 'acc-stone-anklet', cat: 'accessories', names: ['Stone Anklet'] },
  { id: 'acc-clockwork-bangle', cat: 'accessories', names: ['Clockwork Bangle'] },
  { id: 'acc-might-bell', cat: 'accessories', names: ['Might Bell'] },
  { id: 'acc-ancient-charm', cat: 'accessories', names: ['Ancient Charm'] },
  { id: 'acc-curious-charm', cat: 'accessories', names: ['Curious Charm'] },
  { id: 'acc-first-mastery', cat: 'accessories', names: ['First Mastery'] },
  { id: 'acc-second-mastery', cat: 'accessories', names: ['Second Mastery'] },
  { id: 'acc-final-mastery', cat: 'accessories', names: ['Final Mastery'] },

  // 15 Équipements (public/images/equipment/<id>.png)
  { id: 'equip-disguise', cat: 'equipment', names: ['Disguise'] },
  { id: 'equip-royal-travel', cat: 'equipment', names: ['Royal Travel Attire'] },
  { id: 'equip-customary-attire', cat: 'equipment', names: ['Customary Attire'] },
  { id: 'equip-silk-pajamas', cat: 'equipment', names: ['Silk Pajamas'] },
  { id: 'equip-dancing-outfit', cat: 'equipment', names: ['Dancing Outfit'] },
  { id: 'equip-cat-clothes', cat: 'equipment', names: ['Cat Clothes'] },
  { id: 'equip-green-tunic', cat: 'equipment', names: ['Green Tunic'] },
  { id: 'equip-stamp-suit', cat: 'equipment', names: ['Stamp Suit'] },
  { id: 'equip-red-tunic', cat: 'equipment', names: ['Red Tunic'] },
  { id: 'equip-blue-attire', cat: 'equipment', names: ['Blue Attire'] },
  { id: 'equip-black-cat-clothes', cat: 'equipment', names: ['Black Cat Clothes'] },
  { id: 'equip-tri-rod', cat: 'equipment', names: ['Tri Rod'] },
  { id: 'equip-sword-of-might', cat: 'equipment', names: ['Sword of Might'] },
  { id: 'equip-bow-of-might', cat: 'equipment', names: ['Bow of Might'] },
  { id: 'equip-bombs-of-might', cat: 'equipment', names: ['Bombs of Might'] },

  // 6 Automates & 1 Flacon à fée (public/images/{automatons,bottles}/<id>.png)
  { id: 'automaton-techtite', cat: 'automatons', names: ['Techtite'] },
  { id: 'automaton-tocktorok', cat: 'automatons', names: ['Tocktorok'] },
  { id: 'automaton-gizmol', cat: 'automatons', names: ['Gizmol'] },
  { id: 'automaton-baba', cat: 'automatons', names: ['High-Teku Baba', 'High Teku Baba'] },
  { id: 'automaton-roboblin', cat: 'automatons', names: ['Roboblin'] },
  { id: 'automaton-goldfinch', cat: 'automatons', names: ['Goldfinch'] },
  { id: 'fairy-bottle', cat: 'bottles', names: ['Fairy Bottle', 'Fairy in a Bottle'] }
];

function normalize(value) {
  return value
    .toLowerCase()
    .replace(/^file:/, '')
    .replace(/^eow[\s_-]+/, '')
    .replace(/\.(png|webp|jpg|jpeg)$/i, '')
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function scoreFilename(name) {
  const lower = name.toLowerCase();
  if (/screenshot|banner|logo|boxart|wallpaper|map/.test(lower)) return -100;
  if (lower.endsWith('icon.png')) return 100;
  if (lower.endsWith('sprite.png')) return 80;
  if (lower.endsWith('model.png')) return 60;
  if (lower.endsWith('render.png')) return 40;
  if (lower.includes('icon')) return 30;
  return 10;
}

function baseKeyFromFile(filename) {
  return normalize(
    filename.replace(/(?:_| )(icon|sprite|model|render)\.(png|webp|jpg|jpeg)$/i, '.$2')
  );
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/json'
    }
  });
  const contentType = res.headers.get('content-type') || '';
  const text = await res.text();
  if (res.status === 403 || res.status === 429 || res.status === 503) {
    throw new Error(`Blocage HTTP ${res.status} sur ${url}`);
  }
  if (!contentType.includes('application/json')) {
    throw new Error(
      `Réponse non-JSON (${res.status}, ${contentType || 'inconnu'}) sur ${url} — possible page anti-bot/CAPTCHA.`
    );
  }
  if (!res.ok) {
    throw new Error(`Erreur HTTP ${res.status} sur ${url}`);
  }
  return JSON.parse(text);
}

async function fetchAllImages() {
  const files = new Map();
  let aicontinue = null;

  do {
    const params = new URLSearchParams({
      action: 'query',
      list: 'allimages',
      aiprefix: 'EoW_',
      ailimit: '500',
      format: 'json'
    });
    if (aicontinue) params.set('aicontinue', aicontinue);
    const data = await fetchJson(`${API_URL}?${params}`);
    for (const item of data?.query?.allimages || []) {
      if (item.name && item.url) files.set(item.name, item.url);
    }
    aicontinue = data?.continue?.aicontinue || null;
  } while (aicontinue);

  // Complément via la catégorie Sprites si certains fichiers n'ont pas le préfixe EoW_
  let cmcontinue = null;
  const spriteTitles = [];
  do {
    const params = new URLSearchParams({
      action: 'query',
      list: 'categorymembers',
      cmtitle: 'Category:Echoes_of_Wisdom_Sprites',
      cmtype: 'file',
      cmlimit: '500',
      format: 'json'
    });
    if (cmcontinue) params.set('cmcontinue', cmcontinue);
    const data = await fetchJson(`${API_URL}?${params}`);
    for (const m of data?.query?.categorymembers || []) {
      if (m.title && !files.has(m.title.replace(/^File:/, '').replace(/ /g, '_'))) {
        spriteTitles.push(m.title);
      }
    }
    cmcontinue = data?.continue?.cmcontinue || null;
  } while (cmcontinue);

  for (let i = 0; i < spriteTitles.length; i += 50) {
    const chunk = spriteTitles.slice(i, i + 50);
    const params = new URLSearchParams({
      action: 'query',
      titles: chunk.join('|'),
      prop: 'imageinfo',
      iiprop: 'url',
      format: 'json'
    });
    const data = await fetchJson(`${API_URL}?${params}`);
    for (const page of Object.values(data?.query?.pages || {})) {
      const url = page?.imageinfo?.[0]?.url;
      const title = page?.title?.replace(/^File:/, '').replace(/ /g, '_');
      if (title && url && !files.has(title)) {
        files.set(title, url);
      }
    }
  }

  return files;
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function downloadFile(url, destPath) {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (res.status === 403 || res.status === 429) {
    throw new Error(`Blocage HTTP ${res.status} lors du téléchargement de ${url}`);
  }
  if (!res.ok) return false;
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.startsWith('image/')) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length === 0) return false;
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, buf);
  return true;
}

async function main() {
  console.log('Interrogation de l’API publique Zelda Wiki…');
  const fileIndex = await fetchAllImages();
  console.log(`Index récupéré : ${fileIndex.size} fichiers trouvés.`);

  const byKey = new Map();
  for (const [name, url] of fileIndex.entries()) {
    const score = scoreFilename(name);
    if (score < 0) continue;
    const key = baseKeyFromFile(name);
    if (!key) continue;
    const existing = byKey.get(key);
    if (!existing || score > existing.score) {
      byKey.set(key, { name, url, score });
    }
  }

  const tasks = [];
  const missing = [];
  let alreadyPresent = 0;

  for (const target of TARGETS) {
    const destPath = path.join(ROOT, 'public', 'images', target.cat, `${target.id}.png`);
    if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
      alreadyPresent++;
      continue;
    }

    let match = null;
    for (const candidate of target.names) {
      const hit = byKey.get(normalize(candidate));
      if (hit) {
        match = hit;
        break;
      }
    }

    if (match) {
      tasks.push({ target, url: match.url, destPath });
    } else {
      missing.push(`${target.cat}/${target.id} (${target.names[0]})`);
    }
  }

  console.log(`Déjà présents : ${alreadyPresent} | À télécharger : ${tasks.length} | Non trouvés dans l’index : ${missing.length}`);

  let downloaded = 0;
  let failed = 0;
  const CONCURRENCY = 3;

  for (let i = 0; i < tasks.length; i += CONCURRENCY) {
    const batch = tasks.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      batch.map(async item => {
        const ok = await downloadFile(item.url, item.destPath);
        return { ok, item };
      })
    );
    for (const r of results) {
      if (r.ok) downloaded++;
      else {
        failed++;
        missing.push(`${r.item.target.cat}/${r.item.target.id} (échec téléchargement)`);
      }
    }
    await sleep(100);
  }

  console.log(
    JSON.stringify(
      {
        alreadyPresent,
        downloaded,
        failed,
        missingCount: missing.length,
        missing
      },
      null,
      2
    )
  );
  if (missing.length > 0) {
    const sampleKeys = [...byKey.keys()].slice(0, 60);
    console.log('Exemples de clés disponibles dans byKey :', sampleKeys.join(', '));
  }
}

main().catch(err => {
  console.error('Arrêt :', err.message);
  process.exit(1);
});
