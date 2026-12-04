// Curated everyday English vocabulary and prefix lookup index for DOVETAIL.
// Stored as compact space-separated stem lists with explicit inflection flags
// (s:+s, x:+es, d:+d/+ed, g:+ing, e:drop-e+s/d/ing/er, r:+er/+est, y:+ly)
// to provide wide everyday word coverage while keeping the source lean.

export const LETTER_POINTS = {
  A: 2, E: 2, I: 2, O: 2, U: 2, L: 2, N: 2, R: 2, S: 2, T: 2,
  B: 4, C: 4, D: 4, F: 4, G: 4, H: 4, M: 4, P: 4, W: 4, Y: 4,
  J: 7, K: 7, Q: 7, V: 7, X: 7, Z: 7,
};

const THREE_LETTER = (
  'ace act add age ago aid aim air ale all amp and ant any ape apt arc are ark arm art ash ask ate awe axe ' +
  'bad bag ban bar bat bay bed bee beg bet bib bid big bin bit boa bob bog boo bop bow box boy bud bug bun bus but buy ' +
  'cab cad cam can cap car cat caw cob cod cog con coo cop cot cow coy cry cub cud cue cup cur cut ' +
  'dab dad dam day den dew did die dig dim din dip doc doe dog don dot dry dub dud due dug duo dye ' +
  'ear eat ebb eel egg ego elf elk elm emu end era ere erg eve ewe eye ' +
  'fab fad fan far fat fax fed fee fen few fib fig fin fir fit fix flu fly fob foe fog for fox fry fun fur ' +
  'gab gag gal gap gas gay gel gem get gig gin gnu gob god got gum gun gut guy gym ' +
  'had hag ham hap has hat hay hem hen her hew hex hey hid hie him hip his hit hob hod hoe hog hop hot how hub hue hug hum hut ' +
  'ice icy ilk ill imp ink inn ion ire irk its ivy ' +
  'jab jag jam jar jaw jay jet jig job jog jot joy jug jut keg ken key kid kin kit ' +
  'lab lac lad lag lap law lax lay lea led lee leg let lid lie lip lit lob log loo lop lot low lug lye ' +
  'mad mag man map mar mat maw max may men met mew mid mix mob mod mom mop mow mud mug mum ' +
  'nab nag nap nay net new nib nil nip nit nob nod nor not now nub nun nut ' +
  'oaf oak oar oat odd ode off oft ohm oil old one opt orb ore our out ova owe owl own ' +
  'pad pal pan pap par pat paw pay pea peg pen pep per pet pew pie pig pin pit ply pod pop pot pow pro pry pub pug pun pup put ' +
  'rad rag ram ran rap rat raw ray red ref rep rib rid rig rim rip rob rod roe rot row rub rue rug rum run rut rye ' +
  'sac sad sag sap sat saw sax say sea set sew shy sib sin sip sir sit six ski sky sly sob sod son sop sot sow soy spa spy sty sub sue sum sun sup ' +
  'tab tad tag tan tap tar tat tax tea ten the thy tic tie tin tip toe tog ton too top tot tow toy try tub tug tun two ' +
  'urn use van vat vet vex via vie vow ' +
  'wad wag wan war was wax way web wed wee wet who why wig win wit woe wok won woo wow wry ' +
  'yak yam yap yaw yea yen yep yes yet yew yin yip yon you zag zap zed zee zen zip zit zoo'
);

