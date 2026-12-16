import type { Product } from "../products";

type DemoDetails = Pick<
  Product,
  | "description"
  | "longDescription"
  | "tags"
  | "highlights"
  | "considerations"
  | "bestFor"
  | "collections"
> & { featured?: boolean };

function product(id: string, category: string, name: string, details: DemoDetails): Product {
  // Rotate through all ten categories before dating the next item in each group of four.
  const index = Number(id) - 1;
  const daysAgo = (index % 4) * 10 + Math.floor(index / 4);

  return {
    id,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    category,
    image: `/images/products/${id}.webp`,
    additionalImages: [],
    amazonUrl: "",
    asin: "",
    published: false,
    dateAdded: new Date(Date.UTC(2026, 11, 15 - daysAgo)).toISOString().slice(0, 10),
    ...details,
    featured: details.featured ?? false,
  };
}

export const demoProducts: Product[] = [
  product("001", "desk-setups", "Adjustable Laptop Stand", {
    featured: true,
    description: "A silver stand that lifts your laptop screen above the work surface.",
    longDescription:
      "Set the screen beside a second monitor and adjust the stand until the two displays line up comfortably. For longer writing sessions, leave space in front for a separate keyboard and mouse.",
    highlights: ["Adjustable screen position", "Silver finish", "Raised laptop platform"],
    considerations: [
      "Check the supported laptop size and weight.",
      "Make sure the platform leaves your vents clear.",
    ],
    bestFor: "Laptop users building a two-screen desk setup.",
    tags: ["workspace", "laptop", "silver"],
    collections: ["minimalist-desk", "everyday-tech", "dorm-room"],
  }),
  product("002", "desk-setups", "Cream Mushroom Desk Lamp", {
    description: "A cream table lamp with a rounded mushroom shade for a reading corner or desk.",
    longDescription:
      "The curved silhouette breaks up the straight lines of a monitor and bookshelves. Try it off to one side of your notebook so your writing hand stays out of the light.",
    highlights: ["Domed shade", "Cream palette", "Tabletop lighting"],
    considerations: [
      "Check the light output for close reading.",
      "Measure the shade clearance under shelves.",
    ],
    bestFor: "A writing desk that doubles as a bedside table.",
    tags: ["lighting", "workspace", "cream", "decor"],
    collections: ["minimalist-desk", "cozy-bedroom"],
  }),
  product("003", "desk-setups", "Brown Leather Desk Mat", {
    description: "A brown leather surface that brings a keyboard, mouse and notebook together.",
    longDescription:
      "Use the edges of the mat to mark out a work area on a shared table. If you switch between typing and sketching, plan for an open notebook beside the keyboard when choosing a size.",
    highlights: ["Brown leather", "Defined work area", "Warm desk accent"],
    considerations: [
      "Allow room for your usual mouse movements.",
      "Follow the leather care instructions for spills.",
    ],
    bestFor: "Writers who alternate between a keyboard and paper notes.",
    tags: ["workspace", "leather", "brown", "organization"],
    collections: ["minimalist-desk", "small-apartment"],
  }),
  product("004", "desk-setups", "Black Cable Clips", {
    description: "Black clips for keeping loose charging leads within reach along a desk edge.",
    longDescription:
      "Give each frequently used cable a parking spot near the device it charges. Leave a little slack at the end so you can pick up your phone without pulling on the clip.",
    highlights: ["Individual cable routing", "Black finish", "Desk-edge organization"],
    considerations: [
      "Match the openings to your cord thickness.",
      "Check the mounting method before using on finished wood.",
    ],
    bestFor: "Shared charging spots where unplugged cords slip behind furniture.",
    tags: ["organization", "charging", "workspace", "black"],
    collections: ["minimalist-desk", "everyday-tech", "dorm-room"],
  }),

  product("005", "home-living", "Textured Cream Ceramic Vase", {
    description: "A cream ceramic vase with a tactile surface for stems or a shelf display.",
    longDescription:
      "Try a single branching stem against a plain wall to draw attention to the texture of the ceramic. The vase can also stand empty beside a stack of books when flowers are out of season.",
    highlights: ["Textured ceramic", "Cream finish", "Standalone accent"],
    considerations: [
      "Confirm the vase holds water before adding fresh flowers.",
      "Check the opening against your usual bouquet size.",
    ],
    bestFor: "A narrow mantel or shelf with room for one focal piece.",
    tags: ["ceramic", "decor", "cream"],
    collections: ["small-apartment", "cozy-bedroom"],
  }),
  product("006", "home-living", "Woven Storage Basket", {
    featured: true,
    description: "A woven basket for gathering throws, magazines or everyday clutter in one spot.",
    longDescription:
      "Place it beside the sofa for items that travel between rooms during the day. If you plan to tuck it into a shelving unit, measure the widest part of the basket as well as its base.",
    highlights: ["Woven texture", "Open storage", "Flexible room placement"],
    considerations: [
      "Allow space above the rim to reach inside.",
      "Check the weave for rough spots before storing knits.",
    ],
    bestFor: "Keeping a shared living room easy to tidy between uses.",
    tags: ["storage", "organization", "decor", "woven"],
    collections: ["small-apartment", "dorm-room", "cozy-bedroom"],
  }),
  product("007", "home-living", "Beige Linen Throw Blanket", {
    description: "A beige linen throw for layering across a bed or the arm of a sofa.",
    longDescription:
      "Fold it lengthwise at the foot of the bed to bring a second texture to plain bedding. For a reading chair, choose a size that covers your lap without trailing onto the floor.",
    highlights: ["Linen fabric", "Beige tone", "Layering piece"],
    considerations: [
      "Linen naturally creases with use.",
      "Review the wash and drying instructions before laundering.",
    ],
    bestFor: "Adding a neutral layer to a bedroom or reading nook.",
    tags: ["linen", "textiles", "neutral", "decor"],
    collections: ["cozy-bedroom", "small-apartment"],
  }),
  product("008", "home-living", "Wooden Serving Tray", {
    description: "A wooden tray for carrying coffee cups or grouping essentials on a table.",
    longDescription:
      "Set out mugs, spoons and a small milk jug together for a coffee break. On a table that doubles as a workspace, the whole arrangement can move aside when you need room for a laptop.",
    highlights: ["Wood grain", "Tabletop organization", "Drink service"],
    considerations: [
      "Measure the usable surface against your mugs.",
      "Check the finish before placing hot dishes directly on it.",
    ],
    bestFor: "Small dining tables that serve several purposes throughout the day.",
    tags: ["wood", "serving", "organization", "coffee"],
    collections: ["small-apartment", "cozy-bedroom"],
  }),

  product("009", "tech-gadgets", "Silver Wireless Over-Ear Headphones", {
    description: "Silver over-ear headphones for listening without a cable running to your device.",
    longDescription:
      "An over-ear design is worth considering if you prefer earcups to earbuds during study sessions. If your day involves switching between a laptop and phone, check how the headphones handle moving between paired devices.",
    highlights: ["Wireless listening", "Over-ear design", "Silver finish"],
    considerations: [
      "Check earcup dimensions if you wear glasses.",
      "Confirm microphone support if you take calls.",
    ],
    bestFor: "Students and desk workers who prefer over-ear listening.",
    tags: ["audio", "wireless", "silver", "study"],
    collections: ["everyday-tech", "minimalist-desk", "dorm-room"],
  }),
  product("010", "tech-gadgets", "Ivory Portable Charger", {
    description: "An ivory power bank for topping up a phone away from a wall outlet.",
    longDescription:
      "Pack it with a compatible cable in the same pocket so both are easy to find on a long day out. For air travel, compare the battery label with your airline’s current carry-on rules before packing.",
    highlights: ["Portable power", "Ivory exterior", "On-the-go charging"],
    considerations: [
      "Match the output port and charging requirements to your device.",
      "Check the weight against your daily carry needs.",
    ],
    bestFor: "Commuters who rely on their phone for maps and tickets.",
    tags: ["charging", "travel", "portable", "commute"],
    collections: ["everyday-tech", "smart-travel"],
  }),
  product("011", "tech-gadgets", "Braided Charging Cable", {
    description: "A charging lead with a woven outer sleeve for a desk or travel kit.",
    longDescription:
      "Measure the route from your outlet to where your device rests, including any bends around furniture. A shorter run may suit a pocket power bank, while a bedside outlet may call for extra reach.",
    highlights: ["Braided exterior", "Wired charging", "Desk or bag use"],
    considerations: [
      "Verify the connector at both ends.",
      "Check data transfer support if you also sync files.",
    ],
    bestFor: "Putting together a dedicated charging kit for a second location.",
    tags: ["charging", "travel", "workspace", "woven"],
    collections: ["everyday-tech", "minimalist-desk", "smart-travel"],
  }),
  product("012", "tech-gadgets", "Compact Black Portable Speaker", {
    featured: true,
    description: "A compact black speaker for bringing a playlist from room to room.",
    longDescription:
      "Move it from the kitchen counter during breakfast to a bookshelf while you work. Leave some space around the speaker and try a few positions before settling on a spot for everyday listening.",
    highlights: ["Compact shape", "Portable audio", "Black exterior"],
    considerations: [
      "Check available audio inputs against your devices.",
      "Keep away from splashes unless water resistance is confirmed.",
    ],
    bestFor: "Listeners who want one speaker for several small spaces.",
    tags: ["audio", "portable", "black"],
    collections: ["everyday-tech", "small-apartment", "dorm-room"],
  }),

  product("013", "fashion-accessories", "Tan Leather Tote Bag", {
    description: "A tan leather carryall for the trip from the office to afternoon errands.",
    longDescription:
      "Use a small pouch for keys and loose items so they are easy to retrieve from the main bag. If you carry a computer, compare the tote opening with the width of your laptop in its sleeve.",
    highlights: ["Tan leather", "Tote silhouette", "Everyday carry"],
    considerations: [
      "Check the strap drop over a winter coat.",
      "Consider the empty bag weight before adding work gear.",
    ],
    bestFor: "Commuters who want one bag for work and errands.",
    tags: ["leather", "bags", "commute", "neutral"],
    collections: ["smart-travel"],
  }),
  product("014", "fashion-accessories", "Black Sunglasses", {
    description: "Black sunglasses for pairing with casual outfits and a pared-back travel wardrobe.",
    longDescription:
      "Compare the frame width and bridge with a pair you already like wearing. A dedicated case is useful if you store sunglasses in the same bag as keys and chargers.",
    highlights: ["Black frames", "Single-color styling", "Travel accessory"],
    considerations: [
      "Verify the UV protection rating before relying on them outdoors.",
      "Check whether a case is included.",
    ],
    bestFor: "Travelers who prefer one understated pair for several outfits.",
    tags: ["accessories", "black", "travel"],
    collections: ["smart-travel"],
  }),
  product("015", "fashion-accessories", "Gold Hoop Earrings", {
    featured: true,
    description: "Gold-tone hoops that add a warm accent to a simple everyday outfit.",
    longDescription:
      "For a sense of scale, compare the hoop diameter with earrings you already own. If you often wear over-ear headphones, consider where the lower edge of each hoop will sit against the earcup.",
    highlights: ["Gold tone", "Round hoop shape", "Matching pair"],
    considerations: [
      "Confirm the metal composition if you have sensitivities.",
      "Check the closure style and weight per earring.",
    ],
    bestFor: "Packing a single jewelry option for daytime and evening outfits.",
    tags: ["accessories", "gold", "travel"],
    collections: ["smart-travel"],
  }),
  product("016", "fashion-accessories", "Brown Leather Strap Watch", {
    description: "A wristwatch with a brown leather strap for casual and office wear.",
    longDescription:
      "The brown strap pairs naturally with a leather belt or tote in a similar tone. For a comfortable fit at a keyboard, compare the case thickness and buckle position with a watch you wear often.",
    highlights: ["Leather strap", "Brown accent", "Wrist-worn timekeeping"],
    considerations: [
      "Check the strap length against your wrist measurement.",
      "Review water exposure guidance for both case and strap.",
    ],
    bestFor: "Travelers who like to check the time without reaching for a phone.",
    tags: ["accessories", "leather", "brown", "travel"],
    collections: ["smart-travel"],
  }),

  product("017", "travel-essentials", "Olive Packing Cubes", {
    featured: true,
    description: "Olive packing cubes for separating outfits and loose clothing inside a suitcase.",
    longDescription:
      "Group clothes by day for a short trip or by garment type for a longer stay. Keep a change of clothes in the top cube so you can reach it without unpacking the rest of your bag.",
    highlights: ["Olive color", "Separate clothing groups", "Modular packing"],
    considerations: [
      "Compare the cube dimensions with your suitcase interior.",
      "Leave space around wheel housings and handle rails.",
    ],
    bestFor: "Multi-stop trips where you only unpack part of a suitcase.",
    tags: ["travel", "organization", "olive", "storage"],
    collections: ["smart-travel", "dorm-room"],
  }),
  product("018", "travel-essentials", "Tan Zip Travel Pouch", {
    description: "A tan zippered pouch for corralling small essentials inside a larger bag.",
    longDescription:
      "Make it a grab-and-go kit for a charging cable, earbuds and a plug adapter. Keeping these items together makes it easier to switch between a backpack and a work tote.",
    highlights: ["Zip closure", "Tan exterior", "Small-item storage"],
    considerations: [
      "Check the opening against your largest adapter.",
      "Keep liquids separate from electronics.",
    ],
    bestFor: "People who transfer small tech accessories between bags.",
    tags: ["travel", "organization", "bags", "charging"],
    collections: ["smart-travel", "everyday-tech"],
  }),
  product("019", "travel-essentials", "Brown Passport Holder", {
    description: "A brown cover that gives your passport a dedicated place in a travel bag.",
    longDescription:
      "Choose a consistent pocket for the holder so you know where to reach at each checkpoint. A fit that allows quick removal is useful when an official needs to inspect the passport outside its cover.",
    highlights: ["Brown finish", "Passport cover", "Document organization"],
    considerations: [
      "Compare the holder size with your passport format.",
      "Allow for the cover thickness in a zipped pocket.",
    ],
    bestFor: "International travelers organizing documents in a personal item.",
    tags: ["travel", "organization", "brown", "accessories"],
    collections: ["smart-travel"],
  }),
  product("020", "travel-essentials", "Cream Travel Neck Pillow", {
    description: "A cream neck pillow for resting while seated on a plane, train or bus.",
    longDescription:
      "Consider how the back of the pillow will sit against the seat’s headrest. If you travel with just a personal item, plan where the pillow will go when you are walking through the terminal.",
    highlights: ["Contoured neck shape", "Cream color", "Seated rest"],
    considerations: [
      "Check the packed size before a carry-on-only trip.",
      "Review the cleaning instructions for the cover.",
    ],
    bestFor: "Passengers who like a pillow for upright naps on longer journeys.",
    tags: ["travel", "cream", "rest"],
    collections: ["smart-travel"],
  }),

  product("021", "kitchen-dining", "Cream Nesting Bowls", {
    description: "Cream bowls that fit inside one another to share a single spot in the cupboard.",
    longDescription:
      "Use the smaller bowls for measured ingredients and a larger one for mixing or serving. When planning cabinet space, account for the height of the nested stack as well as the width of the largest rim.",
    highlights: ["Nesting design", "Coordinated cream color", "Multiple bowl sizes"],
    considerations: [
      "Check individual capacities against your usual recipes.",
      "Verify microwave and dishwasher suitability before use.",
    ],
    bestFor: "Cooks juggling meal prep and serving in a small kitchen.",
    tags: ["kitchen", "serving", "cream", "storage"],
    collections: ["small-apartment", "dorm-room"],
  }),
  product("022", "kitchen-dining", "Wooden Cutting Board", {
    description: "A wood prep board for slicing bread, chopping herbs and portioning fruit.",
    longDescription:
      "Choose a spot with enough room beside the board for a bowl of prepped ingredients. After washing, let both faces dry before returning the board to a cupboard.",
    highlights: ["Wood grain", "Flat prep surface", "Everyday food prep"],
    considerations: [
      "Check that the board fits your sink for washing.",
      "Follow the recommended oiling and cleaning routine.",
    ],
    bestFor: "Home cooks prepping fresh ingredients on a limited counter.",
    tags: ["kitchen", "wood", "meal-prep"],
    collections: ["small-apartment"],
  }),
  product("023", "kitchen-dining", "Glass Coffee Carafe", {
    featured: true,
    description: "A clear glass carafe for bringing a batch of coffee to the breakfast table.",
    longDescription:
      "The clear sides let you see how much coffee is left before offering a refill. If you plan to brew directly into it, compare the opening and height with your preferred dripper.",
    highlights: ["Clear glass", "Visible coffee level", "Table service"],
    considerations: [
      "Confirm the glass is rated for your brewing temperature.",
      "Check that a cleaning brush can reach the base.",
    ],
    bestFor: "Serving coffee to a few people from a single brew.",
    tags: ["coffee", "glass", "serving", "kitchen"],
    collections: ["small-apartment"],
  }),
  product("024", "kitchen-dining", "Black Pepper Mill", {
    description: "A black mill for grinding whole peppercorns at the stove or dining table.",
    longDescription:
      "Keep the mill on a small dish to catch stray grounds between meals. If you season food as it cooks, grind into a pinch bowl first to keep steam away from the mechanism.",
    highlights: ["Black finish", "Whole peppercorns", "Tableside seasoning"],
    considerations: [
      "Check the refill opening and grind options.",
      "Confirm which spices the mechanism accepts.",
    ],
    bestFor: "Cooks who like to finish each serving with freshly ground pepper.",
    tags: ["kitchen", "black", "meal-prep"],
    collections: ["small-apartment"],
  }),

  product("025", "college-essentials", "Plastic Shower Caddy", {
    description: "A plastic carrier for taking shampoo, soap and other toiletries to a shared bathroom.",
    longDescription:
      "Arrange taller bottles together and leave a spot for the soap dish you use every morning. Back in your room, give wet items a chance to dry before storing the caddy in a cabinet.",
    highlights: ["Plastic construction", "Portable toiletry storage", "Shared-bath routine"],
    considerations: [
      "Check the base for drainage openings.",
      "Compare the compartment widths with your largest bottles.",
    ],
    bestFor: "Students walking between a dorm room and communal showers.",
    tags: ["bathroom", "organization", "storage", "portable"],
    collections: ["dorm-room", "small-apartment"],
  }),
  product("026", "college-essentials", "Canvas Laundry Hamper", {
    description: "A canvas hamper that gives worn clothes a dedicated spot between laundry days.",
    longDescription:
      "Measure the space beside a wardrobe or behind a door with the door fully open. If the laundry room is downstairs, consider how you will carry a full load along with detergent.",
    highlights: ["Canvas fabric", "Laundry storage", "Bedroom organization"],
    considerations: [
      "Check the carrying options for trips to a shared laundry room.",
      "Let damp towels dry before adding them.",
    ],
    bestFor: "Dorm residents collecting a load of laundry in a shared room.",
    tags: ["storage", "organization", "textiles", "laundry"],
    collections: ["dorm-room", "small-apartment", "cozy-bedroom"],
  }),
  product("027", "college-essentials", "Sage Green Water Bottle", {
    description: "A sage green bottle to refill between classes, library visits and workouts.",
    longDescription:
      "Compare the base with your backpack’s side pocket so you can reach for water without opening the main compartment. A mouth that fits under campus refill stations is worth checking if you use them daily.",
    highlights: ["Sage green finish", "Refillable bottle", "Everyday carry"],
    considerations: [
      "Check the lid seal before carrying near books.",
      "Review how to clean the cap and any seals.",
    ],
    bestFor: "Students moving between lectures and the gym.",
    tags: ["sage", "commute", "fitness", "portable"],
    collections: ["dorm-room", "smart-travel"],
  }),
  product("028", "college-essentials", "Black Campus Backpack", {
    featured: true,
    description: "A black backpack for carrying lecture notes, textbooks and everyday tech.",
    longDescription:
      "Lay out a typical day’s books and laptop before deciding how much bag space you need. Pack heavier items close to your back and keep small essentials where you can reach them between classes.",
    highlights: ["Black exterior", "Two-strap carry", "Campus or commute"],
    considerations: [
      "Check the interior dimensions against your largest binder.",
      "Confirm whether you need a separate laptop sleeve.",
    ],
    bestFor: "Students commuting to campus with books and a computer.",
    tags: ["bags", "black", "laptop", "commute", "study"],
    collections: ["dorm-room", "everyday-tech", "smart-travel"],
  }),

  product("029", "health-fitness", "Sage Green Yoga Mat", {
    description: "A sage mat that marks out a spot for yoga and floor stretches at home.",
    longDescription:
      "Lay it out where you can extend your arms without reaching furniture. In a multipurpose room, plan a storage spot near your practice area so the floor is easy to clear afterward.",
    highlights: ["Sage green color", "Dedicated practice surface", "Floor exercise"],
    considerations: [
      "Compare mat thickness with your preferred feel underfoot.",
      "Check grip on your flooring before starting a session.",
    ],
    bestFor: "At-home yoga sessions in a bedroom or shared living room.",
    tags: ["yoga", "fitness", "sage"],
    collections: ["small-apartment", "dorm-room"],
  }),
  product("030", "health-fitness", "Fabric Resistance Bands", {
    description: "Fabric bands for adding resistance to a home or travel exercise routine.",
    longDescription:
      "Choose the band length and resistance to suit the movements you already practice. Keep the set together in a small pouch so it can move from a home workout area to a gym bag.",
    highlights: ["Fabric construction", "Band-based resistance", "Packable workout gear"],
    considerations: [
      "Check the listed resistance for each band.",
      "Inspect seams and fabric for wear before use.",
    ],
    bestFor: "Travelers who want familiar exercise equipment in their luggage.",
    tags: ["fitness", "travel", "portable", "textiles"],
    collections: ["smart-travel", "small-apartment", "dorm-room"],
  }),
  product("031", "health-fitness", "Cork Yoga Block", {
    description: "A cork block for bringing a support surface closer during yoga poses.",
    longDescription:
      "Turn the block onto different faces to find a suitable height for your practice. Set it on a level section of the mat and check that it sits steadily before leaning on it.",
    highlights: ["Cork surface", "Multiple orientations", "Yoga prop"],
    considerations: [
      "Check whether your routine calls for one block or a pair.",
      "Compare the block width with your hand span.",
    ],
    bestFor: "Yoga practitioners who use props during standing or seated poses.",
    tags: ["yoga", "fitness", "neutral"],
    collections: ["small-apartment", "dorm-room"],
  }),
  product("032", "health-fitness", "Cream Exercise Towel", {
    description: "A cream workout towel to keep beside your mat or carry to the gym.",
    longDescription:
      "Set it within reach before starting a floor routine so you can take a quick towel break between sets. For trips to the gym, reserve a separate pocket or bag for the damp towel afterward.",
    highlights: ["Cream color", "Workout accessory", "Mat-side use"],
    considerations: [
      "Check the unfolded size if you want bench coverage.",
      "Review the wash instructions for frequent use.",
    ],
    bestFor: "Gym regulars who pack a separate towel for exercise.",
    tags: ["fitness", "cream", "textiles", "laundry"],
    collections: ["dorm-room", "smart-travel"],
  }),

  product("033", "gifts", "Olive Hardcover Notebook", {
    description: "An olive notebook with a hard cover for journals, project notes or daily lists.",
    longDescription:
      "Start a running index on the first page if you plan to mix meeting notes and ideas. As a gift, tuck a handwritten message inside the cover and leave the pages open for the recipient’s own plans.",
    highlights: ["Olive cover", "Hardcover binding", "Handwritten notes"],
    considerations: [
      "Check the page ruling for writing or sketching.",
      "Review paper suitability for the pens you use.",
    ],
    bestFor: "A practical gift for someone starting a new course or job.",
    tags: ["olive", "study", "workspace", "gifting"],
    collections: ["minimalist-desk", "dorm-room"],
  }),
  product("034", "gifts", "Speckled Ceramic Mug", {
    featured: true,
    description: "A ceramic mug with a speckled finish for a morning coffee or evening tea.",
    longDescription:
      "Pair it with a small bag of a friend’s favorite coffee or a few tea sachets for a personal gift. For someone who brews straight into a cup, check the space below their coffee machine’s spout.",
    highlights: ["Speckled finish", "Ceramic body", "Coffee or tea"],
    considerations: [
      "Compare capacity with the recipient’s usual drink.",
      "Confirm dishwasher and microwave guidance.",
    ],
    bestFor: "A housewarming gift built around a favorite hot drink.",
    tags: ["ceramic", "coffee", "gifting", "kitchen"],
    collections: ["small-apartment", "dorm-room"],
  }),
  product("035", "gifts", "Amber Jar Candle", {
    description: "A candle in an amber jar that adds a warm color accent to a room.",
    longDescription:
      "The amber jar pairs well with wood furniture and cream textiles, even when the candle is unlit. For gifting, check the fragrance notes first, especially if the recipient prefers an unscented space.",
    highlights: ["Amber jar", "Candlelight", "Warm decor accent"],
    considerations: [
      "Use on a heat-safe surface away from bedding and curtains.",
      "Never leave a burning candle unattended.",
    ],
    bestFor: "A host who enjoys candlelight and can use open flames at home.",
    tags: ["lighting", "decor", "gifting"],
    collections: ["cozy-bedroom", "small-apartment"],
  }),
  product("036", "gifts", "Wooden Picture Frame", {
    description: "A wood frame for displaying a favorite photo, postcard or small art print.",
    longDescription:
      "For a personal gift, frame a picture from a shared trip and write the date and place on the back of the print. Check how much of the image sits behind the frame edge before choosing a tightly cropped photo.",
    highlights: ["Wood border", "Photo or print display", "Personalized gift idea"],
    considerations: [
      "Match the visible opening to your print size.",
      "Confirm the mounting options and display orientation.",
    ],
    bestFor: "Turning a shared memory into a move-in or graduation gift.",
    tags: ["wood", "decor", "gifting"],
    collections: ["cozy-bedroom", "dorm-room", "minimalist-desk"],
  }),

  product("037", "beauty-care", "Wooden Hairbrush", {
    description: "A wood hairbrush for a morning routine at the vanity or bathroom counter.",
    longDescription:
      "Look at bristle spacing and flexibility when deciding whether the brush suits your hair texture. Clear loose strands after use and store the brush in a dry spot away from sink splashes.",
    highlights: ["Wood body", "Handheld brush", "Daily hair care"],
    considerations: [
      "Check the bristle material before choosing.",
      "Confirm whether the brush is intended for wet or dry hair.",
    ],
    bestFor: "Someone putting together a simple bedside grooming kit.",
    tags: ["wood", "hair-care", "bathroom"],
    collections: ["cozy-bedroom", "dorm-room"],
  }),
  product("038", "beauty-care", "Pink Makeup Bag", {
    description: "A pink cosmetics bag for keeping daily makeup together inside a tote or suitcase.",
    longDescription:
      "Start with your longest brush or pencil when checking how much room you need. For a quick overnight trip, pack only the products you use in a typical morning and leave space for a small sharpener.",
    highlights: ["Pink exterior", "Cosmetic storage", "Bag-in-bag organization"],
    considerations: [
      "Check the lining care instructions for makeup spills.",
      "Review airport liquid rules before packing toiletries.",
    ],
    bestFor: "Keeping a small makeup routine together on weekend trips.",
    tags: ["makeup", "bags", "organization", "travel"],
    collections: ["smart-travel", "dorm-room"],
  }),
  product("039", "beauty-care", "Round Gold Tabletop Mirror", {
    description: "A round mirror with a gold-tone frame for a dresser or small vanity.",
    longDescription:
      "Position the mirror near a window with daylight falling toward your face. If you use a desk as a vanity, mark out the base footprint first to see how much writing space will remain.",
    highlights: ["Round mirror", "Gold-tone frame", "Tabletop placement"],
    considerations: [
      "Check the mirror height from your seated position.",
      "Confirm the magnification if you need a close-up view.",
    ],
    bestFor: "Creating a makeup spot without mounting a mirror on the wall.",
    tags: ["makeup", "gold", "decor"],
    collections: ["cozy-bedroom", "small-apartment", "dorm-room"],
  }),
  product("040", "beauty-care", "Cream Claw Clip", {
    description: "A cream hair clip for a quick twist or a half-up style.",
    longDescription:
      "The amount of hair you want to gather matters as much as its length when choosing a clip. Compare the jaw opening with a clip you already use for a similar style.",
    highlights: ["Cream color", "Claw closure", "Half-up styling"],
    considerations: [
      "Check tooth spacing against hair thickness.",
      "Allow space in your bag so the teeth are not crushed.",
    ],
    bestFor: "Keeping hair out of the way during a morning routine or study session.",
    tags: ["hair-care", "accessories", "cream"],
    collections: ["smart-travel", "dorm-room"],
  }),
];
