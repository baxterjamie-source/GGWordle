// The GG Wordle: the words. SPOILERS BELOW.
//
// There is one puzzle a day, and it opens at midnight on the player's own clock.

// Puzzle 1 is this date. Don't change it once people are playing, or every puzzle moves.
window.GG_START = '2027-01-01';

// PERSONAL WORDS: give a word its own day here. It replaces that day's everyday word and moves nothing else.
//   word: exactly five letters. Names are fine, even if they're not in the dictionary.
//   note: optional. A short message shown once the puzzle is over.
// Example (take the // off the front to use it):
window.GG_PERSONAL = {
  // '2027-02-14': { word: 'heart', note: 'Happy Valentine\'s Day!' },
};

// EVERYDAY WORDS: used in order, one a day, from the start date. After the last one they start again.
// Add new words at the end, so past puzzles stay the same. The first line is January 2027.
// A word can have its own win animation: see scenes.js.
window.GG_WORDS = `
  organ solar robin puppy mocha dream kayak shore cheer snack greet stork agile loyal cello quirk judge stair fairy field month seven charm arrow giver beach fruit sauna donut topic chair
  haven peach wrist hazel inlet upper weave world camel spend
  enjoy pupil strum shift petal noble spell knock trail curve
  guide young tiger sugar forge lemon graph stand minty steam
  nurse think glove ledge relax purse mound write basil flask
  buddy gnome smile syrup piano strap wafer glide grand climb
  pinch style quota booth third rider tempo mural usual table
  proud awake slice penny lever moose award dodge delta igloo
  patio groom shine drink unity bloom early macaw grass habit
  pause blend grill shrug cedar human dairy toast nacho learn
  earth sheep tulip title risky rainy token drive handy rapid
  epoch pansy daily thank kneel later float mango lunar thing
  shelf spoke fence grade baton vault coast score quart mouse
  study opera joker raven perch snowy truck often plush mossy
  shade power guest bison knack apron house onion stare paper
  pound latch sonic salad carve reply total equal scone brave
  flair thumb glass plank river spoon tutor crown fetch chant
  spike bread topaz piece ninja sweet pulse whale chime jelly
  shirt yeast youth crust sport motor exact truth badge track
  pixel adopt visit craft banjo layer three spine cycle juice
  woman yodel lilac pride roomy swirl sandy polar prism hippo
  brain plate entry plant giant waltz sleep clown amber trout
  stamp merry guard rhyme amuse dough snail uncle chalk photo
  model giddy polka coach rusty heart tasty vocal torch index
  jumbo stove gecko wheat novel speed ember found paddy moist
  fever radio eagle reign porch never digit plaid clove cameo
  heron minor slide fiber royal flour viola candy refer punch
  trick flyer suite goose wedge sunny focus major pearl horse
  clock comet favor flora beast ankle perky vivid stone short
  shark oasis liner globe lodge hedge elbow ripen attic hobby
  atlas alive realm pluck easel trade press laser froze koala
  event swing naval treat honey ridge staff spice panel sauce
  rodeo swarm route paint cable tough catch draft theme grain
  depot money kiosk urban pilot still start denim stage gleam
  zebra final front drama flame tenor yacht metal cubic laugh
  bride ready clean brick today slope nerve blink swamp berry
  zesty forum bench ideal decor waist siren squad twice quilt
  scale fancy stack flock south maker verse bagel hinge night
  feast twist sword satin grape medic brown fleet cabin trunk
  taffy lyric tango plain faith karma chick flute straw plaza
  llama stool solve funny arena mercy scene trend bonus shape
  pivot crane penne white shell smart movie dress stock chase
  saint bunny cargo scrub drift rebel ocean eager usher marsh
  honor board jazzy grace fudge scarf daisy split unite coral
  armor patch savor tidal boost crowd logic prune gavel towel
  glaze scoop olive whole swift angel witty dance level spicy
  match poppy civic sweep ditto lunch known humor fluff thick
  canoe grove march whisk relay label wagon cloud happy super
  hotel spark squid pedal paste mount water quest cocoa salsa
  apple prize queen sound diner voice sedan brisk fuzzy jewel
  ferry local rinse storm cacao cobra disco round quote frame
  quick light stuff chili baker input genie fresh panda chest
  offer skirt group ivory rural pouch floss drape otter tooth
  manor moral robot share image swept tower cheek birch cream
  magic pizza quail video quack speak micro watch skate dozen
  voter train rival trust jolly alert tread green couch glory
  extra party elect north elite beard quiet stern crate onset
  broom curry vapor sharp racer touch fable rally ruler ranch
  amaze clerk nifty frost blaze carol scout audio spare brush
  cliff cider aroma crisp maple skill aside plane tonic roast
  ultra sixth smore sleek smoke teddy spray reach music story
  steel medal pasta surge mayor chess order lucky point tribe
  ghost troop hover orbit wheel melon linen shiny dolly motel
  phone space
`.trim().split(/\s+/);