const STEM_GROUPS = [
  // Craft, workshop, architecture & materials
  'anvil:s arch:x axle:s beam:s bench:x bevel:s blade:s plank:s board:s bolt:sdg brace:e brass brick:s bridge:e bronze brush:x ' +
  'cabin:s cable:s carve:e cast:sg cedar:s chain:sdg chalk chisel:sdg clamp:sdg clasp:sdg clay cleat:s clock:s coil:sdg copper cord:s ' +
  'cork:sdg craft:sdg crane:e crate:e crest:s crown:sdg curve:e deck:s dowel:s draft:sdg drill:sdg ebony edge:e enamel etch:xg facet:s ' +
  'fiber:s file:e flange:s flint floor:s forge:e frame:e fret:s gable:s gauge:e gear:s gild:dg glass glaze:e gleam:sdg glint:sdg ' +
  'glue:e gold gouge:e grain:s granite grate:e grout guild:s haft:s hall:s hammer:sdg handle:e hearth:s hinge:e hoist:sdg hook:sdg ' +
  'ingot:s inlay:s iron:sdg ivory jamb:s jewel:s join:sdg joint:sdg joist:s keel:s kiln:s knife knob:s knot:s lace:e ladle:e ' +
  'lamp:s lance:e lantern:s latch:x lathe:s lead:sg ledge:s lens:x lever:s linen link:sdg lintel:s lock:sdg loft:s loom:sdg loop:sdg ' +
  'lumber lute:s mallet:s mantel:s maple:s marble:s mason:s mast:s medal:s metal:s mill:sdg miter:s mold:sdg mortar mortise mural:s ' +
  'nail:sdg nave:s niche:s nickel notch:x oaken ochre opal:s organ:s oven:s pane:s panel:s paper:s parch:dg paste:e patch:x ' +
  'patina pave:e pearl:s pedal:s pewter pillar:s pinch:x pine:e pinion:s pipe:e pitch:x pivot:sdg plane:e plaster plate:e plinth:s ' +
  'plumb polish porch:x portal:s post:sdg potter:s press:x prism:s pulley:s pumice punch:x quartz quill:s quilt:sdg rafter:s rail:sdg ' +
  'ramp:s rasp:s reed:s reel:sdg relic:s resin ridge:s ring:sg rivet:sdg roof:s rope:e router:s rubble ruby ruler:s rung:s ' +
  'rust:sdg saddle:e sander:s sash:x satin scale:e scarf:s scoop:sdg score:e scrap:s scrape:e screw:sdg scribe:e scroll:sdg seal:sdg seam:s ' +
  'seat:sdg shaft:s shale shard:s shave:e sheaf shear:sdg sheath:s sheen sheet:s shelf shell:sdg shield:sdg shingle shop:s shrine:s ' +
  'sieve:s sign:sdg silk sill:s silo:s silver sinew:s sketch:x slab:s slate:e sledge:s sleeve:s slice:e slide:s sling:sg slot:s ' +
  'smelt:dg smith:s solder spade:s span:s spar:s spark:sdg spear:sdg spindle spine:s spire:s splice:e spline:s spoke:s spool:s spoon:s ' +
  'spout:sdg spring:sg spruce square:e stack:sdg staff:s stage:e stain:sdg stair:s stake:e stalk:sdg stamp:sdg stand:sg staple:e stave:e steel ' +
  'stem:s step:s stick:sg stile:s stitch:x stock:sdg stone:e stool:s stove:s strand:sdg strap:s straw:s string:sg strip:s stripe:e strut:s ' +
  'stucco stud:s studio:s stump:sdg suede swivel:s table:e tack:sdg tackle:e tail:sdg tallow taper:sdg tarnish tassel:s teak temple:s ' +
  'tenon:s tent:s thatch thread:sdg throne:s tile:e timber:s tinder tinsel tint:sdg tongs tool:sdg tooth torch:x torus tower:sdg ' +
  'trace:e track:sdg tray:s tread:sg trestle trim:s trough:s trowel:s truss:x tube:s tuft:s tunnel:sdg turret:s tweed twine:e valve:s ' +
  'vane:s varnish vase:s vault:sdg velvet veneer:s vent:sdg vessel:s vial:s vise:s wafer:s wagon:s wall:sdg walnut:s wand:s warp:sdg ' +
  'watch:x waxen weave:s wedge:e weft weight:sdg weld:sdg well:s wheel:sdg whet whorl:s wick:s wicker willow:s winch:x window:s ' +
  'wire:e wood:s wooden wool work:sdg wrench:x yarn:s yoke:e zinc',

  // Nature, elements, weather, sea, sky & wildlife
  'acorn:s alder:s algae almond:s alpine amber animal:s antler:s apple:s arbor:s arctic ashen aspen:s aster:s atoll:s aurora ' +
  'autumn badger:s bamboo bank:sdg bark:sdg barley basin:s basalt bayou:s beach:x bean:s bear:sg beast:s beaver:s beech:x beetle:s ' +
  'berry birch:x bird:s bison blaze:e blight bliss bloom:sdg bluff:sdg boar:s bough:s boulder bramble branch:x breeze:s briar:s ' +
  'brine brook:s bush:x cactus cairn:s calf canary canopy canyon:s cape:s carp cavern:s cave:e chaff chasm:s cherry ' +
  'chick:s chime:e cinder:s citrus clam:s cliff:s cloud:sdg clover:s clove:s coal:s coast:sdg cobra:s comet:s condor:s cone:s coral:s ' +
  'corn cosmos cougar:s cove:s coyote:s crab:s crag:s creek:s cricket crop:s crow:sdg crumb:s current cypress daisy dale:s ' +
  'dawn:sdg deer delta:s desert:sdg dingo:s dirt dock:sdg dolphin dove:s down dragon:s drake:s drift:sdg drought duck:sdg dune:s ' +
  'dusk dust:sdg eagle:s earth eclipse eddy egret:s elder:s ember:s ermine estuary ether falcon:s fallow fang:s farm:sdg ' +
  'fauna fawn:sdg fern:s ferret:s field:sdg finch:x fire:e firth:s fish:x fjord:s flake:e flame:e flare:e flax flea:s fleece ' +
  'flock:sdg flood:sdg flora flower:sdg flume:s foal:s foam:sdg foggy foliage forest:s fossil:s fowl:s foxes frond:s frost:sdg froth ' +
  'fruit:s fungi furrow:s gale:s garden:sdg garlic garnet:s gecko:s geyser:s ginger glacier glade:s glen:s globe:s gloom glory ' +
  'gnat:s goat:s goose gorge:e grape:s grass:x gravel grotto ground:sdg grouse grove:s grub:s gull:s gully gust:sdg hail:sdg ' +
  'hare:s harvest haven:s hawk:sdg hazel haze:e heath:s heather hedge:e herb:s herd:sdg heron:s hill:s hive:s holly honey ' +
  'hoof:s horizon horn:s hornet:s horse:s hound:sdg humus husk:s hyena:s ibis iceberg icicle:s iguana:s indigo inlet:s insect:s ' +
  'island:s isle:s jackal:s jade jaguar:s jasper jungle:s juniper kelp kestrel knoll:s koala:s krill lagoon:s lake:s lamb:s ' +
  'land:sdg larch:x lark:s larva laurel:s lava lawn:s leaf leek:s lemon:s lemur:s lentil:s leopard lichen:s light:sr lilac:s ' +
  'lily limb:s lime:s linden lion:s lizard:s llama:s loam lobster locust:s lotus lunar lupine lynx magma magpie:s ' +
  'maize mammal:s mango mantis march:x mare:s marine marlin:s marmot:s marsh:x marten:s meadow:s melon:s mesa:s meteor:s mica ' +
  'midge:s millet mineral mink:s minnow:s mint:sdg mire:e mist:sdg mite:s mole:s monarch monkey:s moon:s moor:sdg moose morel:s ' +
  'moss:x moth:s mound:s mount:sdg mouse mulch mule:s mussel:s mustard myrtle narwhal nature nebula nectar needle:s nest:sdg ' +
  'nettle:s newt:s night:s nimbus north nutmeg oasis oats ocean:s ocelot:s olive:s onion:s onyx orbit:sdg orchard orchid:s ' +
  'oriole:s osprey:s otter:s owl:s oyster:s ozone palm:s panda:s pansy panther papaya:s parrot:s parsley pasture path:s peach:x ' +
  'peak:sdg peanut:s pear:s peat pebble:s pecan:s pelican penguin peony pepper:sdg perch:x petal:s petrel:s phlox pigeon:s pike:s ' +
  'plain:sry planet:s plant:sdg plateau plover:s plum:s plume:s pod:s polar pollen pond:s pony poplar:s poppy possum:s prairie ' +
  'prawn:s prey:sdg prune:e puffin:s pulsar:s puma:s quail:s quake:e quarry quasar:s quince rabbit:s radish rain:sdg ranch:x range:e ' +
  'raptor:s raven:s ravine:s reef:s rhino:s rice rill:s rime rind:s ripple:e river:s roach:x road:s robin:s rock:sdg rodent:s ' +
  'root:sdg rose:s rowan:s rush:x sable saffron sage:s salmon salt:sdg sand:sdg sapling savanna scarab:s scent:sdg scree scrub ' +
  'seaweed sedge seed:sdg sequoia serpent shade:e shadow:sdg shark:s sheep shoal:s shore:e shrew:s shrike:s shrimp shrub:s sierra ' +
  'silt skunk:s skyline sleet slope:e sloth:s slug:s smog smoke:e snail:s snake:e snipe:e snow:sdg soil:sdg solar sorrel ' +
  'sound:sdg south sparrow spawn:sdg spider:s spore:s sprig:s sprout:sdg squall:s squid stag:s stamen:s star:s steam:sdg steed:s steppe:s ' +
  'stoat:s stork:s storm:sdg strait:s stream:sdg stubble sumac summer:s summit:s sunbeam sunlit sunrise sunset:s surf:sdg surge:e swallow ' +
  'swamp:sdg swan:s swarm:sdg swell:sdg swift:sry taiga talon:s tangle:e tapir:s tarn:s tempest tern:s terrace terrain thaw:sdg thicket ' +
  'thistle thorn:s thrush thunder thyme tide:s tiger:s toad:s tomato topaz torrent toucan:s trail:sdg tree:s trench:x tropic:s ' +
  'trout truffle trunk:s tsunami tuber:s tulip:s tuna tundra turf turkey:s turnip:s turtle:s twig:s twilight umber upland:s ' +
  'urchin:s vale:s valley:s vapor:s venom verdant verge:e vine:s violet:s viper:s vixen:s volcano vole:s vortex vulture walrus ' +
  'warbler wasp:s water:sdg wave:e weasel:s weather weed:sdg weir:s west whale:s wheat whirl:sdg wind:sg wing:sdg winter:s wisp:s ' +
  'wolf wombat:s worm:sdg wren:s yarrow yeast yucca zebra:s zenith zephyr:s',

  // Everyday verbs, nouns & adjectives (A–L, compact high-frequency set)
  'abbey:s abide:e able:r about above abroad absent absorb:dg accent:s accept:dg access accord:s account accuse:e ache:e acid:s ' +
  'acre:s across act:sdg action:s active actor:s actual:y acute:ry adage:s adapt:dg add:sdg addict:s address adept:s adhere:e adjust:dg ' +
  'admire:e admit:s adopt:dg adore:e adorn:dg adult:s advance advent adverb:s adverse advice advise:e affair:s affect:dg affirm affix:x ' +
  'afford afraid afresh after again against agate:s age:e aged agency agenda:s agent:s agile aglow agony agree:d ahead aid:sdg ' +
  'aide:s ail:sdg aim:sdg air:sdg airway:s airy aisle:s ajar akin alarm:sdg album:s alcove:s alert:sdgy alias alibi:s alien:s ' +
  'align:dg alike alive allay:dg allege:e alley:s allied allot allow:sdg alloy:s allure:e ally almanac almost aloft alone along ' +
  'aloof aloud alpha already also altar:s alter:sdg alto:s always amass:dg amateur amaze:e ambient amble:e ambush amend:sdg amid ' +
  'amidst amiss amity ammo amnesty among amongst amount:sdg ample:r amply amulet:s amuse:e analog anchor:sdg ancient anew angel:s ' +
  'anger:sdg angle:e angst angry anguish ankle:s annex:x annoy:sdg annual:s annul anode:s anoint another answer:sdg anthem:s antic:s ' +
  'apathy apex apiece apology appall apparel appeal:sdg appear:dg appease append apply appoint approve apricot april apron:s apt:ry ' +
  'aqua aquatic arable arbiter arcade:s arcane archer:s archive ardent ardor area:s arena:s argue:e aria:s arid arise:s arisen ' +
  'arm:sdg armada:s armful armor:sdg armory army aroma:s arose around arouse:e arrange array:sdg arrest:sdg arrival arrive:e arrow:s ' +
  'arsenal arson art:s artery artful article artisan artist:s ascend:dg ascent:s ascribe ashamed ashore aside:s ask:sdg askew ' +
  'asleep aspect:s asphalt aspire:e assail:dg assault assent assert:dg assess asset:s assign:dg assist:dg assort assume:e assure:e ' +
  'astern astir astound astral astray astride astute asunder asylum:s atlas atom:s atomic atone:e atop atrium attach attack:sdg ' +
  'attain:dg attempt attend:dg attest attic:s attire:e attune:e auburn auction audio audit:sdg augment august aunt:s aura:s aural ' +
  'austere author:s auto:s avail:sdg avarice avatar:s avenge:e avenue:s aver average averse avert:dg avian aviary avid:y avoid:sdg ' +
  'avow:sdg await:sdg awake:s awaken:dg award:sdg aware awash away awe:d awesome awful:y awhile awkward awl:s awning:s awoke awoken ' +
  'awry axial axiom:s axis azure ' +
  'babble:e baby back:sdg backup:s bacon badge:s badly baffle:e bagel:s baggage baggy bail:sdg bait:sdg bake:e baker:s bakery ' +
  'balance balcony bald:ry bale:e baleful balk:sdg ball:sdg ballad:s ballast ballet:s balloon ballot:s balm:s balmy ban:s banal ' +
  'banana:s band:sdg bandage bandit:s bane bang:sdg bangle:s banish:dg banjo:s banner:s banquet banter baptism barb:sdg barber:s bard:s ' +
  'bare:ery barely bargain barge:e barn:s baron:s baroque barrel:s barren barrier barrow:s barter:dg basal base:ery bash:x bashful ' +
  'basic:s basil bask:sdg basket:s bass:x bastion batch:x bath:s bathe:e baton:s batter:sdg battery battle:e bauble:s bawl:sdg bay:sdg ' +
  'bazaar:s beacon:s bead:sdg beak:s beaker:s beard:s bearer:s beat:sg beaten beater:s beauty became because beckon:dg become:s bedding ' +
  'bedlam bedrock bedroom beef beefy beehive beeline been beep:sdg beer:s beeswax beet:s befall befell befit:s before began beget:s ' +
  'beggar:s begin:s begun behalf behave:e beheld behind behold beige being:s belay:sdg belch:x belfry belie:s belief:s believe bell:sdg ' +
  'bellow:sdg belly belong:dg beloved below belt:sdg bemoan bend:sg beneath benefit benign bent bequest berate:e bereave bereft beret:s ' +
  'berth:sdg beseech beset:s beside:s besiege best:sdg bestow:dg betray:dg better:sdg between bevy beware beyond bezel:s bias:dg bible:s ' +
  'bicker:dg bicycle bidder:s bide:e big:r bigot:s bike:e biker:s bile bill:sdg billet:s billow:sdg binary bind:sg binder:s binge:e ' +
  'bingo biopsy birth:s biscuit bisect:dg bishop:s bistro:s bite:s biter:s bitten bitter:y bizarre blab:s black:sry blacken bladder ' +
  'blame:e blanch:dg bland:ry blank:sry blanket blare:e blast:sdg blatant bleach:dg bleak:ry bleary bleat:sdg bleed:sg blemish blend:sdg ' +
  'bless:dg blew blimp:s blind:sdgry blink:sdg blip:s blister blithe:y blitz bloat:sdg blob:s block:sdg blond:sr blonde:s blood bloody ' +
  'blot:s blotch:x blouse:s blow:sg blower:s blown blue:sr blunt:sdgry blur:s blurb:s blurry blurt:sdg blush:x boast:sdg boat:sdg ' +
  'bobbin:s bobble:e bode:e bodice:s bodily body bogey:s boggle:e boggy bogus boil:sdg boiler:s bold:ry bolero:s bolster bomb:sdg ' +
  'bonanza bond:sdg bondage bone:e bonfire bonnet:s bonny bonus:x bony book:sdg bookish booklet boom:sdg boon:s boor:s boost:sdg ' +
  'booster boot:sdg booth:s booty booze border:sdg bore:e boredom borer:s born borne borough borrow:dg bosom:s boss:x bossy botany ' +
  'botch:x both bother:sdg bottle:e bottom:s bought bounce:e bouncy bound:sdg bounty bouquet bout:s bovine bow:sdg bowel:s bower:s ' +
  'bowl:sdg bowler:s box:x boxcar:s boxer:s boycott boyhood boyish bracket brag braid:sdg brain:s brainy brake:e bran brand:sdg brandy ' +
  'brash:ry bravado brave:ery bravery bravo brawl:sdg brawn brawny bray:sdg brazen brazier breach:x bread:s breadth break:sg breaker ' +
  'breast:s breath:s breathe bred breed:sg breeder breezy brevity brew:sdg brewer:s brewery bribe:e bribery bridal bride:s bridle:e ' +
  'brief:sdgry brig:s brigade bright:ry brim:s briny bring:g brink:s brisk:ry brisket bristle brittle broach:dg broad:ry broaden brocade ' +
  'broil:sdg broiler broke broken broker:s bronco:s brooch:x brood:sdg broom:s broth:s brother brought brow:s brown:sdgr browse:e ' +
  'bruise:e brunch brunet brunt brusque brutal brute:s brutish bubble:e bubbly buck:sdg bucket:s buckle:e buddy budge:e budget:sdg ' +
  'buff:sdg buffalo buffer:s buffet:s buggy bugle:e bugler:s build:sg builder built bulb:s bulbous bulge:e bulk bulky bull:s bulldog ' +
  'bullet:s bullion bully bulwark bumble:e bump:sdg bumper:s bumpy bunch:x bundle:e bungle:e bunk:sdg bunker:s bunny bunting buoy:sdg ' +
  'buoyant burden:sdg bureau:s burger:s burglar burial:s burlap burly burn:sdg burner:s burnish burp:sdg burro:s burrow:sdg burst:sg ' +
  'bury bushel:s bushy busily bust:sdg bustle:e busy butcher butler:s butt:sdg butter:sdg buttery button:sdg buyer:s buzz:x buzzard ' +
  'buzzer:s bygone:s bylaw:s bypass byway:s ' +
  'cabal:s cabana:s cabaret cabbage cabinet cacao cache:e cachet cackle:e cadence cadet:s cadre:s cafe:s cage:e cagey cajole:e cake:e ' +
  'caliber calico call:sdg caller:s calling callous callow calm:sdgry calorie camel:s cameo:s camera:s camp:sdg camper:s camphor campus ' +
  'canal:s cancel:dg cancer candid:y candle:s candor candy cane:e canine:s canister canker cannon:s cannot canoe:s canon:s cant:s canteen ' +
  'canter:sdg canto:s canvas caper:sdg capital capitol caprice capsize capsule captain caption captive captor:s capture carafe:s caramel ' +
  'carat:s caravan caraway carbon carcass card:sdg cardiac care:e career:s careful caress caret:s cargo caribou carol:sdg carom:sdg ' +
  'carouse carpet:sdg carport carrot:s carry cart:sdg cartel:s carter:s carton:s cartoon carver:s cascade case:e cash:x cashew:s cashier ' +
  'casing:s casino:s cask:s casket:s caste:s caster:s castle:s castor casual:y catalog catch:x catcher catchy cater:sdg catfish cathode ' +
  'catnap:s catnip cattle catwalk caucus caught caulk:dg causal cause:e caution cavalry caveat:s caviar cavity cavort:dg cayenne cease:e ' +
  'cede:e ceiling celery cell:s cellar:s cellist cello:s cement:sdg censor:sdg censure census cent:s centaur center:sdg central century ' +
  'ceramic cereal:s certain certify chafe:e chagrin chair:sdg chaise:s chalet:s chalice chamber chamois champ:sdg chance:e chancel ' +
  'change:e channel chant:sdg chaos chaotic chap:s chapel:s chapter char:s charade charge:e charger chariot charity charm:sdg charmer ' +
  'chart:sdg charter chary chase:e chaser:s chassis chaste:y chasten chat:s chateau chatter chatty cheap:ry cheapen cheat:sdg cheater ' +
  'check:sdg checker checkup cheddar cheek:s cheeky cheep:sdg cheer:sdg cheery cheese:s cheesy cheetah chef:s chemist cheque:s cherish ' +
  'cherub:s chess chest:s chevron chew:sdg chewy chic chide:e chief:sy chiffon child chili chill:sdgr chilly chimera chimney chimp:s ' +
  'chin:s china chink:s chino:s chintz chip:s chipper chirp:sdg chirpy chive:s chock:s choice:sr choir:s choke:e choker:s chomp:sdg ' +
  'choose:s chop:s chopper choppy choral chorale chord:s chore:s chortle chorus chose chosen chow:s chowder chrome chronic chubby ' +
  'chuck:sdg chuckle chug:s chum:s chummy chump:s chunk:s chunky church:x churn:sdg chute:s chutney cicada:s cider:s cigar:s cinch:x ' +
  'cinema:s cipher:s circa circle:e circuit circus cirque cirrus cistern citadel cite:e citizen citron city civic:s civil:y clack:sdg ' +
  'clad claim:sdg clamber clammy clamor:sdg clan:s clang:sdg clank:sdg clap:s clapper claret clarify clarity clash:x class:x classic ' +
  'classy clatter clause:s claw:sdg clean:sdgry cleaner cleanse clear:sdgry cleave:e clef:s cleft:s clench:dg clergy cleric:s clerk:s ' +
  'clever:ry cliche:s click:sdg client:s climate climax climb:sdg climber clime:s clinch:dg cling:g clinic:s clink:sdg clinker clip:s ' +
  'clipper clique:s cloak:sdg clobber clod:s clog:s clone:e clop:s close:ery closet:s closure clot:s cloth:s clothe:e clout:sdg clown:sdg ' +
  'cloy:dg club:s cluck:sdg clue:s clump:sdg clumsy clung clunk:sdg clunky cluster clutch:x clutter coach:x coarse:ry coaster coat:sdg ' +
  'coating coax:dg cobalt cobble:e cobbler cobweb:s cockpit cocoa coconut cocoon:s coddle:e code:e coder:s codex codify coerce:e ' +
  'coffee:s coffer:s coffin:s cogent cognac cohere:e cohort:s coin:sdg coinage coke cola:s cold:sry collage collar:s collate collect ' +
  'college collide collie:s colon:s colonel colony color:sdg colt:s column:s coma:s comb:sdg combat:sdg combine combo:s come:s comedy ' +
  'comely comfort comic:s coming:s comma:s command commend comment commit common:sry commune commute compact company compare compass ' +
  'compel compete compile complex comply compose compost compute comrade concave conceal concede conceit concept concern concert ' +
  'conch concise concoct concord concur condemn condone conduct conduit confer confess confide confine confirm conform confuse confute ' +
  'congeal congest conic:s conifer conjure connect connive connote conquer consent consign consist console consort consul:s consult ' +
  'consume contact contain contend content contest context contort contour control convene convent convert convex convey:dg convict ' +
  'convoke convoy:s cook:sdg cooker:s cookery cookie:s cool:sdgry coolant cooler:s coop:sdg cooper:s cope:e copier:s copious copse:s ' +
  'copy cordial cordon:s core:e corgi:s cornea:s corner:sdg cornet:s cornice corny corona:s coroner coronet corps corpse:s corpus ' +
  'corral:s correct corrode corrupt corsage corsair corset:s cortex cosine:s cosmic cost:sg costly costume cosy cottage cotton couch:x ' +
  'cough:sdg could council counsel count:sdg counter country county coup:s coupe:s couple:e couplet coupon:s courage courier course:e ' +
  'court:sdg cousin:s couture coven:s cover:sdg covert:y covet:dg covey:s coward:s cowboy:s cower:sdg cowhand cowhide cowl:s coyly cozy ' +
  'crack:sdg cracker crackle cradle:e crafty cram:s cramp:sdg cranium crank:sdg cranky cranny crash:x crass:r crater:s cravat:s crave:e ' +
  'craven crawl:sdg crawler crayon:s craze:e crazy creak:sdg creaky cream:sdg creamy crease:e create:e creator credit:sdg credo:s creed:s ' +
  'creep:sg creeper creepy cremate creole crepe:s crept cress crevice crew:s crib:s crick:s crier:s crime:s crimp:sdg crimson cringe:e ' +
  'crinkle cripple crisis crisp:sdgry crispy critic:s critter croak:sdg crochet crock:s crocus croft:s crone:s crony crook:sdg croon:sdg ' +
  'crooner croquet cross:x crouch:x crouton crowd:sdg crowbar crucial crude:ry cruel:y cruet:s cruise:e cruiser crumble crumpet crumple ' +
  'crunch:x crunchy crusade crush:x crusher crust:s crusty crutch:x crux crypt:s cryptic crystal cubby cube:e cubic cubicle cubism ' +
  'cuckoo:s cuddle:e cuddly cudgel:s cuff:sdg cuisine cull:sdg culprit cult:s culture culvert cumulus cunning cupcake cupid cupola:s ' +
  'curable curate:e curator curb:sdg curd:s curdle:e cure:e curfew:s curio:s curious curl:sdg curler:s curlew:s curly currant curry ' +
  'curse:e cursive cursor:s cursory curt:ry curtail curtain curtsy cushion cusp:s custard custody custom:s cute:ry cuticle cutlass ' +
  'cutler:s cutlery cutlet:s cutoff:s cutout:s cutter:s cutting cyan cyborg:s cycle:e cyclic cyclist cyclone cygnet:s cymbal:s cynic:s ' +
  'cynical cyst:s czar:s ' +
  'dabble:e dagger:s daily dainty dairy dais damage:e damask dame:s damp:sry dampen:dg damsel:s dance:e dancer:s dandy danger:s ' +
  'dangle:e dank:r dapper dapple:e dare:e daring dark:ry darken:dg darling darn:sdg dart:sdg dash:x data date:e datum daub:sdg ' +
  'daunt:dg dawdle:e daytime daze:e dazzle:e deacon:s dead:r deaden:dg deadly deaf:r deafen:dg deal:sg dealer:s dealing dean:s dear:ry ' +
  'dearth death:s debar debark debase:e debate:e debit:sdg debris debt:s debtor:s debug debunk:dg debut:sdg decade:s decaf decal:s ' +
  'decamp decant:dg decay:sdg deceit deceive decent:y decide:e decimal declare decline decode:e decor decorum decoy:sdg decree:s decry ' +
  'deduce:e deduct:dg deed:s deem:sdg deep:ry deepen:dg deface:e defame:e default defeat:sdg defect:s defend:dg defense defer defiant ' +
  'deficit defile:e define:e deflect deform:dg defraud defray:dg defrost deft:ry defunct defuse:e defy degrade degree:s deify deign:dg ' +
  'deity deject:dg delay:sdg delete:e deli:s delight deliver delude:e deluge:e deluxe delve:e demand:sdg demean:dg demise demo:s demon:s ' +
  'demote:e demur demure denial:s denim:s denizen denote:e dense:ry density dent:sdg dental dentist denture denude:e deny depart:dg ' +
  'depend:dg depict:dg deplete deplore deploy:dg deport:dg depose:e deposit depot:s deprive depth:s depute:e deputy derail:dg derange ' +
  'derby deride:e derive:e dermal derrick descend descent deserve design:sdg desire:e desk:s despair despise despite despot:s dessert ' +
  'destine destiny destroy detach:dg detail:sdg detain:dg detect:dg deter detest:dg detour:s detract deuce:s devalue develop deviant ' +
  'deviate device:s devil:s devious devise:e devoid devolve devote:e devotee devour:dg devout:y dewy dharma dial:sdg dialect dialog:s ' +
  'diamond diaper:s diary dibs dice:e dicey dictate diction dictum diesel:s diet:sdg dietary differ:dg diffuse digest:sdg digger:s ' +
  'digit:s digital dignify dignity digress dike:s dilate:e dilemma dilute:e dime:s dimly dimmer:s dimple:s dimwit:s dine:e diner:s ' +
  'dinette ding:sdg dinghy dingy dining dinky dinner:s dint diode:s diorama dioxide diploma dipper:s dire:r direct:sdgy dirge:s dirk:s ' +
  'dirty disable disarm:dg disavow disband disc:s discard discern disco:s discord discuss disdain disease dish:x dislike dismal:y ' +
  'dismay:dg dismiss disobey disown:dg dispel display dispose dispute disrupt dissect dissent distant distill distort disturb disuse ' +
  'ditch:x dither:dg ditto:s ditty diurnal diva:s divan:s dive:e diver:s diverge diverse divert:dg divest:dg divide:e divine:ey diving ' +
  'divisor divorce divot:s divulge divvy dizzy doable docent:s docile docket:s doctor:sdg dodge:e dodger:s dodo:s doer:s doff:dg ' +
  'dogged:y doggy dogma:s doily doing:s dole:e doleful doll:s dollar:s dollop:s dolly dolmen:s dolt:s domain:s dome:s domino donate:e ' +
  'done dongle:s donkey:s donor:s donut:s doodle:e doom:sdg door:s doorway dope:e dopey dorm:s dormant dormer:s dorsal dosage:s dose:e ' +
  'dossier dotage dote:e doting dotty double:e doublet doubly doubt:sdg dough:s doughty doughy dour:r douse:e dovetail dowager dowdy ' +
  'dower:s downer:s downy dowry dowse:e doze:e dozen:s drab:r drag:s dragnet dragoon drain:sdg drama:s drank drape:e draper:s drapery ' +
  'drastic draught draw:sg drawer:s drawing drawl:sdg drawn dread:sdg dream:sdg dreamer dreamy dreary dredge:e dregs drench:dg dress:x ' +
  'dresser dressy drew dribble dried drier:s drifter drink:sg drinker drip:s drive:s drivel driven driver:s drizzle droll:r drone:e ' +
  'drool:sdg droop:sdg droopy drop:s droplet dropout dropper dross drove:s drover:s drown:sdg drowse:e drowsy drudge:e drug:s druid:s ' +
  'drum:s drummer drunk:sr drunken dryad:s dryer:s dryly dual dubious ducat:s duchess duchy duct:s ductile dude:s duel:sdg duelist ' +
  'duet:s duffel duffer:s dugout:s duke:s dukedom dulcet dull:sdgry dullard duly dumb:ry dummy dump:sdg dumper:s dumpy dunce:s dungeon ' +
  'dunk:sdg duplex durable duress during dusky duster:s dustpan dusty dutiful duty duvet:s dwarf:s dwell:sdg dweller dwelt dwindle ' +
  'dyer:s dying dynamic dynamo:s dynasty ' +
  'eager:ry earache earbud:s eardrum earful:s earl:s early earmark earmuff earn:sdg earner:s earnest earplug earring earshot earthen ' +
  'earthly earthy earwig:s ease:e easel:s easily east eastern easy eatable eaten eater:s eatery eating eave:s echo:x ecology economy ' +
  'ecstasy edible:s edict:s edifice edify edit:sdg edition editor:s educate eerie eerily efface:e effect:sdg effigy effort:s egghead ' +
  'eggnog egoism egoist:s egress eight:s eighth:s eighty either eject:dg elapse:e elastic elate:e elation elbow:sdg eldest elect:sdg ' +
  'elector elegy element elevate eleven:s elfin elfish elicit:dg elide:e elision elite:s elixir:s ellipse elope:e else elude:e elusive ' +
  'elven elves email:sdg emanate embalm:dg embargo embark:dg embed emblem:s embody emboss:dg embrace embroil embryo:s emend:dg emerald ' +
  'emerge:e emery emigre:s eminent emir:s emirate emit emote:e emotion empathy emperor empire:s employ:dg empower empress empty emulate ' +
  'enable:e enact:dg enamor encamp:dg encase:e enchant enclave enclose encode:e encore:s encrust end:sdg endear:dg endemic ending:s ' +
  'endive:s endless endorse endow:dg endure:e enemy energy enfold:dg enforce engage:e engine:s engrave engross engulf:dg enhance enigma:s ' +
  'enjoin:dg enjoy:sdg enlarge enlist:dg enliven enmesh:dg enmity ennoble ennui enough enquire enquiry enrage:e enrapt enrich:dg enroll:dg ' +
  'ensign:s enslave ensnare ensue:e ensure:e entail:sdg enter:sdg entice:e entire:y entity entomb:dg entrant entrap entreat entree:s ' +
  'entropy entrust entry entwine envelop envious environ envoy:s envy enzyme:s eon:s epic:s epicure epigram epilog:s episode epistle ' +
  'epitaph epithet epitome epoch:s equal:sy equate:e equator equine:s equinox equip equity erase:e eraser:s erasure erect:sdgy ergo ' +
  'erode:e erosion err:sdg errand:s errant erratic error:s erudite erupt:dg escape:e escapee eschew:dg escort:sdg escrow espouse espy ' +
  'esquire essay:sdg essence estate:s esteem:sdg etching eternal ethane ethanol ethic:s ethical ethnic:s ethos etude:s eulogy euphony ' +
  'eureka evade:e evasion evasive even:sdgry evening event:s ever every evict:dg evident evil:sy evince:e evoke:e evolve:e exact:sdgy ' +
  'exalt:dg exam:s examine example exceed:dg excel except:dg excerpt excess excise:e excite:e exclaim exclude excuse:e exec:s execute ' +
  'exempt:dg exert:dg exhale:e exhaust exhibit exhort:dg exhume:e exigent exile:e exist:sdg exit:sdg exodus exotic:s expand:dg expanse ' +
  'expect:dg expel expend:dg expense expert:sy expire:e explain explode exploit explore export:sdg expose:e expound express expunge extant ' +
  'extend:dg extent:s extinct extol extort:dg extra:s extract extreme extrude exude:e exult:dg eyeball eyebrow eyelash eyelet:s eyelid:s ' +
  'fable:s fabric:s facade:s face:e facial:s facile fact:s faction factor:sdg factory factual faculty fade:e fail:sdg failure faint:sdgry ' +
  'fair:sry fairway fairy faith:s fake:e faker:s fall:sg fallacy fallen false:ry falsify falter:dg fame:d family famine:s famish:dg ' +
  'famous:y fanatic fancy fanfare fantasy farce:s fare:e farmer:s farther fashion fast:sdgry fasten:dg fatal:y fate:d fateful father:sdg ' +
  'fathom:sdg fatigue fatten:dg fatty faucet:s fault:sdg faulty faun:s favor:sdg fealty fear:sdg fearful feast:sdg feat:s feather feature ' +
  'federal fedora:s feeble:r feed:sg feeder:s feeding feel:sg feeler:s feeling feet feign:dg feint:sdg feline:s fell:sdg fellow:s ' +
  'felon:s felony felt female:s femur:s fence:e fencer:s fend:dg fender:s fennel feral ferment ferry fertile fervent fervor fester:dg ' +
  'festive festoon fetch:x fete:e fetid fetish fetter:sdg feud:sdg feudal fever:s fewer fiance:s fiasco:s fiat:s fibrous fickle fiction ' +
  'fiddle:e fiddler fidget:sdg fief:s fiend:s fierce:ry fiery fiesta:s fife:s fifteen fifth:s fifty fight:sg fighter figment figure:e ' +
  'filbert filch:dg filet:s filial filigree filing:s fill:sdg filler:s fillet:s filling filly film:sdg filmy filter:sdg filth filthy ' +
  'final:sy finale:s finance find:sg finder:s finding fine:ery finery finesse finger:sdg finial:s finicky finish:x finite fiord:s ' +
  'firearm firebox firefly fireman firm:sdgry first:sy fiscal fisher:s fishery fishy fission fissure fist:s fistful fitful fitness ' +
  'fitted fitter:s fitting five:s fixate:e fixture fizz:x fizzle:e fizzy flabby flag:s flagon:s flail:sdg flair flak flaky flaming ' +
  'flank:sdg flannel flap:s flapper flash:x flashy flask:s flat:sry flatten flatter flaunt:dg flavor:sdg flaw:sdg flay:sdg fleck:sdg fled ' +
  'fledge:e flee:sg fleecy fleet:sr flesh fleshy flew flex:dg flick:sdg flicker flier:s flight:s flighty flimsy flinch:dg fling:g flinty ' +
  'flip:s flipper flirt:sdg flit:s float:sdg floater floe:s flog flop:s floppy floral florid florin:s florist floss:x flotsam flounce ' +
  'flour:sdg flout:dg flow:sdg flowery flown flub:s flue:s fluent:y fluff:sdg fluffy fluid:s fluke:s fluky flummox flung flunk:dg flunky ' +
  'flurry flush:x fluster flute:s flutist flutter flux flyby:s flyer:s flying flyway:s foamy focal focus:x fodder fogey:s foghorn ' +
  'foible:s foil:sdg foist:dg fold:sdg folder:s folio:s folk:s folksy follow:sdg folly foment:dg fond:ry fondant fondle:e fondue:s ' +
  'font:s food:s fool:sdg foolish foot:sdg footage footing footman forage:e foray:s forbade forbear forbid force:e forceps ford:sdg ' +
  'fore forearm forego foreign foreman foresee forfeit forgave forger:s forgery forget:s forgive forgo forgot fork:sdg forlorn form:sdg ' +
  'formal:y format:sdg former:y formula forsake forsook fort:s forte:s forth fortify fortune forty forum:s forward foster:dg fought ' +
  'foul:sdgry found:sdg founder foundry fount:s four:s fourth:s foxhole foxtrot foxy foyer:s fracas fractal fragile frail:ry frailty ' +
  'framer:s franc:s frank:ry frantic fraud:s fraught fray:sdg frazzle freak:s freaky freckle free:sdgry freedom freeman freeway freeze:s ' +
  'freezer freight frenzy fresco fresh:ry freshen fretful friar:s fridge:s fried friend:s frieze:s frigate fright:s frigid frill:s frilly ' +
  'fringe:e frisk:sdg frisky fritter frizz frizzle frizzy frock:s frog:s frolic:s from front:sdg frontal frosty frothy frown:sdg froze ' +
  'frozen frugal:y fruity frumpy fryer:s fuchsia fuddle:e fudge:e fuel:sdg fugue:s fulcrum fulfill full:ry fuller fumble:e fume:e ' +
  'fund:sdg funeral fungal fungus funk funky funnel:sdg funny furious furl:sdg furlong furnace furnish furor furrier furry further ' +
  'furtive fury fuse:e fusion fuss:x fussy futile futon:s future:s fuzz fuzzy ' +
  'gabble:e gabby gadfly gadget:s gaff:s gaffe:s gaggle:s gaiety gaily gain:sdg gainful gainsay gait:s gaiter:s gala:s galaxy gall:sdg ' +
  'gallant galleon gallery galley:s gallon:s gallop:sdg gallows galore gambit:s gamble:e gambler gambol:sdg game:sry gamely gaming ' +
  'gamma gamut:s gander:s gang:s gangly gangway gantry gape:e garage:s garb:sdg garbage garble:e gargle:e garish garland garment ' +
  'garner:dg garnish garret:s garter:s gaseous gash:x gasket:s gasp:sdg gassy gastric gate:s gateway gather:dg gator:s gauche gaudy ' +
  'gaunt:r gauze gauzy gave gavel:s gawk:sdg gawky gazebo:s gaze:e gazelle gazer:s gazette gearbox geek:s geeky geese geezer:s geisha:s ' +
  'gelatin gender:s gene:s general generic genesis genetic genial:y genie:s genius genre:s gent:s genteel gentle:r gently gentry genuine ' +
  'genus geode:s geology gerbil:s germ:s germane gesture getaway getup:s ghastly gherkin ghetto:s ghost:s ghostly ghoul:s giant:s ' +
  'gibber:dg gibbon:s gibe:e giddy gift:sdg giggle:e giggly gilding gill:s gilt gimbal:s gimlet:s gimmick gingham ginseng giraffe gird:dg ' +
  'girder:s girdle:s girl:s girlish girth:s gist give:s given giver:s gizmo:s glacial glad:ry gladden glamor glamour glance:e gland:s ' +
  'glare:e glassy glazier gleeful glib:ry glide:e glider:s glimmer glimpse glisten glitter glitz glitzy gloat:sdg global:y globule gloomy ' +
  'glorify gloss:x glossy glove:e glow:sdg glower:dg glucose gluey glum:ry glut:s gluten glutton glyph:s gnarl:sdg gnash:dg gnaw:sdg ' +
  'gnome:s goad:sdg goal:s goalie:s goatee:s gobble:e gobbler goblet:s goblin:s godless godlike godly godsend goer:s goggle:e going:s ' +
  'golden golf:sdg golfer:s gondola gone goner:s gong:s good:s goodbye goodly goody goof:sdg goofy goon:s goop gopher:s gore:e gory ' +
  'gosh gosling gospel:s gossip:sdg gothic gotten goulash gourd:s gourmet gout govern:dg gown:s grab:s grabber grace:e grade:e grader:s ' +
  'graft:sdg grail gram:s grammar granary grand:ry grandma grandpa grange:s granny grant:sdg granule graph:sdg graphic grapple grasp:sdg ' +
  'grassy grater:s gratify grating gratis grave:sry graven gravity gravy gray:sr graze:e grease:e greasy great:ry greed greedy green:sr ' +
  'greet:sdg greeter gremlin grenade grew grey:sr grid:s griddle grief:s grieve:e griffin grill:sdg grille:s grim:ry grimace grime grimy ' +
  'grin:s grind:sg grinder grip:s gripe:e grisly grist gristle grit:s gritty grizzle grizzly groan:sdg grocer:s grocery groggy groin:s ' +
  'grommet groom:sdg groove:e groovy grope:e gross:ry grouch:x grouchy group:sdg grovel:dg grow:sg grower:s growl:sdg grown grownup ' +
  'growth:s grubby grudge:e gruel gruff:ry grumble grump:s grumpy grunge grunt:sdg guard:sdg guava:s guess:x guest:s guffaw:sdg guide:e ' +
  'guile guilt guilty guinea:s guise:s guitar:s gulch:x gulf:s gullet:s gulp:sdg gumbo gumdrop gummy gunboat gunfire gunk gunman ' +
  'gunner:s gunshot guppy gurgle:e gurney:s guru:s gush:x gusher:s gushy gusset:s gusto gusty gutsy gutter:s guzzle:e gymnast gypsum ' +
  'gyrate:e gyro:s ' +
  'habit:s habitat hack:sdg hacker:s hackle:s haddock haggard haggle:e haiku hair:s haircut hairpin hairy halberd halcyon hale:r half ' +
  'halfway halibut hallway halo:s halogen halt:sdg halter:s halve:e hamlet:s hammock hamper:sdg hamster hand:sdg handbag handful handler ' +
  'handout handset handy hang:sg hangar:s hanger:s hanging hangout hank:s hanker:dg hapless happen:dg happily happy harass:dg harbor:sdg ' +
  'hard:ry harden:dg hardhat hardy harem:s hark:dg harken:dg harm:sdg harmful harmony harness harp:sdg harpist harpoon harrow:dg harsh:ry ' +
  'hart:s hasp:s hassle:e haste hasten:dg hasty hatch:x hatchet hate:e hateful hater:s hatred hatter:s haughty haul:sdg hauler:s haunch:x ' +
  'haunt:sdg have havoc hawker:s hawser:s hayloft hayride haywire hazard:sdg hazy head:sdg header:s heading headset headway heady ' +
  'heal:sdg healer:s health healthy heap:sdg hear:sg hearer:s hearing hearken hearsay hearse:s heart:s hearten hearty heat:sdg heater:s ' +
  'heathen heave:e heaven:s heavily heavy heckle:e heckler hectare hectic heed:sdg heedful heel:sdg heft:dg hefty heifer:s height:s ' +
  'heinous heir:s heiress heist:s held helical helium helix hell:s hellish hello:s helm:s helmet:s help:sdg helper:s helpful helping ' +
  'hemline hemlock hemp hence henna herald:sdg herbal herder:s here hereby herein heresy heretic hermit:s hero:x heroic:s heroine ' +
  'heroism herring hers herself hertz hew:sdg hewn heyday:s hiatus hiccup:s hickory hidden hide:s hideout hideous hiding high:sry ' +
  'highway hijack:dg hike:e hiker:s hillock hilltop hilly hilt:s himself hind hinder:dg hint:sdg hippie:s hippo:s hire:e hiring hiss:x ' +
  'history hitch:x hither hitter:s hoard:sdg hoarder hoarse:ry hoary hoax:x hobble:e hobby hobnail hobnob hock:sdg hockey hold:sg ' +
  'holder:s holding holdout holdup:s hole:e holiday holler:sdg hollow:sdgr holster holy homage home:e homely homer:s hominy homonym ' +
  'hone:e honest:y honk:sdg honor:sdg hood:s hoodlum hookah:s hookup:s hoop:sdg hoopla hooray hoot:sdg hooves hope:e hopeful hopper:s ' +
  'horde:s hormone horrid horror:s hose:e hospice host:sdg hostage hostel:s hostess hostile hotbed:s hotcake hotdog:s hotel:s hotline ' +
  'hotly hotspot hour:s hourly house:e hovel:s hover:sdg however howl:sdg howler:s hubbub hubcap:s hubris huddle:e huff:sdg huffy ' +
  'huge:ry hula:s hulk:s hulking hull:sdg human:sy humane:y humble:ery humbug:s humdrum humid humidor hummer:s hummock humor:sdg hump:sdg ' +
  'hunch:x hundred hung hunger:sdg hungry hunk:s hunker:dg hunt:sdg hunter:s hurdle:e hurl:sdg hurrah hurray hurry hurt:sg hurtful ' +
  'hurtle:e husband hush:x husky hustle:e hustler hutch:x hybrid:s hydra:s hydrant hydrate hydro hygiene hymn:s hymnal:s hype:e hyper hyphen:s ' +
  'iambic ibex icebox icecap:s iceman icily icing:s icon:s iconic idea:s ideal:sy idiocy idiom:s idiot:s idiotic idle:ery idler:s idol:s ' +
  'idyll:s idyllic igloo:s igneous ignite:e ignoble ignore:e illegal illicit illness image:e imagery imagine imbibe:e imbue:e imitate ' +
  'immense immerse immune impact:sdg impair:dg impala:s impale:e impart:dg impasse impeach impede:e impel impend:dg imperil impetus ' +
  'impinge impish implant imply import:sdg impose:e impound impress imprint improve impugn:dg impulse impure impute:e inane:y inapt ' +
  'inborn incense inch:x incise:e incite:e incline include income:s incur indeed indent:sdg index:x indict:dg indoor:s induce:e induct:dg ' +
  'indulge inept:y inert inertia inexact infamy infant:s infect:dg infer inferno infest:dg infield infirm inflame inflate inflect inflict ' +
  'inflow:s influx info inform:dg infuse:e ingest:dg ingrain ingress inhabit inhale:e inherit inhibit inhuman initial inject:dg injure:e ' +
  'injury inkblot inkling inkwell inky inlaid inland inlaw:s inmate:s inmost innate:y inner inning:s inquest inquire inquiry inroad:s ' +
  'insane:y inseam:s insert:sdg inset:s inside:s insider insight insipid insist:dg insole:s inspect inspire install instant instead ' +
  'instep:s instill insult:sdg insure:e insurer intact intake:s integer intend:dg intense intent:s inter interim intern:sdg intone:e ' +
  'intro:s intrude intuit:dg inure:e invade:e invader invalid invent:dg inverse invert:dg invest:dg invite:e invitee invoice invoke:e ' +
  'involve inward:s iodine ionic iota:s irate:y iris:x irk:sdg irksome ironic ironing irony isolate isomer:s isotope issue:e isthmus ' +
  'italic:s itch:x itchy item:s itemize iterate itself ' +
  'jabber:dg jack:sdg jackdaw jacket:s jackpot jaded jagged jail:sdg jailer:s jalopy jammer:s jangle:e janitor jargon jarring jasmine ' +
  'jaunt:s jaunty javelin jawbone jaywalk jazz jazzy jealous jean:s jeep:s jeer:sdg jell:sdg jelly jerk:sdg jerkin:s jerky jersey:s ' +
  'jest:sdg jester:s jetlag jetsam jetty jeweler jewelry jib:s jibe:e jiffy jiggle:e jiggly jigsaw:s jilt:sdg jingle:e jinx:x jitter:s ' +
  'jittery jive:e jobless jockey:s jocular jocund jogger:s joggle:e joiner:s joinery jointly joke:e joker:s jolly jolt:sdg jonquil ' +
  'josh:dg jostle:e joule:s journal journey joust:sdg jovial:y jowl:s joyful:y joyless joyous joyride jubilee judge:e judo juggle:e ' +
  'juggler jugular juice:s juicer:s juicy jukebox julep:s jumble:e jumbo:s jump:sdg jumper:s jumpy june junior:s junk:sdg junket:s ' +
  'junkie:s junky junta:s jurist:s juror:s jury just:ry justice justify jute ' +
  'kabob:s kabuki kaftan:s kaiser:s kale kaolin kappa kaput karat:s karate karma karmic kart:s kayak:sdg kazoo:s kebab:s keen:sry ' +
  'keep:sg keeper:s keeping kelvin kempt kennel:s kept keratin kerb:s kerf:s kernel:s ketch:x ketchup ketone:s kettle:s keycard keyed ' +
  'keyhole keynote keypad:s keyway:s khaki:s khan:s kibble:s kibitz kick:sdg kicker:s kickoff kiddie:s kiddo:s kidnap kidney:s kill:sdg ' +
  'killer:s killjoy kilo:s kilt:s kimono:s kind:sry kindle:e kindly kindred kinetic kinfolk king:s kingdom kingly kingpin kink:s kinky ' +
  'kinship kinsman kiosk:s kipper:s kirtle:s kismet kiss:x kisser:s kitchen kite:s kith kitsch kitten:s kitty kiwi:s klaxon:s klutz:x ' +
  'klutzy knack:s knave:s knead:sdg knee:s kneecap kneel:sdg knell:sdg knelt knew knifed knight:sdg knit:s knitter knives knobby ' +
  'knock:sdg knocker knotty know:sg knowing known knuckle kooky kosher kraken krypton kudos kudzu ' +
  'label:sdg labor:sdg laborer lack:sdg lackey:s laconic lacquer lactic lactose lacy ladder:s lade:e laden lady ladybug lager:s laggard ' +
  'laid lain lair:s laird:s laity lambda lambent lame:ery lament:sdg lampoon lancer:s lancet:s lander:s landing lane:s languid languor ' +
  'lank:r lanky lanolin lanyard lapdog:s lapel:s lapis lapse:e laptop:s larceny lard:sdg larder:s large:ry largess largo lariat:s ' +
  'larynx lasagna laser:s lash:x lass:x lassie:s lasso:s last:sdgy late:ry lately latent lateral latex lath:s lather:sdg latin latter:y ' +
  'lattice laud:sdg laugh:sdg launch:x launder laundry lave:e lavish:y lawful:y lawless lawman lawsuit lawyer:s lax:ry laxity layer:sdg ' +
  'layman layoff:s layout:s layover laze:e lazily lazy leach:dg leaden leader:s leading leafy league:s leak:sdg leakage leaky lean:sdgr ' +
  'leap:sdg learn:sdg learned learner lease:e leash:x least leather leave:s leaven:dg lectern lector:s lecture ledger:s leech:x leer:sdg ' +
  'leery leeward leeway left:s leftist lefty legacy legal:y legate:s legato legend:s legging leggy legible legion:s legume:s leisure ' +
  'lemma:s lemming lemony lend:sg lender:s length:s lengthy lenient lent lento lesion:s less lessee:s lessen:dg lesser lesson:s lessor:s ' +
  'lest letdown lethal:y letter:sdg lettuce letup:s levee:s level:sdg leveler levity levy lexical lexicon liable liaison liar:s ' +
  'libel:sdg liberal liberty library lice license licit lick:sdg licking lied liege:s lien:s lieu life lifer:s lift:sdg lifter:s ' +
  'liftoff lighten lighter lightly lignite like:e likely liken:dg liking lilt:sdg limber limbo limit:sdg limo:s limp:sdgry limpet:s ' +
  'limpid line:e lineage lineal linear lineman liner:s lineup:s linger:dg lingo lingual lining:s linkage linseed lint lioness lipid:s ' +
  'liquefy liqueur liquid:s liquor:s lira lisp:sdg lissome list:sdg listen:dg listing litany liter:s literal lithe:r lithium litmus ' +
  'litre:s litter:sdg little:r liturgy livable live:e lively liven:dg liver:s livery livid living:s load:sdg loader:s loading loamy ' +
  'loan:sdg loaner:s loath loathe:e loaves lobby lobe:s lobed local:sy locale:s locate:e loch:s loci lockbox locker:s locket:s lockjaw ' +
  'lockout lockup:s locus lode:s lodge:e lodger:s lodging lofty logger:s logging loggia:s logic logical logjam:s logo:s loin:s loiter:dg ' +
  'loll:sdg lone:r lonely loner:s long:sdgr longbow longing longish look:sdg looker:s lookout loony loopy loose:ery loosen:dg loot:sdg ' +
  'looter:s lope:e lord:sdg lordly lore lorn lorry lose:s loser:s losing loss:x lost lotion:s lottery lotto loud:ry lounge:e lounger ' +
  'loupe:s louse:s lousy lout:s loutish louver:s lovable love:e lovely lover:s loving:y low:sry lowborn lowbrow lowdown lower:sdg ' +
  'lowland lowly loyal:y loyalty lozenge luau:s lube:e lucid:y luck:s luckily lucky lucre luggage lull:sdg lullaby lumbar lumen:s ' +
  'lump:sdg lumpish lumpy lunacy lunatic lunch:x lunette lung:s lunge:e lurch:x lure:e lurid:y lurk:sdg lurker:s lush:ry lust:sdg ' +
  'luster:s lustful lustre:s lusty luthier luxury lyceum:s lychee:s lying lymph lyre:s lyric:s lyrical',

  // Everyday words (M–S, compact high-frequency set)
  'macabre macaw:s mace:s machete machine macho macro:s mad:ry madam:s madcap:s madden:dg made madman madness madonna maestro ' +
  'magenta maggot:s magic magical magnate magnet:s magnify magnum:s maid:s maiden:s mail:sdg mailbox mailer:s mailing mailman ' +
  'maim:sdg main:sy majesty major:sdg make:s maker:s makeup making:s malady malaise malaria male:s malign:dg malice mall:s mallard ' +
  'malt:sdg malted:s malty mama:s mamba:s mambo:s mammoth manacle manage:e manager manatee mandala mandate mane:s manger:s mangle:e ' +
  'mangy manhole manhood manhunt mania:s maniac:s manic mankind manly manna manned manner:s manor:s manse:s mansion mantle:e ' +
  'mantra:s manual:sy manure:e many mar:s maraca:s maraud:dg marbled marcher margin:s marimba marina:s mariner marital mark:sdg ' +
  'marked:y marker:s market:sdg marking markup:s maroon:dg marque:s marquee marquis marrow marry marshal marshy mart:s martial ' +
  'martini martyr:sdg marvel:sdg mascara mascot:s mash:x masher:s mask:sdg masker:s masonry masque:s mass:x massage massive ' +
  'master:sdg mastery mastiff matador match:x mate:e matey math matinee matrix matron:s matte:s matted matter:sdg matting mature:ey ' +
  'maudlin maul:sdg mauve maven:s mawkish maxim:s maximum maybe mayday mayfly mayhem mayo mayor:s maypole maze:s mazy mead:s ' +
  'meager:y meal:s mealy mean:sdgr meander meaning meanly meant measles measure meat:s meaty mecca:s meddle:e media medial median:s ' +
  'mediate medic:s medical medium:s medley:s meek:ry meet:sg meeting meld:sdg melee:s mellow:sdgr melodic melody melt:sdg member:s ' +
  'memento memo:s memoir:s memory menace:e mend:sdg menfolk menial:s menorah mental:y menthol mention mentor:sdg menu:s meow:sdg ' +
  'mercy mere:ry merge:e merger:s merino:s merit:sdg merlin:s mermaid merman merrily merry mesh:x mess:x message messiah messy meta ' +
  'mete:e meter:sdg methane method:s metric:s metro:s mettle mezzo:s miasma mice micro:s microbe micron:s midair midday middle:s ' +
  'midland midlife midline midmost midship midst midterm midtown midway midweek midwife midyear mien might mighty migrant migrate ' +
  'mike:s mild:ry mildew mile:s mileage militia milk:sdg milkman milky miller:s million mime:e mimic:s mimicry mimosa:s minaret ' +
  'mince:e mind:sdg mindful mine:e miner:s mingle:e mini:s minimal minimum mining minion:s minivan minor:s minster minty minuet:s ' +
  'minus minute:sry minx:x miracle mirage:s mirror:sdg mirth miscue:s misdeed miser:s miserly misery misfire misfit:s mishap:s ' +
  'mislay mislead misled misplay misread miss:x missile missing mission misstep mistake mister:s mistook misty misuse:e mitosis ' +
  'mitt:s mitten:s mix:x mixer:s mixture mixup:s moan:sdg moat:s mobile:s mobster mocha mock:sdg mockery mockup:s modal mode:s ' +
  'model:sdg modem:s modern:s modest:y modesty modicum modify modular module:s mogul:s mohair moist:r moisten molar:s molding moldy ' +
  'mollify mollusk molt:sdg molten moment:s mommy monad:s monday:s money:s monger:s mongrel moniker monitor monk:s monocle monolog ' +
  'monsoon monster montage month:s monthly moo:sdg mood:s moodily moody moonlit mooring moot:dg mop:s mope:e moped:s moral:sy ' +
  'morale morass:x moray:s morbid:y mordant more morgue:s morn:s morning moron:s morose:y morph:sdg morrow:s morsel:s mortal:sy ' +
  'mortify mosaic:s mosque:s mossy most mostly mote:s motel:s mother:sdg motif:s motion:sdg motive:s motley motor:sdg mottle:e ' +
  'motto:s mould:sdg mouldy mourn:sdg mourner mousse:s mousy mouth:sdg movable move:e mover:s movie:s moving:y mow:sdg mower:s mown ' +
  'moxie much muck:s mucky mucus muddle:e muddy mudroom muesli muff:sdg muffin:s muffle:e muffler mugger:s mugging muggy mugshot ' +
  'mull:sdg mullet:s multi mumble:e mummify mummy munch:dg mundane murder:sdg murk murky murmur:sdg muscle:e muse:e museum:s mush:x ' +
  'mushy music musical musing:s musk musket:s muskrat musky muslin muss:x must mustang muster:sdg musty mutant:s mutate:e mute:ery ' +
  'mutiny mutt:s mutter:sdg mutton mutual:y muzzle:e myopia myriad:s myrrh myself mystery mystic:s mystify myth:s mythic ' +
  'nacre nadir nagging nailer:s naive:ry naked:y name:e namely nanny napalm nape:s napkin:s nappy narrate narrow:sdgr nasal:sy ' +
  'nascent nastily nasty natal nation:s native:s natty natural naught:s naughty nausea naval navel:s navy near:sdgr nearby nearly ' +
  'neat:ry neaten:dg neck:sdg necktie need:sdg needful needy negate:e neglect neigh:sdg neither nemesis neon nephew:s nerd:s nerdy ' +
  'nerve:e nervous nervy nestle:e net:s nether netting network neural neuron:s neuter:dg neutral neutron never new:sr newbie:s ' +
  'newborn newly news newsboy newsman newsy newton:s next nexus niacin nib:s nibble:e nice:ry nicety nick:sdg niece:s nifty niggle:e ' +
  'nigh nightie nightly nimble:ry nine:s ninety ninja:s ninth:s nipper:s nippy nirvana nitpick nitrate nitric nitrous nitwit:s ' +
  'noble:ry nobody nodal nodded nodding node:s nodule:s noel:s noggin:s noise:s noisome noisy nomad:s nomadic nominal nominee ' +
  'nonce none nonfat nonstop noodle:s nook:s noon:s noonday noose:s nordic nori norm:s normal:sy nose:e nosegay nosey nosh:x ' +
  'nostril nosy notable notably notary notate:e note:e noted notepad nothing notice:e notify notion:s nougat:s nought:s noun:s ' +
  'nourish nova:s novel:s novella novelty novice:s noway nowhere noxious nozzle:s nuance:s nub:s nubile nuclear nuclei nucleus ' +
  'nude:sr nudge:e nudity nugget:s nuke:e null nullify numb:sdgry number:sdg numeral numeric nunnery nuptial nurse:e nursery ' +
  'nursing nurture nutcase nutty nuzzle:e nylon:s nymph:s ' +
  'oafish oarlock oarsman oatcake oaten oath:s oatmeal obelisk obese obesity obey:sdg obit:s object:sdg oblige:e oblique oblong:s ' +
  'oboe:s oboist:s obscene obscure observe obsess:dg obtain:dg obtuse:r obvious ocarina occlude occult:s occupy occur oceanic octane ' +
  'octave:s octet:s october octopus ocular:s odd:sry oddball oddity odious odor:s odorous odyssey offal offbeat offend:dg offense ' +
  'offer:sdg offhand office:s officer offing offload offset:s offside often ogle:e ogre:s oilcan:s oiler:s oilman oilskin oily ' +
  'oink:sdg okapi:s okay:sdg okra old:sr olden oldie:s oldish omega:s omelet:s omen:s ominous omit omnibus once oneness onerous ' +
  'oneself onetime ongoing online only onrush onset:s onshore onside onstage onto onus onward:s oodles oolong oomph ooze:e oozy ' +
  'opacity opaque:r open:sdgry opener:s opening opera:s operate opiate:s opine:e opinion opium opossum oppose:e oppress opt:sdg ' +
  'optic:s optical optimal optimum option:s opulent opus oracle:s oral:sy orange:s orate:e oration orator:s oratory orbital orca:s ' +
  'ordain:dg ordeal:s order:sdg orderly ordinal oregano organic orient:sdg orifice origami origin:s ornate:y ornery orphan:sdg orzo ' +
  'osmosis ostrich other:s ottoman ouch ought ounce:s ourself ours oust:sdg ouster:s outage:s outback outbid outbox outcast outcome ' +
  'outcrop outcry outdid outdo outdone outdoor outer outfit:s outflow outfox outgo outgrew outgrow outing:s outlast outlaw:s outlay:s ' +
  'outlet:s outline outlive outlook outpace outplay outpost output:s outrage outran outrank outride outrun outsell outset:s outside ' +
  'outsold outstay outvote outward outwear outwit outwork outworn oval:s ovary ovate ovation over:s overact overall overarm overbid ' +
  'overdid overdo overeat overfed overfly overjoy overlap overlay overly overpay overran overrun oversaw oversea oversee overset ' +
  'overt:y overtax overtop overuse ovoid:s ovule:s ovum owe:e owlet:s owlish own:sdg owner:s oxbow:s oxcart:s oxen oxford:s oxide:s ' +
  'oxidize oxygen ' +
  'pace:e pacer:s pacify pack:sdg package packer:s packet:s packing pact:s pad:s padding paddle:e paddler paddock paddy padlock ' +
  'padre:s paella pagan:s page:e pageant pager:s pagoda:s paid pail:s pain:sdg painful paint:sdg painter pair:sdg paisley pajama:s ' +
  'palace:s paladin palate:s pale:ery palette pall:sdg pallet:s pallid:y pallor palmy palsy paltry pamper:dg panacea panache ' +
  'pancake panda:s pang:s panic:s panicky panini panoply pant:sdg pantry pants papa:s papacy papal papery pappy paprika papyrus ' +
  'parable parade:e paradox paragon parapet parasol parcel:sdg parched pardon:sdg pare:e parent:s parfait pariah:s parish:x parity ' +
  'park:sdg parka:s parking parkway parlay:sdg parley:s parlor:s parody parole:e parquet parry parse:e parser:s parsnip parson:s ' +
  'part:sdg partake partial parting partner partook party pass:x passage passer:s passing passion passive passkey past:s pasta:s ' +
  'pastel:s pastime pastor:s pastry pasty pat:s patchy pate:s patent:sdg pathway patient patio:s patriot patrol:s patron:s patter:sdg ' +
  'pattern patty paucity paunch:x pauper:s pause:e paver:s paving paw:sdg pawl:s pawn:sdg pay:sdg payable payback payday:s payee:s ' +
  'payer:s payload payment payoff:s payroll peace peachy peacock peaked peaky peal:sdg peasant peaty pebbly peck:sdg peckish pectin ' +
  'pedant:s peddle:e peddler peek:sdg peel:sdg peeler:s peeling peep:sdg peer:sdg peerage peeve:e peevish peg:s pegasus pekoe pellet:s ' +
  'pelt:sdg pelvic pelvis pen:s penal penalty penance pence pencil:sdg pend:dg pendant pendent pending pennant penne pennies penny ' +
  'pension pensive pent penury peon:s people:e peppy pepsin peptic peptide percent percept perfect perfidy perform perfume pergola ' +
  'perhaps peril:sdg period:s perish:dg perjury perk:sdg perky perm:sdg permit:s perplex perry persist person:s persona pert:ry ' +
  'pertain perturb perusal peruse:e pervade pervert pesky peso:s pest:s pester:dg pestle:s pesto pet:s petit petite petrify petrol ' +
  'petty petunia pew:s phalanx pharaoh pharynx phase:e phenol:s phew phlegm phobia:s phoenix phone:e phoneme phonic:s phony photo:s ' +
  'photon:s phrase:e phylum physic:s pianist piano:s piazza:s piccolo pick:sdg pickaxe picker:s picket:sdg picking pickle:e pickup:s ' +
  'picky picnic:s picture pidgin:s piece:e pied pier:s pierce:e piety pig:s piggish piggy piglet:s pigment pigpen:s pigskin pigsty ' +
  'pigtail pilaf:s pile:e pileup:s pilfer:dg pilgrim piling:s pill:s pillage pillbox pillory pillow:sdg pilot:sdg pilsner pimento ' +
  'pimple:s pimply pin:s pinball pincer:s pincher piney ping:sdg pinhead pinhole pink:sdgr pinky pinned pint:s pinup:s piny pioneer ' +
  'pious:y pip:s piper:s pipette piping pippin:s piquant pique:e piracy piranha pirate:e pistol:s piston:s pit:s pita:s pitcher pitchy ' +
  'piteous pitfall pith pithy pitiful pitted pity pivotal pixel:s pixie:s pizza:s placard placate place:e placebo placid:y plague:e ' +
  'plaid:s plaint:s plait:sdg plan:s planar planer:s planner planter plaque:s plasma plat:s plating platoon platter plaudit play:sdg ' +
  'playboy player:s playful playing playoff playpen plaza:s plea:s plead:sdg please:e pleat:sdg pledge:e plenary plenty plenum pliable ' +
  'pliant pliers plight:s plod:s plop:s plot:s plotter plow:sdg ploy:s pluck:sdg plucky plug:s plumage plumber plummet plummy plump:sdgr ' +
  'plunder plunge:e plunger plunk:sdg plural:s plus:x plush:ry plushy poach:dg poacher pock:s pocket:sdg podium:s poem:s poet:s ' +
  'poetic:s poetry point:sdg pointed pointer pointy poise:e poison:sdg poke:e poker:s poky pole:e polecat polemic polenta police:e ' +
  'policy polio polisher polite:ry politic polity polka:s poll:sdg pollock pollute polo polyp:s pomade:s pommel:sdg pomp pompous ' +
  'poncho:s ponder:dg poniard pontiff pontoon pooch:x poodle:s pool:sdg poor:ry pop:s popcorn pope:s popover popper:s popular porous ' +
  'pore:e pork porker:s port:sdg portage portend portent porter:s portico portion portly portray pose:e poser:s posh:r posit:sdg ' +
  'posse:s possess postage postal postbox poster:s posting postman posture postwar posy pot:s potable potash potato potency potent ' +
  'pothole potion:s potluck potshot potted pottery potty pouch:x poultry pounce:e pound:sdg pour:sdg pout:sdg pouty poverty powder:sdg ' +
  'powdery power:sdg powwow:s praline pram:s prance:e prank:sdg prate:e prattle pray:sdg prayer:s preach:dg precede precept precise ' +
  'precook predate predawn preempt preen:sdg prefab:s preface prefect prefer prefix:x pregame preheat prelude premier premise premium ' +
  'prep:s prepaid prepare prepay preppy presage present preset preside presser presto presume pretend pretest pretext pretty pretzel ' +
  'prevail prevent preview prewar price:e pricey prick:sdg prickle prickly pride:e priest:s prim:ry primacy primal primary primate ' +
  'prime:ery primer:s primly primo prince:s print:sdg printer prior:s priory prison:s prissy privacy private privy prize:e pro:s ' +
  'probate probe:e probity problem proceed process proctor procure prod:s prodigy produce product prof:s profane profess proffer ' +
  'profile profit:sdg profuse progeny program project prolog:s prolong prom:s promise promo:s promote prompt:sdgry prone prong:s ' +
  'pronoun pronto proof:sdg prop:s propane propel proper:y prophet propose prosaic prose prosody prosper protect protege protein ' +
  'protest proton:s proud:ry prove:e proven proverb provide proviso provoke provost prow:s prowess prowl:sdg prowler proxy prude:s ' +
  'prudent prudish psalm:s pseudo psych:sdg psyche:s psychic pub:s puberty public:sy publish puck:s pucker:dg pudding puddle:e pudgy ' +
  'pueblo:s puerile puff:sdg puffer:s puffy pug:s pull:sdg puller:s pullout pullup:s pulp:sdg pulpit:s pulpy pulsate pulse:e pummel:dg ' +
  'pump:sdg pumpkin pun:s puncher punchy pundit:s pungent punish:dg punk:s punt:sdg punter:s puny pup:s pupil:s puppet:s puppy pure:ry ' +
  'puree:s purge:e purify purism purist:s puritan purity purl:sdg purloin purple:s purport purpose purr:sdg purse:e purser:s pursue:e ' +
  'pursuer pursuit purvey:dg purview push:x pusher:s pushpin pushup:s pushy put:s putdown putout:s putrid putt:sdg putter:sdg putty ' +
  'puzzle:e puzzler pygmy pyjama:s pylon:s pyramid pyre:s pyrex pyrite:s python:s ' +
  'quack:sdg quad:s quaff:sdg quaint:ry quaker:s quaky qualify quality qualm:s quanta quantum quarrel quart:s quarter quartet ' +
  'quash:dg quasi quaver:dg quay:s queasy queen:s queenly queer:sry quell:sdg quench:dg query quest:sdg queue:e quibble quiche:s ' +
  'quick:sry quicken quid:s quiet:sdgry quieten quilter quinine quintet quip:s quire:s quirk:s quirky quit:s quite quits quitter ' +
  'quiver:dg quiz:x quorum:s quota:s quote:e quoth ' +
  'rabbi:s rabble:s rabid:y rabies raccoon race:e racer:s raceway racial:y racism racist:s rack:sdg racket:s racquet racy radar:s ' +
  'radial:sy radian:s radiant radiate radical radii radio:s radium radius radix radon raffia raffish raffle:e raft:sdg rag:s rage:e ' +
  'ragged:y raglan:s ragtag ragtime raid:sdg raider:s railing railway rainbow rainy raise:e raiser:s raisin:s rake:e rakish:y rally ' +
  'ramble:e rambler ramen ramify ramjet:s rampage rampant rampart ramrod:s ran rancher rancid rancor random:y rang ranger:s rangy ' +
  'rank:sdgr rankle:e ransack ransom:sdg rant:sdg rap:s rapid:sy rapier:s rappel:dg rapper:s rapport rapt:y rapture rare:ry rarefy ' +
  'raring rarity rascal:s rash:xry rasher:s raspy rat:s ratchet rate:e rather ratify rating:s ratio:s ration:sdg rattan:s rattle:e ' +
  'rattler ratty raucous ravage:e rave:e ravel:sdg ravioli ravish:dg raw:ry rawhide ray:s rayon raze:e razor:s razz:dg ' +
  'reach:x react:dg reactor read:sg reader:s readily reading readout ready reagent real:sy realism realist reality realize realm:s ' +
  'realtor realty ream:sdg reap:sdg reaper:s rear:sdg rearm:dg reason:sdg rebate:e rebel:s rebirth reboot:dg reborn rebound rebuff:sdg ' +
  'rebuild rebuilt rebuke:e rebut recall:sdg recant:dg recap:s recast recede:e receipt receive recent:y recess:x recipe:s recital ' +
  'recite:e reckon:dg reclaim recline recluse recode:e recoil:sdg recon record:sdg recount recoup:dg recover recruit rectify rector:s ' +
  'rectory recur recuse:e recycle red:sr redact:dg redbird redcap:s redcoat redden:dg reddish redeem:dg redhead redial redline redo ' +
  'redoes redone redoubt redraft redraw redrawn redress redrew reduce:e redux redwing redwood reedy reek:sdg reenter reentry refer:s ' +
  'referee refill:sdg refine:e refiner refit:s reflect reflex:x reflux refocus refold reforge reform:sdg refract refrain refresh ' +
  'refuel:dg refuge:s refugee refund:sdg refusal refuse:e refute:e regain:dg regal:y regale:e regalia regard:sdg regatta regency ' +
  'regent:s reggae regime:s regimen region:s regress regret:s regroup regrow regrown regular rehab:s rehash:x rehear reheard reheat:dg ' +
  'reign:sdg rein:sdg reissue reject:sdg rejoin:dg relapse relate:e relax:dg relay:sdg relearn release relent:dg relief:s relieve ' +
  'relight relink relish:x relive:e reload:dg rely remade remain:sdg remake:s remand:dg remap remark:sdg remarry rematch remedy ' +
  'remind:dg remiss remit remnant remodel remold remorse remote:ry remount removal remove:e remover rename:e renal rend:sg render:dg ' +
  'renege:e renew:sdg renewal renown:d rent:sdg rental:s renter:s reopen:dg reorder repack repaid repaint repair:sdg repast:s repave:e ' +
  'repay:sg repeal:sdg repeat:sdg repel repent:dg replace replan replant replay:sdg replete replica reply report:sdg repose:e repress ' +
  'reprint reprise reproof reprove reptile repulse repute:e request requiem require reread reroute rerun:s resale:s rescale rescind ' +
  'rescue:e rescuer reseal resell resent:dg reserve reset:s reshape reside:e residue resign:dg resist:dg resize:e resold resolve ' +
  'resort:sdg resound respect respire respite respond rest:sdg restate rested restful restive restock restore result:sdg resume:e ' +
  'retail:sdg retain:dg retake:s retaken retard:dg retell retest rethink retina:s retinal retinue retire:e retiree retold retool:dg ' +
  'retook retort:sdg retouch retrace retract retrain retread retreat retrial retro retry return:sdg retype:e reunify reunion reunite ' +
  'reuse:e rev:s revalue revamp:dg reveal:sdg revel:sdg reveler revelry revenge revenue reverb:s revere:e reverie reverse revert:dg ' +
  'review:sdg revile:e revise:e revisit revival revive:e revoke:e revolt:sdg revolve revue:s reward:sdg rewind:sg rewire:e reword:dg ' +
  'rework:dg rewound rewrite rewrote rhombus rhubarb rhumba:s rhyme:e rhythm:s ribald ribbed ribbon:s rich:xry riches rickety ricotta ' +
  'rid:s ridden riddle:e ride:s rider:s riding rife riff:sdg riffle:e rifle:e rift:s rig:s rigger:s rigging right:sdgry rigid:y rigor:s ' +
  'rile:e rim:s rimmed rimy ringer:s ringing ringlet rink:s rinse:e riot:sdg rioter:s riotous rip:s ripcord ripe:ry ripen:dg ripoff:s ' +
  'riposte ripper:s ripping riptide rise:s risen riser:s rising:s risk:sdg risky risotto risque rite:s ritual:s ritzy rival:sdg ' +
  'rivalry riven riveter riviera rivulet roadbed roadie:s roadway roam:sdg roamer:s roan:s roar:sdg roast:sdg roaster rob:s robber:s ' +
  'robbery robe:e robot:s robotic robust:ry rocker:s rockery rocket:sdg rocky rococo rode rodeo:s roe:s roger rogue:s roguish roil:sdg ' +
  'role:s roll:sdg roller:s rollick rolling rollout rolltop romaine roman:s romance romp:sdg romper:s rondo:s roofer:s roofing rooftop ' +
  'rook:sdg rookery rookie:s room:sdg roomer:s roomful roomy roost:sdg rooster rooter:s rootlet ropy rosary rosebud rosehip rosette ' +
  'rosily rosin:s roster:s rostrum rosy rot:s rotary rotate:e rotator rote rotor:s rotten:r rotund rotunda rouge:e rough:sdgry roughen ' +
  'round:sdgry roundel rounder roundup rouse:e rousing rout:sdg route:e routine roux rove:e rover:s row:sdg rowboat rowdy rower:s ' +
  'royal:sy royalty rub:s rubber:s rubbery rubbing rubbish rubble rubella rubicon rubric:s ruckus rudder:s ruddy rude:ry rue:e rueful:y ' +
  'ruff:s ruffian ruffle:e rug:s rugby rugged:y ruin:sdg ruinous rule:e ruling:s rum:s rumba:s rumble:e rummage rummy rumor:sdg rump:s ' +
  'rumple:e rumpus run:s runaway rundown rune:s runic runner:s running runny runoff:s runout:s runt:s runty runway:s rupee:s rupture ' +
  'rural:y ruse:s rushy rusk:s russet:s rustic:s rustle:e rustler rusty rut:s rutted rutty ' +
  'sabbath saber:s sabot:s sabre:s sac:s sachet:s sack:sdg sackful sacking sacred:y sad:ry sadden:dg saddler safari:s safe:sry safety ' +
  'sag:s saga:s saggy sago said sail:sdg sailing sailor:s saint:sdg saintly sake:s salable salad:s salami:s salary sale:s salient ' +
  'saline:s saliva sallow:r sally salon:s saloon:s salsa:s saltbox saltine salty salute:e salvage salve:e salver:s salvia:s salvo:s ' +
  'samba:s same samovar sample:e sampler samurai sanctum sandal:s sandbag sandbar sandbox sandlot sandman sandpit sandy sane:ry sang ' +
  'sangria sanity sank sans sap:s sapid sapient sapper:s sappy sapwood sarcasm sardine sari:s sarong:s sashimi sass:x sassy sat ' +
  'satchel sate:e sateen satiate satiety satiny satire:s satiric satisfy satsuma saturn satyr:s sauce:e saucer:s saucily saucy ' +
  'sauna:s saunter sausage saute:e savage:ry savant:s save:e saver:s saving:s savior:s saviour savor:sdg savory savoy savvy saw:sdg ' +
  'sawdust sawlog:s sawmill sawn sax:x say:sg sayer:s saying:s scab:s scabby scald:sdg scaler:s scallop scalp:sdg scalpel scaly scam:s ' +
  'scamp:s scamper scampi scan:s scandal scanner scant:ry scanty scapula scar:s scarce:ry scare:e scarlet scarp:s scarred scarves ' +
  'scary scat:s scathe:e scatter scene:s scenery scenic scepter sceptic sceptre schema:s scheme:e schemer scherzo schism:s schist:s ' +
  'scholar school:sdg sciatic science scion:s scissor scoff:sdg scold:sdg sconce:s scone:s scoot:sdg scooter scope:s scorch:dg scorer:s ' +
  'scorn:sdg scorpio scotch:dg scour:sdg scourge scout:sdg scow:s scowl:sdg scraggy scram scraper scrappy scratch:x scrawl:sdg scrawny ' +
  'scream:sdg screech:x screed:s screen:sdg screwy scrim:s scrimp:dg scrip:s script:sdg scrooge scrounge scrubby scruff:s scruffy ' +
  'scrum:s scrunch scruple scuba:s scud:s scuff:sdg scuffle scull:sdg sculpt:dg scum:s scummy scupper scurry scurvy scuttle scythe:e ' +
  'seabird seadog:s seafood seagull sealer:s sealing sealant seaman seamy seance:s seaport sear:sdg search:x searing seaside season:sdg ' +
  'seating seawall seaward seaway:s secede:e seclude second:sdgy secrecy secret:sy secrete sect:s section sector:s secular secure:ry ' +
  'sedan:s sedate:ery see:sg seedbed seeder:s seedy seeing seek:sg seeker:s seem:sdg seeming seemly seen seep:sdg seepage seer:s ' +
  'seesaw:s seethe:e segment segue:e seine:e seismic seize:e seizure seldom select:sdg self:s selfish sell:sg seller:s selling sellout ' +
  'seltzer selvage semi:s seminal seminar senate:s senator send:sg sender:s sendoff senile senior:s senna senor:s senora:s sense:e ' +
  'sensor:s sensory sensual sent sentry sepal:s sepia sepsis septet:s septic septum sequel:s sequin:s serape:s seraph:s sere serene:ry ' +
  'serf:s serfdom serge serial:sy series serif:s serious sermon:s serum:s serval:s servant serve:e server:s service servile serving ' +
  'servo:s sesame session sestet:s set:s setback setoff:s settee:s setter:s setting settle:e settler setup:s seven:s seventh seventy ' +
  'sever:sdg several severe:ry sew:sdg sewage sewer:s sewing sewn sextant sextet:s sexton:s shabby shack:s shackle shadowy shady ' +
  'shag:s shaggy shah:s shake:s shaken shaker:s shakeup shaky shall shallot shallow:sr sham:s shaman:s shamble shame:e shampoo shank:s ' +
  'shanty shape:e shapely shaper:s share:e sharer:s sharp:sry sharpen sharper sharpie shatter shaver:s shaving shawl:s shearer shears ' +
  'sheathe sheaves shebang shed:s sheer:sry sheik:s sheikh:s shekel:s shellac shelter shelve:e sherbet sherd:s sheriff sherpa:s sherry ' +
  'shied shift:sdg shifter shifty shim:s shimmer shimmy shin:s shindig shine:e shiner:s shining shiny ship:s shipper shire:s shirk:sdg ' +
  'shirker shirt:s shiver:dg shivery shock:sdg shocker shod shoddy shoe:s shogun:s shone shoo:sdg shook shoot:sg shooter shopper ' +
  'shoring shorn short:sry shorten shorty shot:s shotgun shotput should shout:sdg shouter shove:e shovel:sdg show:sdg showbiz shower:sdg ' +
  'showery showing showman shown showoff showy shrank shred:s shrewd:ry shriek:sdg shrill:ry shrink:sg shrivel shroud:sdg shrubby ' +
  'shrug:s shrunk shuck:sdg shudder shuffle shun:s shunt:sdg shush:x shut:s shuteye shutoff shutout shutter shuttle shy:ry ' +
  'sibling sibyl:s sick:sry sickbay sickbed sicken:dg sickle:s sickly side:e sidearm sidecar siding:s sidle:e siege:s siesta:s sift:sdg ' +
  'sifter:s sigh:sdg sight:sdg sightly sigil:s sigma:s signage signal:sdgy signer:s signet:s signify silence silent:y silica silicon ' +
  'silken silky silly silty silvan silvery simian:s similar simile:s simmer:dg simper:dg simple:r simplex simply sin:s since sincere:ry ' +
  'sine:s sinewy sinful:y sing:sg singe:e singer:s singing single:e singlet singly sinister sink:sg sinker:s sinking sinless sinner:s ' +
  'sinuous sinus:x sip:s siphon:sdg sire:e siren:s sirloin sirocco sirup:s sisal sister:s sit:s sitar:s sitcom:s site:e sitter:s ' +
  'sitting situate six:x sixfold sixpack sixteen sixth:s sixty sizable size:e sized sizer:s sizing sizzle:e skate:e skater:s skeet ' +
  'skein:s skeptic sketchy skew:sdg skewer:sdg ski:sdg skid:s skier:s skiff:s skiing skill:sdg skilled skillet skim:s skimmer skimp:dg ' +
  'skimpy skin:s skinned skinner skinny skint skip:s skipper skirt:sdg skit:s skitter skulk:sdg skull:s skunky skybox skydive skyhigh ' +
  'skylark skyward skyway:s slack:sdgry slacken slacker slag:s slain slake:e slalom:s slam:s slammer slander slang:s slangy slant:sdg ' +
  'slap:s slash:x slasher slat:s slather slating slave:e slavery slavish slaw slay:sg slayer:s sleaze sleazy sled:s sleek:sdgry ' +
  'sleep:sg sleeper sleepy sleety sleigh:s sleight slender:r slept sleuth:s slew:sdg slicer:s slick:sdgry slicker slid slider:s sliding ' +
  'slight:sdgry slim:sry slime:s slimy slinger slink:sg slinky slip:s slipper slippy slipway slit:s slither sliver:sdg slob:s slobber ' +
  'slog:s slogan:s sloop:s slop:s sloping sloppy slosh:dg slouch:x slouchy sloven:s slow:sdgry sludge sludgy slugger sluice:e slum:s ' +
  'slumber slump:sdg slung slunk slur:s slurp:sdg slurry slush:x slushy sly:ry smack:sdg smacker small:sr smarmy smart:sdgry smarten ' +
  'smash:x smasher smear:sdg smeary smell:sdg smelly smelter smidgen smile:e smirk:sdg smite:s smithy smitten smock:s smoggy smoker:s ' +
  'smoking smoky smolder smooch:x smooth:sdgry smote smother smudge:e smudgy smug:ry smuggle smut:s snack:sdg snafu:s snag:s snaky ' +
  'snap:s snapper snappy snare:e snarl:sdg snatch:x snazzy sneak:sdg sneaker sneaky sneer:sdg sneeze:e snicker snide:ry sniff:sdg ' +
  'sniffer sniffle snifter snigger snip:s sniper:s snippet snippy snitch:x snivel:dg snob:s snobby snooker snoop:sdg snoopy snoot:s ' +
  'snooty snooze:e snore:e snorer:s snorkel snort:sdg snout:s snowcap snowman snowy snub:s snuck snuff:sdg snuffle snug:ry snuggle ' +
  'soak:sdg soaker:s soap:sdg soapbox soapy soar:sdg sob:s sober:sdgry soccer social:sy society sock:sdg socket:s sockeye sod:s soda:s ' +
  'sodden sodium sofa:s soffit:s soft:ry soften:dg softie:s softy soggy soiree:s sojourn solace:e sold soldier sole:ery solemn:y ' +
  'solicit solid:sy solo:s soloist soluble solute:s solve:e solvent somatic somber:y sombre:y some someday somehow someone son:s ' +
  'sonar:s sonata:s song:s sonic sonnet:s sonny soon:r soot sooth soothe:e sooty sop:s sophism sophist sopping soppy soprano sorbet:s ' +
  'sordid:y sore:sry sorghum sorrow:sdg sorry sort:sdg sorter:s sortie:s souffle sought souk:s soul:s soulful sounder soundly soup:s ' +
  'soupy sour:sdgry source:e souse:e sow:sdg sower:s sown soya soybean soymilk spa:s space:e spacer:s spacey spackle spacy spam:s ' +
  'spandex spangle spaniel spank:sdg spanner spare:ery sparing sparkle sparky sparse:ry spartan spasm:s spastic spat:s spate:s spatial ' +
  'spatter spatula speak:sg speaker spec:s special specie species specify speck:sdg speckle specs specter spectra spectre sped ' +
  'speech:x speed:sdg speeder speedup speedy spell:sdg speller spelt spend:sg spender spent spew:sdg sphere:s spheric sphinx:x spice:e ' +
  'spicily spicy spidery spied spiel:sdg spiffy spigot:s spike:e spiky spill:sdg spilt spin:s spinach spinal spindly spinet:s spinner ' +
  'spinoff spiny spiral:sdg spirit:sdg spit:s spite:e spittle splash:x splashy splat:s splay:sdg spleen:s splint:sdg split:s splotch:x ' +
  'splurge spoil:sdg spoiler spoilt spoken sponge:e spongy sponsor spoof:sdg spook:sdg spooky spooner sport:sdg sporty spot:s spotted ' +
  'spotter spotty spousal spouse:s sprain:sdg sprang sprawl:sdg spray:sdg sprayer spread:sg spree:s spright springy sprint:sdg sprite:s ' +
  'spritz:x sprung spry:ry spud:s spume:e spun spunk spunky spur:s spurn:sdg spurt:sdg sputter spy:s squab:s squad:s squalid squalor ' +
  'squash:x squashy squat:sr squawk:sdg squeak:sdg squeaky squeal:sdg squeeze squelch:x squib:s squint:sdg squire:e squirm:sdg squirt:sdg ' +
  'squish:x squishy stab:s stable:er stacker stadium staffer stagger staging stagy staid:ry stained stale:ery stalker stall:sdg stamina ' +
  'stammer stance:s stanch:dg standby stander stank stanza:s staph stapler starch:x starchy stardom stare:e starer:s stark:ry starlet ' +
  'starlit starry start:sdg starter startle startup starve:e stash:x stasis state:e stately static:s station stator:s statue:s stature ' +
  'status:x statute staunch:ry stay:sdg stead:s steady steak:s steal:sg stealth steamer steamy steely steep:sdgry steepen steeple ' +
  'steer:sdg stein:s stela:s stele:s stellar stemmed stench:x stencil steno:s stepper stepson stereo:s sterile stern:sry sternum ' +
  'steroid stew:sdg steward sticker stickup sticky stiff:sry stiffen stifle:e stigma:s still:sdgry stilt:s stilted stipend stipple ' +
  'stir:s stirrer stirrup stocker stocky stodgy stoic:s stoical stoke:e stoker:s stole:s stolen stolid:y stomach stomp:sdg stony stood ' +
  'stooge:s stoop:sdg stop:s stopgap stopper storage store:e storey:s storied stormy story stout:sry stow:sdg stowage strafe:e strain:sdg ' +
  'strange:ry strata stratum stratus stray:sdg streak:sdg streaky street:s strep stress:x stretch:x strew:sdg strewn strict:ry stride:s ' +
  'strife strike:s striker stringy striped stripy strive:s striven strobe:s strode stroke:e stroll:sdg strong:ry strop:s strophe strove ' +
  'struck strudel strum:s strung stub:s stubby studded student studied study stuff:sdg stuffy stumble stumpy stun:s stung stunk stunner ' +
  'stunt:sdg stupa:s stupefy stupid:sy stupor:s sturdy stutter sty:s stye:s style:e styler:s stylish stylist stylize stylus:x stymie:e ' +
  'suave:ry suavity sub:s subdue:e subject subjoin sublet:s sublime submit subpart subplot subset:s subside subsidy subsist subsoil ' +
  'subtext subtle:ry subtype subunit suburb:s subvert subway:s subzero succeed success succor:sdg succumb such suck:sdg sucker:s suckle:e ' +
  'sucrose suction sudden:y suds sudsy sue:e suet suffer:dg suffice suffix:x suffuse sufi:s sugar:sdg sugary suggest suicide suing ' +
  'suit:sdg suite:s suitor:s sulfate sulfide sulfur:s sulk:sdg sulky sullen:y sully sulphur sultan:s sultry sum:s summary summery ' +
  'summon:sdg summons sumo sump:s sun:s sunbath sunburn sundae:s sunday:s sunder:dg sundial sundown sundry sunfish sung sunk sunken ' +
  'sunlamp sunless sunny sunray:s sunroof sunroom sunspot suntan:s sunup:s sup:s super:s superb:y supine:y supper:s supple:ry supply ' +
  'support suppose supra supreme:y surcoat sure:ry surety surface surfeit surfer:s surfing surgeon surgery surly surmise surname ' +
  'surpass surplus surreal surtax:x survey:sdg survive sushi suspect suspend sustain sutra:s suture:e svelte:r swab:s swaddle swag:s ' +
  'swagger swain:s swale:s swami:s swampy swank:sdgr swanky swap:s swarthy swash:x swat:s swatch:x swath:s swathe:e swatter sway:sdg ' +
  'swear:sg sweat:sdg sweater sweaty swede:s swedish sweep:sg sweeper sweet:sry sweeten sweetie swelter swept swerve:e swig:s swill:sdg ' +
  'swim:s swimmer swindle swine swing:sg swinger swinish swipe:e swirl:sdg swirly swish:x swishy swiss switch:x swizzle swollen ' +
  'swoon:sdg swoop:sdg swoosh:x swop:s sword:s swore sworn swum swung sylph:s sylvan symbol:s synapse sync:sdg synch:dg synchro ' +
  'synergy synod:s synonym syntax syphon:s syringe syrup:s syrupy system:s systole',

  // Everyday words (T–Z, compact high-frequency set)
  'tab:s tabby tableau tablet:s tabloid taboo:s tacit:y tacky taco:s tact tactful tactic:s tactile tadpole taffeta taffy tag:s ' +
  'tahini tailing tailor:sdg taint:sdg take:s taken takeoff takeout taker:s talc talcum tale:s talent:s talk:sdg talker:s talky ' +
  'tall:r tally talon:s tamale:s tame:ery tamer:s tamp:sdg tamper:dg tan:sr tandem:s tang:s tangent tango:s tangy tank:sdg tankard ' +
  'tanker:s tanner:s tannin:s tantrum tap:s tapas tape:e tapered tapioca tapper:s tapping taproom taproot taps tar:s tardy tare:s ' +
  'target:sdg tariff:s tarmac:s taro:s tarot:s tarp:s tarpon:s tarry tart:sry tartan:s tartar task:sdg taste:e taster:s tasting tasty ' +
  'tatter:s tattle:e tattoo:sdg taught taunt:sdg taupe taut:ry tavern:s tawdry tawny tax:x taxable taxi:sdg taxicab taxing ' +
  'teabag:s teacake teach:x teacher teacup:s teal:s team:sdg teapot:s tear:sdg tearful tearoom teary tease:e teaser:s teatime ' +
  'tech:s technic techno teddy tedious tedium tee:sdg teem:sdg teen:s teenage teeny teepee:s teeter:dg teeth teethe:e tell:sg ' +
  'teller:s telling temp:s temper:sdg tempera tempo:s tempt:sdg tempter tempura ten:s tenable tenant:s tend:sdg tender:sdgry tendon:s ' +
  'tendril tenet:s tenfold tennis tenor:s tense:ery tensile tension tenth:s tenuous tenure:d tepid:y tequila term:sdg terrene terrier ' +
  'terrify terror:s terry terse:ry test:sdg tester:s testify testing testy tether:sdg text:s textile textual texture than thank:sdg ' +
  'thanks that thawing the theater theatre thee theft:s their:s them theme:s then thence theorem theory therapy there thereby therein ' +
  'thereof therm:s thermal thermos these theses thesis they thick:sry thicken thief thieve:e thigh:s thimble thin:sry thine thing:s ' +
  'think:sg thinker thinly thinner third:sy thirst:sdg thirsty thirty this thither thong:s thorax:x thorny those thou though thought ' +
  'thrash:x threat:s three:s thresh:dg threw thrice thrift:s thrifty thrill:sdg thrive:s throat:s throaty throb:s throng:sdg through ' +
  'throve throw:sg thrower thrown thrum:s thru thruway thrust:sg thud:s thug:s thumb:sdg thump:sdg thunk:sdg thus thwack:sdg thwart:sdg ' +
  'tiara:s tibia:s tic:s tick:sdg ticker:s ticket:sdg ticking tickle:e tidal tidbit:s tidy tie:s tied tier:s tiered tiff:s tigress ' +
  'tilde:s tiler:s tiling till:sdg tillage tiller:s tilt:sdg timbre:s time:e timely timer:s timid:y timing tin:s tine:s tinny tinting ' +
  'tiny tip:s tipoff:s tipper:s tipple:e tipsy tiptoe:e tiptop tirade:s tire:e tired:y tiring tissue:s titan:s titanic tithe:e title:e ' +
  'titter:dg titular tizzy toady toast:sdg toaster toasty tobacco tocsin:s today toddle:e toddler toddy toe:s toed toehold toenail ' +
  'toffee:s tofu tog:s toga:s toggle:e toil:sdg toiler:s toilet:s token:s told toll:sdg tollway tom:s tomb:s tomboy:s tomcat:s tome:s ' +
  'tommy ton:s tonal:y tone:e toner:s tong:sdg tongue:e tonic:s tonight tonnage tonsil:s tony too took toolbar toolbox tooling ' +
  'toot:sdg toothed toothy top:s topcoat topiary topic:s topical topknot topless topmast topmost topper:s topping topple:e tops ' +
  'topsail topside topsoil topspin torch:x tore tornado torpedo torpid:y torpor torque:e torrid:y torsion torso:s tort:s torte:s ' +
  'torture toss:x tossup:s tot:s total:sdgy tote:e totem:s totter:dg touch:x touched toucher touchy tough:sry toughen tour:sdg ' +
  'touring tourism tourist tourney tousle:e tout:sdg tow:sdg towage toward:s towboat towel:sdg towline town:s toxic:s toxin:s toy:sdg ' +
  'tracer:s tracery tracing tracker tract:s tractor trade:e trader:s trading traffic tragedy tragic:y trailer train:sdg trainee ' +
  'trainer traipse trait:s traitor tram:s trammel tramp:sdg trample tramway trance:e transit transom trap:s trapeze trapper trash:x ' +
  'trashy trauma:s travail travel:sdg treacle treadle treason treat:sdg treaty treble:e treed treetop trefoil trek:s trellis tremble ' +
  'tremolo tremor:s trend:sdg trendy tress:x triad:s triage trial:s tribal tribe:s tribune trice:s triceps trick:sdg trickle tricky ' +
  'trident tried trier:s trifle:e trigger trike:s trilby trill:sdg trilogy trimly trimmer trinity trinket trio:s trip:s tripe ' +
  'triple:e triplet triplex tripod:s tripper trippy trite:ry triumph trivet:s trivia trivial trod trodden troika:s troll:sdg trolley ' +
  'tromp:sdg troop:sdg trooper trope:s trophy trot:s troth trotter trouble troupe:e trouper trouser trove:s truant:s truce:s truck:sdg ' +
  'trucker trudge:e true:sry truism:s truly trump:sdg trumpet trundle trust:sdg trustee trusty truth:s try:s trying tryout:s tryst:sdg ' +
  'tsar:s tub:s tuba:s tubby tubing tubular tuck:sdg tucker:dg tuesday tuft:s tug:s tugboat tuition tulle tumble:e tumbler tummy ' +
  'tumor:s tumult:s tun:s tunable tune:e tuneful tuner:s tuneup:s tunic:s tuning turban:s turbid:y turbine turbo:s turbot:s tureen:s ' +
  'turfy turgid:y turmoil turn:sdg turner:s turning turnkey turnoff turnout tusk:sdg tussle:e tutor:sdg tutu:s tux:x tuxedo:s ' +
  'twain twang:sdg twangy tweak:sdg tweed tweedy tweet:sdg tweeter tweeze:e twelfth twelve:s twenty twice twiddle twiggy twilit ' +
  'twill:sdg twin:s twinge:e twinkle twinkly twinned twirl:sdg twirly twist:sdg twister twisty twit:s twitch:x twitchy twitter two:s ' +
  'twofold twosome tycoon:s tying tyke:s type:e typeset typhoid typhoon typical typify typing typist:s typo:s tyranny tyrant:s tyro:s ' +
  'udder:s ugh ugly ukulele ulcer:s ulna:s ulster:s ultra:s umami umber umbra:s umbrage umlaut:s umpire:e unable unarmed unasked ' +
  'unaware unbaked unbend:sg unbent unbind:sg unborn unbound unbuilt unburnt uncaged uncanny uncle:s unclean unclear uncloak uncool ' +
  'uncork:dg uncouth uncover uncross uncut undated under:s undid undo undoes undoing undone undress undried undue unduly undying ' +
  'unearth unease uneasy uneaten unequal uneven:y unfair:y unfed unfelt unfirm unfit:s unfixed unfold:dg unfree unfroze unfurl:dg ' +
  'ungainly ungodly unhappy unheard unhinge unhitch unholy unhook:dg unhurt unicorn unified uniform unify union:s unique:ry unisex ' +
  'unison:s unit:s unitary unite:e united unity unjust:y unkempt unkept unkind:ry unknown:s unlace:e unladen unlaid unlatch unlearn ' +
  'unleash unless unlike unlined unlit unload:dg unlock:dg unloose unloved unlucky unmade unmake:s unmanly unmask:dg unmeant unmet ' +
  'unmixed unmoved unnamed unnerve unnoted unowned unpack:dg unpaid unpaved unpeel:dg unpin:s unplug:s unravel unread unready unreal ' +
  'unrest unripe unrisen unroll:dg unruly unsafe:y unsaid unsaved unscrew unseal:dg unseat:dg unseen unsent unset unshod unshorn ' +
  'unshot unshown unshut unsnarl unsold unsound:ry unsown unspent unsplit unspun unstack unstick unstuck unsung unsure:y unswept ' +
  'untamed untidy untie:s untied until untimed untired unto untold untorn untried untrod untrue:r untruth untuned untwine untwist ' +
  'unused unusual unveil:dg unwary unweave unwed unwell unwieldy unwind:sg unwise:ry unwon unworn unwound unwoven unwrap:s unzip:s ' +
  'upbeat:s upbraid upbuild upbuilt upcast:s update:e updraft upend:dg upfront upgrade upheave upheld uphill:s uphold:sg upkeep ' +
  'uplift:sdg uplink:s upload:sdg upmost upon upper:s uppity upraise upright uprise:s uprisen upriver uproar:s uproot:dg uprose ' +
  'upscale upset:s upshift upshoot upshot:s upside:s upsize:e upslope upstage upstand upstart upstate upsurge upsweep upswell ' +
  'upswept upswing upswung uptake:s uptick:s uptight uptime uptown uptrend upturn:sdg upward:s upwind uranium urban urbane:ry ' +
  'urge:e urgency urgent:y urine usable usage:s use:e useful:y useless user:s usher:sdg usual:sy usurp:sdg usury utensil utility ' +
  'utilize utmost utopia:s utopian utter:sdgry ' +
  'vacancy vacant:y vacate:e vaccine vacuous vacuum:sdg vagary vagrant vague:ry vain:ry valance valence valet:sdg valiant valid:y ' +
  'valise:s valor valour value:e valued valuer:s valved vamoose vamp:sdg vampire van:s vandal:s vanilla vanish:dg vanity vantage ' +
  'vapid:y vapory vapour:s variant varied variety various varsity vary vassal:s vast:sry vat:s vaulter vaunt:sdg veal:s vector:sdg ' +
  'veer:sdg vegan:s veggie:s vehicle veil:sdg veiling vein:sdg veined veining veiny velcro veldt vellum:s velour:s velvety venal:y ' +
  'vend:sdg vendor:s venison venous ventral venture venue:s venus veranda:s verb:s verbal:sy verbose verdict verdure verify verily ' +
  'verity vermeil vermin vernal:y vernier verse:e versed versify version verso:s versus vertex:x vertigo verve very vesper:s ' +
  'vest:sdg vestal:s vested vestige vestry vesture vet:s veteran veto:x vetoed vetoing vex:x vexed vexing:y via viable viaduct ' +
  'vibe:s vibes vibrant vibrate vibrato vicar:s vice:s viceroy vicious victim:s victor:s victory vicuna:s video:s vie:s vied view:sdg ' +
  'viewer:s viewing vigil:s vigor vigour viking:s vile:ry vilify villa:s village villain vim vinegar vinery vino vintage vintner ' +
  'viny vinyl:s viol:s viola:s violate violent violin:s violist viral vireo:s virgin:s virgo:s virile virtual virtue:s virus:x ' +
  'visa:sdg visage:s viscera viscous visible visibly vision:s visit:sdg visitor visor:s vista:s visual:sy vital:sy vitamin vitiate ' +
  'vitrify vitrine vitriol viva:s vivace vivid:ry vivify vizier:s vizor:s vocal:sy vodka:s vogue:s voguish voice:e voiced void:sdg ' +
  'voila voile:s volley:sdg volt:s voltage voltaic voluble volume:s vomit:sdg voodoo:sdg votary vote:e voter:s voting votive ' +
  'vouch:dg voucher vow:sdg vowel:s voyage:e voyager voyeur:s vroom:sdg vulcan vulgar:y vulpine vying ' +
  'wacky wad:s wadding waddle:e wade:e wader:s wadi:s wading waffle:e waft:sdg wag:s wage:e wager:sdg waggish waggle:e waggon:s ' +
  'wagtail waif:s wail:sdg wailer:s waist:s wait:sdg waiter:s waiting waive:e waiver:s wake:s wakeful waken:dg waking walk:sdg ' +
  'walker:s walking walkout walkup:s walkway wallaby walled wallet:s wallop:sdg wallow:sdg waltz:x wan:ry wander:dg wane:e wangle:e ' +
  'wanly want:sdg wanting wanton:sdgy wapiti:s war:s warble:e ward:sdg warden:s warder:s ware:e warfare warhead warily warlike ' +
  'warlock warlord warm:sdgry warmer:s warming warmish warmth warmup:s warn:sdg warning warpage warpath warrant warren:s warring ' +
  'warrior warship wart:s warthog wartime warty wary was wasabi wash:x washed washer:s washing washout washtub washy waspish ' +
  'wassail wastage waste:e wasted waster:s watcher watered watery watt:s wattage wattle:e waved wavelet waver:sdg wavy wax:x waxed ' +
  'waxing waxwing waxy way:s waybill waylaid waylay:sg wayside wayward wayworn weak:ry weaken:dg weakly wealth:s wealthy wean:sdg ' +
  'weapon:s wear:sg wearer:s wearied wearily wearing weary weaver:s weaving web:s webbed webbing webby website wed:s wedded ' +
  'wedding wedged wedlock wee:r weeded weeder:s weedy week:s weekday weekend weekly weeny weep:sg weeper:s weeping weepy weevil:s ' +
  'weigh:sdg weigher weighty weird:sry weirdo:s welcome welder:s welding welfare welled welling welsh:dg welt:sdg welter:dg wench:x ' +
  'wend:sdg went wept were western wet:sr wetland wetly wetness wetsuit wetted wetter:s wetting whack:sdg whacker whacky whaler:s ' +
  'whaling wham:s whammy wharf:s wharves what whatnot wheaten wheedle wheeled wheeler wheeze:e wheezy whelk:s whelm:sdg whelp:sdg ' +
  'when whence where whereby wherein whereof whereto whether whew whey:s which whiff:sdg whig:s while:e whilst whim:s whimper ' +
  'whimsy whine:e whiner:s whinny whiny whip:s whipped whipper whippet whippy whir:s whirly whirr:sdg whisk:sdg whisker whiskey ' +
  'whisky whisper whist:s whistle whit:s white:sry whiten:dg whiter whites whither whiting whitish whittle whiz:x who whoa whoever ' +
  'whole:sry wholly whom whoop:sdg whoops whoosh:x whop:s whopper whose wicked:ry wicket:s wide:sry widely widen:dg widget:s ' +
  'widow:sdg widower width:s wield:sdg wielder wiener:s wife:s wifely wig:s wigged wiggle:e wiggly wight:s wigwam:s wiki:s ' +
  'wild:sry wildcat wildly wile:e willful:y will:sdg willed willing:y willowy wilt:sdg wily wimp:sdg wimple:e wimpy win:s wince:e ' +
  'windage windbag winded winder:s windily winding windup:s windy wine:e winery winey winged winger:s winglet wingman wingnut ' +
  'wingtip wink:sdg winker:s winkle:e winner:s winning winnow:sdg winsome wintery wintry winy wipe:e wipeout wiper:s wiping wiretap ' +
  'wiring wiry wisdom:s wise:ery wiseguy wisely wiser wish:x wisher:s wishful wispy wistful wit:s witch:x witchy with withal ' +
  'wither:dg withers within without witless witness witted wittily witting witty wives wiz:x wizard:s wizen:dg wizened woad:s ' +
  'wobble:e wobbler wobbly woe:s woeful:y wok:s woke woken wold wolfish wolves woman:s womanly womb:s women won wonder:sdg wonk:s ' +
  'wonky wont:sdg wonted wonton:s woo:sdg woodcut wooded woodlot woodman woodsy woody wooer:s woof:sdg woofer:s wooing:y woolen:s ' +
  'woollen woolly wooly woozy word:sdg worded wordily wording wordy wore workday worker:s working workman workout worktop world:s ' +
  'worldly wormed wormy worn worried worrier worry worse worsen:dg worship worst:sdg worth:s worthy would wound:sdg wove woven ' +
  'wow:sdg wrack:sdg wraith:s wrangle wrap:s wrapped wrapper wrapt wrath:s wreak:sdg wreath:s wreathe wreck:sdg wrecker wrest:sdg ' +
  'wrestle wretch:x wriggle wriggly wright:s wring:sg wringer wrinkle wrinkly wrist:s writ:s write:s writer:s writhe:e writing ' +
  'written wrong:sdgry wrongly wrote wroth wrought wrung wry:ry wryly wyvern:s ' +
  'xenon:s xeric xerox:x xylem:s yacht:sdg yahoo:s yak:s yam:s yammer:dg yang:s yank:sdg yankee:s yap:s yappy yard:sdg yardage ' +
  'yardarm yarned yaw:sdg yawl:sdg yawn:sdg yawner:s yay yea:s yeah year:s yearly yearn:sdg yeasty yell:sdg yeller:s yelling ' +
  'yellow:sdgr yellowy yelp:sdg yen:s yeoman:s yep yes:x yeses yet yeti:s yew:s yield:sdg yikes yin:s yip:s yippee yodel:sdg ' +
  'yoga:s yoghurt yogi:s yogurt:s yoked yokel:s yolk:s yolked yolky yon yonder yore:s young:sr younger your:s youth:s yowl:sdg ' +
  'yuan:s yuck:sdg yucky yule:s yum yummy yup:s yuppie:s yurt:s ' +
  'zag:s zanier zany zap:s zapped zapper:s zappy zeal:s zealot:s zealous zebu:s zed:s zen zero:x zeroed zeroing zest:sdg zestful ' +
  'zesty zeta:s zigzag:s zilch:x zillion zinced zine:s zing:sdg zinger:s zingy zinnia:s zip:s zipped zipper:sdg zipping zippy ' +
  'zircon:s zither:s ziti:s zodiac:s zombie:s zonal:y zone:e zoned zoning zonked zoo:s zoology zoom:sdg zoomed zooming zygote:s',
];

function expandEntry(entry, set) {
  const [rawWord, flags = ''] = entry.split(':');
  const word = rawWord.trim().toUpperCase();
  if (!/^[A-Z]{3,9}$/.test(word)) return;
  set.add(word);

  for (const flag of flags) {
    if (flag === 's') {
      const w = `${word}S`;
      if (w.length <= 9) set.add(w);
    } else if (flag === 'x') {
      const w = `${word}ES`;
      if (w.length <= 9) set.add(w);
    } else if (flag === 'd') {
      const w = word.endsWith('E') ? `${word}D` : `${word}ED`;
      if (w.length <= 9) set.add(w);
    } else if (flag === 'g') {
      const w = `${word}ING`;
      if (w.length <= 9) set.add(w);
    } else if (flag === 'e') {
      const stem = word.endsWith('E') ? word.slice(0, -1) : word;
      for (const suf of ['S', 'D', 'ING', 'R']) {
        const w = suf === 'ING' ? `${stem}${suf}` : `${word}${suf}`;
        if (w.length <= 9) set.add(w);
      }
    } else if (flag === 'r') {
      const stem = word.endsWith('E') ? word.slice(0, -1) : word;
      for (const suf of ['ER', 'EST']) {
        const w = `${stem}${suf}`;
        if (w.length <= 9) set.add(w);
      }
    } else if (flag === 'y') {
      const w = `${word}LY`;
      if (w.length <= 9) set.add(w);
    }
  }
}

const WORD_SET = new Set();
for (const w of THREE_LETTER.split(' ')) {
  const up = w.trim().toUpperCase();
  if (/^[A-Z]{3,9}$/.test(up)) WORD_SET.add(up);
}
for (const group of STEM_GROUPS) {
  for (const entry of group.split(' ')) {
    if (entry) expandEntry(entry, WORD_SET);
  }
}

export const ALL_WORDS = [...WORD_SET].sort();

const BY_PREFIX = new Map();
for (const word of ALL_WORDS) {
  const maxPrefix = Math.min(4, word.length - 1);
  for (let len = 1; len <= maxPrefix; len++) {
    const p = word.slice(0, len);
    let bucket = BY_PREFIX.get(p);
    if (!bucket) {
      bucket = [];
      BY_PREFIX.set(p, bucket);
    }
    bucket.push(word);
  }
}

export function isValidWord(raw) {
  if (typeof raw !== 'string') return false;
  return WORD_SET.has(raw.trim().toUpperCase());
}

export function wordsStartingWith(prefix) {
  const p = prefix.trim().toUpperCase();
  return BY_PREFIX.get(p) ?? [];
}

export function wordLetterPoints(word) {
  let sum = 0;
  for (const ch of word) {
    sum += LETTER_POINTS[ch] ?? 2;
  }
  return sum;
}

export function vocabularySize() {
  return ALL_WORDS.length;
}
