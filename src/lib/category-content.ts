// src/lib/category-content.ts
// Unique, UAE-specific FAQ content per category (3 Q&A each, 60 categories).
// Written for EasyFinder category landing pages. Validated: no invented
// figures or prices, no outcome promises, no duplicate questions corpus-wide.
// When extending: keep questions concrete/process-focused, answers 45-80 words.

export type Faq = { q: string; a: string };
export const categoryFaqData: Record<string, Faq[]> = {
  "ac-repair-maintenance": [
    {
      q: "My AC is running but not cooling in Dubai summer: what is usually wrong?",
      a: "The usual culprits are dirty evaporator coils or clogged filters, low gas from a slow leak, a failing compressor capacitor, or duct insulation that has broken down in the roof space. A competent technician measures temperatures at the unit and the grille to find the fault instead of immediately topping up gas — repeated gas refills without leak detection means the real problem is unfixed.",
    },
    {
      q: "How often should AC and ducts actually be serviced in the UAE?",
      a: "With near-constant summer running, most manufacturers and consultants recommend a professional service before the hot season, with filter cleaning far more often in dusty months. Duct cleaning intervals depend on construction activity nearby and household factors, not a fixed rule. Ask for a service report listing coil condition, gas pressure, drain flow and capacitor health, so you can compare between companies.",
    },
    {
      q: "Who pays for AC repairs in a rented UAE property — tenant or landlord?",
      a: "It depends on your tenancy contract and who caused the fault: structural failures, aging equipment and ductwork are usually landlord responsibility, while neglect like never cleaning filters or a damaged remote can land on the tenant. Report failures in writing early. For chiller-free or district-cooling buildings, confirm whether the plant company's service covers your unit's fan coil or the landlord's contractor handles it.",
    },
  ],
  "aluminum-glass-works": [
    {
      q: "How do I check an aluminium and glass workshop before ordering windows or partitions?",
      a: "Visit the workshop if you can, because profile thickness and hardware quality separate a proper fabricator from an assembler. Ask which profile system they use and exactly what glass is specified, tempered, laminated or double glazed, since thin single glass in a villa creates heat and safety problems. Confirm whether installation, sealing and ironmongery are included, or quoted as extras after the frames arrive.",
    },
    {
      q: "Can I install glass canopies, enclosures or partitions without approval in the UAE?",
      a: "External work such as canopies, balcony enclosures and facade glazing generally needs community or municipal approval, and apartment interiors may need management sign-off, especially where fire routes are involved. A proper fabricator supplies shop drawings and confirms safety glazing requirements. Get the approval route confirmed before the glass is cut, because bespoke cut glass cannot be returned or refunded when an authority objects.",
    },
    {
      q: "What is included in an aluminium and glass quote, and what costs extra?",
      a: "The quote should specify the profile series, glass type and thickness, hinges, locks and closers, sealants and tracks, manufacture, delivery and installation. Extras usually include removing old frames, making good the opening, insect screens, integrated blinds, custom powder-coat colours and access for high-level work. Ask whether final site measurements were taken after flooring and plastering are complete, since early measurements miss tile thickness and ruin fits.",
    },
  ],
  "appliance-repair": [
    {
      q: "Should I use a brand service centre or an independent repair shop?",
      a: "While an appliance is under manufacturer warranty, unauthorised repairs can void it, so use the brand's service centre first. After that, independent workshops are often cheaper and faster, but ask whether the technician has repaired your specific brand and model before. Request a call-out charge, a written diagnosis and a repair quote before authorising work, and check the workshop's trade licence. Reviews naming your exact appliance type are more useful than star ratings.",
    },
    {
      q: "Why do appliances fail so often in the UAE?",
      a: "Constant heavy use, dust, hard water scaling in washing machines and dishwashers, and long compressor runtimes in summer shorten appliance life here. That means spare parts for older models may have to be imported, so ask about part availability and the realistic wait before work starts. For fridges, freezers and built-in ovens in Dubai villas, also have the technician check whether water pressure, ventilation or cooling around the unit is contributing to the fault.",
    },
    {
      q: "What should a repair quote include before I agree?",
      a: "A clear quote separates the call-out and diagnosis charge, labour, and each spare part, and states whether the call-out fee is deducted if you proceed with the repair. Ask how long the workmanship warranty runs for that specific fix, and whether parts are new, refurbished or used. Confirm the technician will test the appliance with you present after the work, and keep the itemised invoice for any insurance or home warranty claim.",
    },
  ],
  "bakeries": [
    {
      q: "How do I choose a trustworthy bakery in the UAE?",
      a: "Look for municipality food control approval, and in Dubai ask to see the outlet's inspection record and approval number. Licensed bakeries happily show food handler health cards for their staff. For custom cakes, ask for photos of recent orders made for real customers rather than stock images, and read reviews from residents in your area. Verified providers on EasyFinder have documented trade licences, which is a sensible starting point.",
    },
    {
      q: "Can I order cakes or Arabic sweets for delivery during Ramadan?",
      a: "Most bakeries take phone or WhatsApp orders, but pre-iftar delivery slots fill quickly in Ramadan, so book early in the month and confirm the exact handover window. Many bakeries shift most activity to after iftar, which changes driver availability and kitchen lead times. If you are gifting across emirates, ask whether your address falls inside their delivery zone, since service areas often stop at the emirate border.",
    },
    {
      q: "What should a custom cake quote actually cover?",
      a: "Ask the bakery to break the price into cake size, flavour, decoration complexity and delivery separately, so you know what changes when you tweak the design. Clarify whether eggless, reduced sugar or nut-free versions cost extra, and whether stands, candles and message plates are included. For themed cakes, confirm how far ahead the design must be locked in before production begins, because decoration time is often the real constraint.",
    },
  ],
  "barbers": [
    {
      q: "How do I find a barber in the UAE who delivers what I want first time?",
      a: "Book with a named barber rather than the shop: read reviews that mention your exact service (skin fade, scissor cut, beard shaping), bring reference photos taken from your own head shape, and state your grow-out time. Most UAE barbershops let you reserve a specific chair via WhatsApp, and shops that show their barbers' work on social media are easier to match than anonymous chains.",
    },
    {
      q: "What is the difference between a salon-style barber and a traditional barber in the UAE?",
      a: "Classic barber shops focus on clipper work, fades, hot-towel shaves and beard lines at modest prices with walk-in culture. Grooming lounges add facials, hair colouring and treatments at premium prices with booking-only chairs. Neither is automatically better — pick by the service you need, and check whether the price shown is for the cut alone or the full beard-and-towel combo.",
    },
    {
      q: "Are kids, seniors and home visits catered for at UAE barbershops?",
      a: "Most shops cut children's hair, and several run quiet hours or kids-only chairs to manage unruly cuts. Home visits for seniors and care patients are offered by a growing number of mobile groomers — expect a travel fee and a booked window. If mobility is the issue, ask specifically for a mobile barber rather than hoping a walk-in shop will travel.",
    },
  ],
  "car-ac-repair": [
    {
      q: "How do I find a reliable car air-conditioning garage in the UAE?",
      a: "Ask whether the garage repairs compressors or defaults to replacing them, since a replacement costs far more and is often unnecessary. A good workshop measures pressures, leak tests and inspects the condenser before quoting, rather than selling a regas first. Read recent reviews that mention your make of car. Workshops in Dubai, Sharjah and Ajman industrial areas handle this work constantly, so name your model when you call.",
    },
    {
      q: "Why does my car's AC stop cooling in summer, and what should happen at the workshop?",
      a: "Extreme heat pushes systems hard, and weak cooling usually traces back to a dirty condenser, a failing fan, a blocked cabin filter or low refrigerant from a slow leak, not a dead compressor. Expect the technician to measure pressures, run a leak test and inspect the condenser fins. A refill alone rarely fixes a leak, so ask what caused the loss instead of paying for top-ups every season.",
    },
    {
      q: "What is the difference between a regas and a full AC repair?",
      a: "A regas refills refrigerant and may include a basic leak check. A full repair covers proper diagnosis plus replacement of the failed part, such as the compressor, condenser, expansion valve, blower motor or magnetic clutch, with labour, evacuation, fresh refrigerant and a pressure test afterwards. Ask whether the quote includes evacuation before refilling, whether parts are new or reconditioned, and what warranty covers the part fitted.",
    },
  ],
  "car-detailing": [
    {
      q: "What is the difference between a mobile detailer and a workshop detailing centre?",
      a: "Mobile detailers come to your villa or office with a water tank and power supply, which suits busy residents, though they work in dust and heat. Workshop centres have shaded or indoor bays, lifts and better conditions for paint correction. Either way, ask for recent photos from the current season, since summer results look very different in direct sun, and insist on a written service list before you book a slot.",
    },
    {
      q: "What should I ask before booking ceramic coating or paint protection in the UAE?",
      a: "Ask whether the coating is applied indoors, since dust and extreme heat ruin application conditions, and ask which brand of product is used and whether the warranty comes from the manufacturer or only from the shop. Clarify how many layers are applied and what maintenance the coated car needs afterwards. A serious detailer will also warn you about legal limits on glass tint rather than bundling in maximum darkness.",
    },
    {
      q: "What does a typical full car detailing package include?",
      a: "Most packages cover exterior wash, wheel and arch cleaning, clay bar decontamination, machine polishing and wax, plus interior vacuuming, seat and carpet shampoo and dashboard conditioning. Engine bay cleaning, headlight restoration, pet hair removal and steam sanitisers are commonly charged as extras. If your interior has heavy sand staining, say so when booking, because the price can change, and confirm the quote covers the full list, not just a wash.",
    },
  ],
  "car-electrical": [
    {
      q: "How do I choose a car auto electrician who can actually diagnose faults?",
      a: "Ask what diagnostic tools they use, because modern faults need a proper scanner and wiring diagrams, not a test light and guesswork. Ask for examples of faults they traced after other workshops gave up, especially on your make. A competent auto electrician explains the stored fault codes and planned tests before quoting. Be cautious of anyone who immediately blames the engine computer, since that is the expensive last resort, not the first one.",
    },
    {
      q: "Why do car electronics fail so often in the UAE, and can parts be repaired instead of replaced?",
      a: "Heat and dust shorten the life of batteries, alternators, sensors and wiring, and parts for some imported models are not always in local stock. A good auto electrician can repair components such as blower resistors, window regulators or instrument clusters instead of selling whole new units, which saves a lot. Ask them to test wiring, fuses and earths before ordering expensive parts, and confirm part lead times first.",
    },
    {
      q: "Which jobs does an auto electrician handle, and when do I need a specialist workshop?",
      a: "Auto electricians cover battery and alternator faults, starter motors, damaged wiring, immobiliser problems, remote starts, dashcam and audio installs, lighting upgrades and sensor diagnostics. Faults needing manufacturer software, key programming or module flashing are often better left to a brand specialist. Before booking, ask whether they can read your car's systems at all, and get part prices in writing, since electrical quotes change once the true fault is found.",
    },
  ],
  "car-rentals": [
    {
      q: "What should I check in the rental contract before driving off?",
      a: "Look for the mileage limit, insurance excess (the amount you pay for damage), who can legally drive (additional driver fees), and what happens on breakdown outside the city. Photograph the car's existing damage with timestamps before collection — dated photos settle almost every return dispute. Confirm whether Salik toll charges pass through to you and how, since unbudgeted toll administration fees are a common complaint.",
    },
    {
      q: "Can tourists rent a car in the UAE without a local licence?",
      a: "Visitors from many countries can drive on a valid home licence or an international driving permit for the short term, but rental companies differ on minimum age, licence held-for duration, and which nationalities need an IDP. Have your passport, visa page and licence ready when booking, and send photos ahead so the counter cannot surprise you at pickup.",
    },
    {
      q: "Long-term or monthly rental: what should be included?",
      a: "Monthly contracts in the UAE commonly bundle basic maintenance, but clarify whether tyres, accident repair and annual testing are included or billed to you, and who handles a replacement car while yours is in the workshop. Registered vehicle, valid insurance and a written contract in your language are basics. A deposit or post-dated cheque practice varies by company, so ask before signing.",
    },
  ],
  "car-tinting": [
    {
      q: "How do I pick a tint shop whose work will not bubble or fade within a year?",
      a: "Ask which film brand they use and whether the warranty is registered with the manufacturer, not just promised verbally by the shop. Cheap dyed films fade and turn purple under UAE sun, so ask about heat rejection rather than only darkness. Inspect finished cars at the shop in daylight, checking the edges and the rear window curve for creases or lifted film, and read recent reviews that mention fading.",
    },
    {
      q: "What rules apply to car window tint in Dubai and the other emirates?",
      a: "RTA rules in Dubai limit how much light the front side windows may transmit, and the windscreen is the strictest. Requirements are broadly similar across the emirates but inspection practice differs, so ask the shop to confirm the current rule for your emirate before booking. A reputable shop will tell you which shade passes inspection rather than selling you the darkest film available.",
    },
    {
      q: "What does a full car tint job include, and what costs extra?",
      a: "A full job usually means the front doors, rear windows and the rear screen, with a windscreen sunstrip quoted separately. Ask whether removing old tint is included, whether rear demister lines are handled carefully, and what the warranty covers for bubbling or peeling. Premium ceramic films cost noticeably more than dyed film but hold up far better in heat, and ask for the film name written on your receipt.",
    },
  ],
  "car-wash": [
    {
      q: "Waterless and mobile car washes: how do they actually work?",
      a: "Mobile crews come to your parking spot with rinseless or low-water products, using microfibres and lubricants that lift dirt without a hose. They are quick for regular maintenance washes, but a heavily sand-caked car risks swirl marks without a pre-soak — say how dirty the car is when booking, and ask whether the crew uses a two-bucket method and their own water supply.",
    },
    {
      q: "Is automatic brush washing bad for my car's paint?",
      a: "Friction brush tunnels are the most likely to add swirls and nick trim; brushless jet washes and hand wash stations are gentler. For dark or polished paint, hand wash with grit-safe gloves matters more than price. Many petrol-station washes in the UAE are fine for the body but skip wheel wells and sills, where salt and sand collect, so inspect after.",
    },
    {
      q: "What is the difference between a car wash and full detailing?",
      a: "A wash cleans surfaces. Detailing corrects them: clay bar, machine polishing to remove swirls, paint sealant or ceramic coating, interior shampoo, engine-bay cleaning. Results depend heavily on the operator's machine-polishing skill, so check close-up before-and-after photos under sunlight, not showroom lighting. A genuine detailer explains coating layers and aftercare instead of promising one wash lasts a year.",
    },
  ],
  "carpenters": [
    {
      q: "How do I judge a carpenter or joiner before commissioning fitted furniture?",
      a: "Look for installed pieces, not workshop photos: ask for projects in homes similar to yours, open the doors they made, and check edge banding, hinge alignment and finish consistency. Ask what material they will actually use — MR-MDF for kitchens and bathrooms versus plain MDF — and insist it is named in the quote, because substitution after order is the classic dispute.",
    },
    {
      q: "What realistically takes longer for custom joinery in the UAE: making it or installing it?",
      a: "Fabrication happens in the workshop and installation in your home takes a day or two, but the overall lead time is dominated by workshop queue and site preparation. Expect several weeks for fitted wardrobes or kitchens rather than days. Accurate on-site measurements before cutting is the step that prevents rework — a carpenter who measures twice and installs once is the cheap one.",
    },
    {
      q: "What should a furniture repair or refinishing quote specify?",
      a: "Say what is being done: structural repair, filler and re-veneer, sanding back or simply a new coat of paint, and what finish grade you will get compared with the original. Veneer matching, colour matching to existing pieces and on-site spraying conditions change results a lot. A specialist who works on solid wood and veneer will explain the difference instead of quoting the same price for both.",
    },
  ],
  "catering-services": [
    {
      q: "How do I vet a catering company for an event in the UAE?",
      a: "Ask for the caterer's municipality food control approval and the food safety inspection grade, and expect kitchen and service staff to carry valid health certificates, which food handlers here are required to hold. Request a tasting before committing to a large order, check events of similar size they have run, and ask how hot and cold food are held during transport. Halal sourcing and clear allergen information should be confirmed without you having to push.",
    },
    {
      q: "What changes when catering an outdoor event in the UAE?",
      a: "Outdoor serving during the hot months is a food safety challenge, so good caterers keep cold dishes chilled and hot dishes held hot, shorten serving windows, and provide shaded or covered service areas. Public or community events may need permits from the municipality or venue authority, so clarify who obtains them. During Ramadan, plan menus and timings around iftar, when traffic, staffing and guest arrival patterns all shift.",
    },
    {
      q: "What is usually included in a catering quote?",
      a: "Ask whether the price covers service staff, crockery, cutlery, glassware, buffet setup and clearance, delivery and an on-site supervisor, or whether these appear as extras later. Confirm the headcount basis, the final headcount deadline, and what you pay if numbers fall. Live cooking stations, premium beverages, late service and extra serving rounds typically move the price, so pin down exactly what the quoted figure includes before signing.",
    },
  ],
  "cleaning-services": [
    {
      q: "Should I hire a cleaning company or an individual maid service in the UAE?",
      a: "Licensed companies provide insured, background-checked staff, backups when someone calls in sick, and a complaint channel — worth it for deep cleans, move-in cleans and regular weekly service. Informal individuals are cheaper but carry no accountability, and using unlicensed domestic labour in a company context can create problems. If a company cannot name the agency it operates under, treat that as a red flag.",
    },
    {
      q: "How should I prepare my home before a deep clean crew arrives?",
      a: "Clear valuables and documents into one room, mention pets, and flag problem areas like hard-water scale, kitchen grease or balcony dust so the crew brings the right chemicals and machines. For villa deep cleans, ask whether outside areas, duct grilles and lights are included. If you want cupboards and inside fridges done, say so — many crews exclude interiors unless listed.",
    },
    {
      q: "What is normally included in a move-out or post-construction clean?",
      a: "The standard scope is walls and frames, all floors, bathrooms descaled and disinfected, kitchen cabinets inside and out, window glass within reach, and removal of construction debris dust. Paint splatter on floors, silicone removal and external villa glass are often extras. If your deposit depends on the clean, tell the cleaners it is for building handover — experienced crews will treat snag-prone areas differently.",
    },
  ],
  "curtain-installers": [
    {
      q: "How do I choose a curtain maker or installer in the UAE?",
      a: "Visit the showroom and handle the fabrics, because thin imported materials fade quickly in the local sun and thin linings show light through them. Ask which blackout, dimout or sunscreen fabrics suit your window orientation, and request sewn corner samples rather than catalogue photos. Check the trade licence, read reviews about stitching and finishing, and ask whether sewing happens in their own workshop or is outsourced, since that changes quality control.",
    },
    {
      q: "Do I need approval for external blinds or balcony shades in a Dubai apartment?",
      a: "Exterior roller screens, balcony shading or anything fixed to the building facade usually needs building management or community approval, because it changes the visible exterior, and some communities prohibit external additions altogether. Inside the unit, check your tenancy restoration clauses before drilling into stone or plaster. For tall windows, ask whether the installer brings proper access equipment instead of improvising with ladders or furniture on site.",
    },
    {
      q: "What should a curtain quote cover before you agree?",
      a: "The quote should specify the exact fabric and lining, rails or tracks, brackets and wall fixings, site measurement and fitting labour, and confirm whether the curtains are made and supplied by the company. Ask how the price changes if windows turn out non-standard, and whether motorised curtains need a separate electrician and power points. Get the sewing lead time in writing, since factory turnaround slows sharply before festive seasons.",
    },
  ],
  "digital-marketing": [
    {
      q: "How do I choose a digital marketing agency in the UAE that actually delivers?",
      a: "Ask for case studies with clients you can contact, not vague screenshots, and check whether the work was done in-house or outsourced. Ask who works on your account day to day and what exactly gets reported, including how leads are tracked. Be sceptical of cheap retainers that amount to social posts while being sold as performance marketing, and insist on access to your own ad accounts.",
    },
    {
      q: "Do UAE rules affect what I can advertise online?",
      a: "Certain sectors face advertising oversight: property advertising needs proper permits and accurate details, financial and health claims are scrutinised, and paid influencer promotion requires the relevant licence. Ad platforms also run their own verification for UAE advertisers. A competent agency knows which of your ads need documentation before launch rather than after rejection, and builds that paperwork into the campaign timeline.",
    },
    {
      q: "What should I expect from a monthly marketing retainer?",
      a: "A retainer should list deliverables: campaigns managed, hours of content and posts, reporting cadence, response times and who handles your account. Ad spend is paid separately to the platforms, never hidden in the fee. Landing pages, video production, design revisions beyond the agreed limit and SEO are commonly extras. Get the deliverables list written into the contract, because scope creep turns a good retainer into a quiet money drain.",
    },
  ],
  "document-clearing-pro": [
    {
      q: "How do I know a document clearing service is legitimate?",
      a: "Recognised service centres operate under government approvals, such as Amer centres in Dubai or Tasheel and Tadbeer centres for labour-related services, and licensed typing offices can process known transaction types. Ask which specific applications they will submit and through which official channel. Compare the government fee, which is fixed and published, against the agent's own service charge, and treat any promise of guaranteed approvals as an immediate red flag.",
    },
    {
      q: "What is the usual order of steps for a visa renewal in Dubai?",
      a: "The common route runs a medical fitness test at an approved centre, then the renewal or status change application through an official channel or typing centre, then Emirates ID biometrics at an ICP centre, then the digital or physical status. Channels and steps change as services move online, so confirm the current process for your visa type and sponsor category before paying anyone. A good clearing service walks you through the exact sequence first.",
    },
    {
      q: "What should a document clearing service charge actually include?",
      a: "Ask for the costs split in writing: government fees, typing centre charges, medical and Emirates ID fees, courier costs and the agent's own service charge. Understand what no agent can include: approval decisions stay with the authorities, and a service charge cannot force a faster outcome. Confirm how your originals and passports are handed back, and whether the price changes if an application is rejected and must be refiled from scratch.",
    },
  ],
  "driving-instructors": [
    {
      q: "How do I find a legitimate driving instructor in Dubai?",
      a: "In Dubai, learning to drive must go through driving institutes approved by the RTA, and instructors are employed by those institutes rather than operating privately. Choose the institute carefully, because instructor assignment runs through them, and you can request a different instructor or a male or female instructor during the course. Check the institute's reputation for patience and test preparation rather than any claims about passing rates.",
    },
    {
      q: "Should I take driving lessons in Dubai or a cheaper emirate?",
      a: "Institutes in Sharjah and Ajman often charge less, but your licence is handled in the emirate where you train and test, and transferring files mid-course is slow and awkward. If you intend to test in Dubai, practise on Dubai roads so you know the roundabouts, highway merges and test routes you will face. Confirm which institute manages your file, theory assessment and vehicle test before paying anywhere.",
    },
    {
      q: "What does a driving course package include, and what costs extra?",
      a: "Compare packages by what each lesson hour covers: institute car and fuel, pick-up and drop-off service, theory and virtual driving test preparation, and internal or mock assessments. Extra practice hours, switching between automatic and manual transmission, and intensive short-course formats are usually priced differently. Ask before booking how an expired file or a failed test affects the package, and how missed or cancelled lessons are handled and rebooked.",
    },
  ],
  "electricians": [
    {
      q: "Do electrical jobs in my Dubai apartment need approvals, and who arranges them?",
      a: "Anything beyond replacing fittings — adding circuits, moving DB boards, changing loads — can require approvals from the community developer and, for villas, DEWA-related processes. A qualified electrician experienced in your area will tell you unprompted when a job needs a NOC or a regulator-approved contractor, and only hand-painted socket additions should ever be done as simple DIY-free work by a competent person.",
    },
    {
      q: "Emergency electrical fault at night: what is the right first move?",
      a: "Kill the affected circuit at the breaker, do not touch wiring with wet hands, and call a 24-hour emergency electrician. If the fault is on DEWA's side of the meter or you smell burning from the meter cabinet, contact DEWA rather than a private contractor. For tripping that repeats, ask the electrician to diagnose the cause — often a faulty appliance or overloaded circuit — instead of just resetting.",
    },
    {
      q: "How do I vet an electrician for home work in the UAE?",
      a: "Ask which regulatory scheme their firm is approved under for your emirate, and for similar completed jobs you can contact. For anything permanent, insist on proper trunking, correct cable sizing and labelled breakers — visible workmanship quality predicts hidden workmanship. Get a written quote naming materials, and refuse anyone who suggests bypassing your building's approvals because it 'usually passes inspection'.",
    },
  ],
  "elevator-maintenance": [
    {
      q: "How do I choose an elevator maintenance company in Dubai?",
      a: "Elevator contractors in Dubai are approved and classified under the municipality's elevator safety regime, so ask which approval category the company holds and whether its technicians sign the maintenance logbook and hold the relevant certifications. In other emirates, ask for the equivalent approvals and the trade licence. Compare firms by their trapped-passenger call-out record and references from buildings of similar age and traffic to yours.",
    },
    {
      q: "Who is responsible when a lift breaks down in my building?",
      a: "In apartments, lift maintenance falls on the owners' association or the building management, funded through service charges, so report faults through them and ask whether the building contract includes a committed call-out response. In a villa with a private lift, you carry that responsibility yourself, so keep the maintenance contract and logbook accessible. If failures repeat, request the service records and ask the contractor for the root-cause report before renewing.",
    },
    {
      q: "What should an elevator maintenance contract include?",
      a: "Compare contracts by planned service visit frequency, who supplies spare parts and on what terms, emergency call-out charges, and which major components such as ropes, drives or control boards are excluded. Confirm that statutory inspection support and logbook entries are covered, and ask whether controller software updates are included. Cosmetic items like cabin lighting, mirrors and interior panels are commonly excluded, so get the exclusions written out before signing.",
    },
  ],
  "event-planners": [
    {
      q: "How do I vet an event management company for a corporate event in the UAE?",
      a: "Ask for corporate events of similar size and format that you can verify, and confirm the pitching team will actually run your event. Ask how they bill, because a flat management fee versus a margin on every supplier changes your budget significantly. Check the trade licence covers event management, and ask which venues and suppliers they work with regularly in your emirate, since those relationships smooth approvals and logistics.",
    },
    {
      q: "Do corporate events in the UAE need permits or government approvals?",
      a: "It depends on the setup: outdoor and desert or beach events, drone displays and pyrotechnics involve authorities, while many venues handle their own permits for indoor functions. Trade shows at exhibition centres work through the venue's own process. Ask the planner early which approvals the venue covers and which fall to you, and budget lead time, because approvals move far slower than most clients expect.",
    },
    {
      q: "What does an event management quote cover, and what do suppliers cost separately?",
      a: "Event management covers concept, venue sourcing, approvals, budget control, supplier booking, on-site production, staffing and the run of show. Staging, audio-visual, catering, branding, entertainment and decor are quoted separately, either passed through at cost with a fee or with a margin, so ask which model applies. Get clarity on who receives supplier payments before signing, because that arrangement is where disputes usually start.",
    },
  ],
  "flower-shops": [
    {
      q: "How do I find a florist in the UAE that delivers genuinely fresh flowers?",
      a: "Check recent social posts rather than old styled shoots, and pick a shop inside your delivery area so stems spend less time in transit heat. Ask what is locally grown versus imported, since imported stems usually last longer in the warmth but cost more. Ask their substitution policy too, because a florist who swaps sold-out stems without asking is the most common complaint from senders.",
    },
    {
      q: "How does flower delivery work across emirates, and can I order same-day?",
      a: "Most florists cut off same-day orders in the early afternoon, and delivery windows widen in peak heat to protect the flowers. Cross-emirate delivery usually means a courier and costs more than in-city delivery, so order a day ahead for Abu Dhabi or the northern emirates. For weddings and funerals, confirm the exact venue entrance, since large venues often redirect deliveries to a service area.",
    },
    {
      q: "What do I actually get for the price of a bouquet?",
      a: "Expect the listing to state the stem types, approximate size, whether a vase and card are included, and whether delivery is charged on top, because shops vary widely in fillers and wrapping. Ask whether the vase stays with the bouquet and what a medium looks like in person. For events, get a written item list per arrangement, and ask for a photo of a comparable past order before you pay.",
    },
  ],
  "furniture-assembly": [
    {
      q: "How do I find someone safe and trustworthy to assemble flat-pack furniture at home?",
      a: "Check reviews that mention flat-pack brands and confirm the assembler brings proper tools. Ask whether wall anchoring of wardrobes and shelving is included, because fixing heavy items into hollow partition boards without the right anchors is a common failure in UAE apartments. Agree a fixed price per item before the visit rather than an open hourly rate, and ask about the minimum call-out charge for small jobs.",
    },
    {
      q: "Will a furniture assembler come on a weekend or evening, and how soon?",
      a: "Many independent assemblers work evenings and weekends because that is when residents are home, though Friday timings shift around family hours. Turnaround in Dubai, Sharjah and Ajman is often a day or two, longer in outlying northern areas. Book as soon as the delivery arrives, because flat-pack boxes pile up and small fittings get lost or swept away by the cleaner before the job starts.",
    },
    {
      q: "What does a furniture assembly price include, and what costs extra?",
      a: "A quote normally covers unboxing, assembly, packaging removal and placing the item where you want it. Extras typically include wall anchoring and stud detection, dismantling old furniture, carrying boxes upstairs, and sourcing any missing fittings. The delivery of the furniture itself is not included. Ask whether multiple items attract a bundle rate, which most assemblers offer, and check whether the quote covers re-mounting doors or handles properly.",
    },
  ],
  "garage-car-repair": [
    {
      q: "Should I use an authorised agency or an independent garage in the UAE?",
      a: "Agencies protect warranty work and software updates but charge premium labour rates. Independent garages that specialise in your make often cost far less and many keep service records that satisfy warranty requirements for routine servicing. A common pattern is agency work during the warranty period, then a well-reviewed independent specialist afterwards. Check the garage has proper lifts, diagnostic tools for your brand, and a printed warranty on parts and labour.",
    },
    {
      q: "Where do most people in Dubai actually get bodywork and spray painting done?",
      a: "Areas like Al Quoz, Sharjah's industrial zones and Ras Al Khaimah's workshop areas host large clusters of body shops at noticeably lower rates than Dubai mall-adjacent garages. The trade-off is distance and variable standards, so vet carefully: ask for photos of finished work in your exact colour and panel type, and confirm the spray booth is dust-controlled. Many shops offer pick-up and delivery within the emirate.",
    },
    {
      q: "What should a repair quote include before I authorise work?",
      a: "A proper quote itemises parts (new, reconditioned or used — ask which), labour hours, and estimated completion, with any additional faults found during diagnosis listed separately for your approval. If a garage cannot show old removed parts on request, walk away. For insurance-related repairs, the workshop's ability to deal directly with your insurer matters, so ask before booking.",
    },
  ],
  "general-contractor": [
    {
      q: "What paperwork should a general contractor in the UAE show before I hire them?",
      a: "Ask for the trade licence (check the activity listed on it covers the work you need), and for any work touching structure or services, evidence they can obtain the required NOC and approvals from the relevant authority or free-zone authority. A serious contractor will also show previous completed projects in your area and provide a written contract with stage payments.",
    },
    {
      q: "Who handles municipality and community approvals for renovation work?",
      a: "In most cases the contractor submits drawings and gets approvals on your behalf, but the NOC usually needs the owner's signature and sometimes the developer's engineering department reviews the plans first. Budget extra days for approval before any labour starts — reputable contractors in the UAE build approval time into the schedule instead of promising work can begin immediately.",
    },
    {
      q: "How should payment be structured for a fit-out or renovation contract?",
      a: "Stage payments tied to completed milestones are the norm: a deposit to mobilise, then payments at agreed completion points, with a final retention released after snagging. Avoid large upfront sums. The written quote should state materials (brand and grade), what is excluded such as approval fees, and a snagging period — vague 'materials as per site standard' lines are where disputes start.",
    },
  ],
  "generator-repair": [
    {
      q: "How do I find a generator technician who will not overcharge me?",
      a: "Look for technicians who can name likely faults before quoting and who service recognizable brands such as Perkins, Cummins or Kohler engines. Ask whether the engineer is an employee or a subcontractor, and check reviews that mention specific generator models. Confirm the call-out fee and labour rate over the phone before the visit, especially for emergency weekend or holiday attendance, because those rates often differ sharply from weekday ones.",
    },
    {
      q: "My standby generator will not start during a power cut. What usually goes wrong and how fast can help arrive?",
      a: "Most standby failures come from flat starting batteries, stale fuel, contaminated filters or clogged fuel lines, because lightly used sets fail from neglect more than breakdown. Ask whether the company keeps technicians and common filters and batteries stocked in your area, because response times vary widely across the emirates. A technician who stocks parts can often finish the same visit, while a distant warehouse adds days.",
    },
    {
      q: "What should a generator service contract include?",
      a: "A proper contract covers scheduled servicing: oil and filter changes, coolant and belt inspection, battery checks and testing under load, since standby sets fail silently between services. Confirm the number of visits, emergency call-out charges outside contract hours, which parts are excluded, and whether the automatic changeover switch is tested too. Ask for a written report after each visit, because that history reveals which unit needs replacing before it fails for real.",
    },
  ],
  "gift-shops": [
    {
      q: "How do I choose a gift shop for a corporate order in the UAE?",
      a: "Ask for physical samples of anything you plan to brand, because catalogue photos often overstate material quality. Check the trade licence and ask whether logo printing or engraving is done in-house or subcontracted, then request photos of previous branded batches delivered to real clients. A supplier who issues a written artwork proof and a realistic production timeline is more dependable than one who only promises speed over WhatsApp.",
    },
    {
      q: "How early should I order gifts for Eid, National Day or wedding season?",
      a: "Personalised production and delivery stretch badly around Eid, National Day and the wedding season, so confirmed orders with branding should be placed weeks ahead, not days. Ask whether the shop delivers across emirates, since some charge more or decline Sharjah, Ajman and northern addresses. During Ramadan, working hours shrink and courier slots tighten, so confirm the pickup or delivery window in writing before payment rather than after.",
    },
    {
      q: "What should be included in a personalised gift price?",
      a: "Ask whether the quoted price covers the item itself, the engraving or printing, packaging, ribbons and any message cards, since finishing touches are often added late and invoiced separately. Clarify the minimum order quantity per design and whether mixing different items inside one gift set changes the price. Confirm who replaces misprinted or damaged pieces, and whether replacements come from the shop or the third-party print partner.",
    },
  ],
  "gypsum-false-ceiling": [
    {
      q: "How do I choose a gypsum ceiling contractor who delivers clean work?",
      a: "Ask to see finished ceilings where you can judge the cornices, curtain boxes and light cut-outs, because finishing quality shows immediately. Confirm the framing uses galvanised steel sections rather than timber, since timber moves and cracks in the humidity. Ask who employs the fixers. If the same contractor also paints, get the ceiling-to-paint handover written down, because paintwork cracks are the classic blame-shifting fight between trades.",
    },
    {
      q: "Does a false ceiling job in an apartment need building approval, and how long does a room take?",
      a: "Most UAE buildings require contractor registration, protection of common areas and work during permitted hours, and management may take a deposit. A bedroom-sized ceiling takes a few days to frame and board, then longer for jointing, sanding and painting, and the dust is unavoidable. Ask about dust screens and whether the crew moves furniture, and avoid scheduling the job immediately before a move-in date.",
    },
    {
      q: "What is included in a gypsum false ceiling quote, and what costs extra?",
      a: "A basic quote covers galvanised framing, gypsum boards, fixing, taped jointing and a skim ready for paint, usually priced per square metre. Common extras are moisture-resistant boards for bathrooms and kitchens, acoustic insulation, curtain boxes, cove lighting recesses, access hatches and downlight cut-outs, plus the painting itself. For replacements, ask whether removing the old ceiling and clearing debris is included before comparing contractor rates.",
    },
  ],
  "interior-designer": [
    {
      q: "What is the difference between an interior designer and an interior fit-out contractor?",
      a: "A designer produces the concept, layouts, material selections and drawings. A fit-out contractor executes them. Some firms in the UAE do both under one roof, which simplifies accountability, while others pair an independent designer with a separate contractor. Decide early which model you want, and make sure whoever draws the design can get it approved and built, not just rendered.",
    },
    {
      q: "Can a designer work on my existing apartment without structural changes?",
      a: "Yes — much of the design work in UAE apartments avoids structure entirely: joinery, lighting design, wall finishes, curtains, loose furniture and smart home upgrades. This also keeps approvals light. If your brief includes moving a wall, changing plumbing points or external facade work, expect engineering approvals and longer timelines, and confirm your designer has handled those submissions before.",
    },
    {
      q: "How do I check a designer's portfolio is genuinely theirs?",
      a: "Ask for the specific project's scope: what they designed versus what was supplied or executed by others, and request site photos at handover, not only renders. Renders are easy to commission; built work is not. Asking which communities or building types they have worked in, and for a client contact on a comparable project, quickly separates design-led studios from sales offices.",
    },
  ],
  "internet-cable-installation": [
    {
      q: "Who should I hire to run network cabling in my villa?",
      a: "Look for installers who do structured cabling: tested Cat6 or Cat6a runs, labelled faceplates, a patch panel and a test report for every point, not just pulled wire. Ask whether they certify each run with a tester, since untested cable quietly fails at full speed or with power over ethernet. Ask who supplies the cable, because unbranded bulk cable is where the hidden savings hide.",
    },
    {
      q: "Do UAE telecom rules affect who can run internet cable inside my home?",
      a: "The licensed operators bring the line to your building, and you should never touch their cabinet or fibre termination yourself. Low-voltage data cabling inside your own villa is your business, but in apartments, drilling into common walls or risers may need building management approval. Ask the installer to plan routes around the operator's entry point so the new network connects cleanly without disturbing the provider's work.",
    },
    {
      q: "What should a structured cabling quote include?",
      a: "A proper quote lists the number of cable runs from a central point, faceplates and connectors, the patch panel, labelling, a test report and a small rack or enclosure. Extras usually include wireless access points and their configuration, chasing walls to hide cable, fibre between floors, and TV or CCTV points. Ask whether making good and repainting after chasing is included, because it is forgotten more often than not.",
    },
  ],
  "it-support": [
    {
      q: "How do I vet an IT support company for my UAE office?",
      a: "Ask where the engineers are based and whether a local technician can reach your office, or whether support is only remote. Request a reference from a company of similar size and clarify who gets access to your systems and data. A provider touching client records should offer a written non-disclosure agreement and named engineers rather than anonymous rotations, which aligns better with UAE data protection expectations around personal data handling.",
    },
    {
      q: "Are there UAE-specific rules about business phone systems and remote access?",
      a: "Telecommunications here are regulated by the TDRA, and some international voice-over-internet services are restricted, so ask your provider exactly how compliant business calling and video conferencing will be delivered and supported. If the contract includes remote support, confirm which access tools are used, whether sessions are logged, and who authorises them. For free zone offices, also check the provider can work within your building and follows the landlord's network rules.",
    },
    {
      q: "What should a monthly IT support agreement actually cover?",
      a: "Define the support hours, response expectations and whether after-hours visits are billed separately. Ask which tasks sit inside the retainer, such as user onboarding, backups, antivirus and network checks, and which fall outside it, like buying hardware, new licences or cabling works. Confirm whether patching and backups are monitored proactively or fixed only when something breaks, and ask how often you receive a written report on system status.",
    },
  ],
  "junk-removal": [
    {
      q: "How do I check a junk removal company before hiring them for a clearance?",
      a: "Ask how the load is disposed of, because a legitimate operator uses licensed disposal and recycling routes, while cheap collectors sometimes dump illegally, which can cause trouble for the householder. Request photos of similar villa or apartment clearances and confirm the crew size and vehicle. Ask whether pricing is by volume loaded or per item, and get a written estimate after a site visit or a photo walkthrough.",
    },
    {
      q: "Do I need approval to clear old furniture from an apartment or gated community?",
      a: "Most buildings and communities forbid leaving items in corridors or bin areas and require a booked removal slot through building management, sometimes with a deposit. Bulky waste may be restricted to scheduled collections in some communities. Tell management the date and time so the crew can use the service lift legally, and check whether garden and green waste is handled by the community separately from your booking.",
    },
    {
      q: "What does a junk removal price include, and what costs extra?",
      a: "The quote usually covers loading, transport, disposal and basic carry-out labour, often priced by the volume loaded. Extras typically include dismantling wardrobes and beds, carrying items down stairs without a lift, pianos or safes, hazardous items like paint and batteries, and slots at peak moving times. Ask what happens to old appliances, as some firms hand them to recyclers and charge differently for them.",
    },
  ],
  "landscaping": [
    {
      q: "How do I check whether a landscaping company in the UAE is reliable before hiring them?",
      a: "Ask for a trade licence that covers landscaping rather than general maintenance, since many firms subcontract hard works. Request two or three completed sites in your emirate you can actually visit, and ask whether the crew are employees or day labour. Get a written scope naming plant species and sizes, plus who supplies the plants, because locally nursery-grown saplings establish far better in UAE conditions than imported stock.",
    },
    {
      q: "Which plants actually survive summer heat in Dubai or Sharjah gardens?",
      a: "Go for species proven in the Emirates, such as ghaf, mesquite, date palms, oleander, bougainvillea and hardy groundcovers like Wedelia. Annual bedding plants struggle badly in July and August, so many villa gardens lean heavily on hardscaping and desert-adapted planting. Ask about drip irrigation with a timer, since hand watering evaporates quickly, and remember that shade, drainage and soil preparation matter as much as the plant list.",
    },
    {
      q: "What is normally included in a full landscaping quote, and what costs extra?",
      a: "A full quote typically covers design layout, soil preparation, planting, and drip irrigation with a controller. Low-voltage garden lighting, lawn turf supply, drainage works and aftercare contracts are often quoted separately. Ask whether the irrigation controller is included, whether turf is rolled or seeded, and who handles plant replacement during the first months. Get all of it in writing, because unquoted extras surface once the diggers arrive.",
    },
  ],
  "locksmith": [
    {
      q: "How do I find a locksmith I can trust at my front door?",
      a: "A locksmith gets access to your home, so vetting matters more than speed. Book through a company with a visible trade licence that dispatches named, uniformed technicians, and ask the worker to show their Emirates ID on arrival, which reputable firms expect anyway. Avoid numbers copied from wall posters. Reviews that mention technician conduct matter as much as price, and your building security may also keep a list of approved contractors.",
    },
    {
      q: "Can I change the locks on a rented villa or flat in Dubai?",
      a: "Changing external locks usually needs your landlord's or building management's written approval, and you should hand over copies of every new key when the tenancy ends, so get permission in writing before the locksmith starts. If you are locked out, security or the owner may need to verify your identity or your tenancy before granting access. After a break-in, file a police report first, because that also affects insurance.",
    },
    {
      q: "What should a lockout or lock-changing price include?",
      a: "Ask whether the quoted figure covers the call-out, labour, and the new lock and keys themselves, since low headline call-out charges frequently exclude hardware entirely. Confirm whether the technician plans to pick or rekey rather than drill, and how that changes the final bill if drilling turns out to be unavoidable. If you want smart locks, ask whether fitting, hub setup and app configuration are included or need a separate electrician.",
    },
  ],
  "makeup-artists": [
    {
      q: "How do I know a makeup artist suits my skin and the occasion before booking?",
      a: "Look for photos across different skin tones and lighting, not only filtered close-ups, and book a trial before a wedding. A good artist tests foundation on your jawline and asks about your skin type, because long wear at a hot evening event behaves very differently from an air-conditioned party. Confirm the brands used, how tools are sanitised, and whether lashes are included or charged separately.",
    },
    {
      q: "Will a makeup artist travel to my villa or hotel, and when should I book?",
      a: "Most artists in Dubai, Abu Dhabi and Sharjah travel to homes and hotels, with a flat travel charge outside their usual area. Book well ahead during the cooler wedding months, when the diary fills up fast across the whole emirate. Brides should schedule the trial early enough to allow a date change, and confirm the arrival time in writing, since late starts cascade through hair, photos and the ceremony.",
    },
    {
      q: "What does a bridal makeup package include, and what is usually extra?",
      a: "Bridal packages usually cover a trial, the day's makeup, lashes and a touch-up kit, and some artists stay on for touch-ups between events. Hair styling, saree or gown draping, makeup for family members and travel to outlying areas or late finishes are commonly charged extra. Multi-event weekends are usually priced per event, so ask for the per-day rate before committing to what sounds like a package deal.",
    },
  ],
  "masons-bricklayers": [
    {
      q: "How do I vet a mason or bricklayer for villa work in the UAE?",
      a: "Ask whether the mason is employed by the company or hired per job, and look for recent work in comparable conditions, since blockwork needs proper curing attention in extreme heat. For boundary walls or structural work, confirm the company holds a relevant construction trade licence. Ask what mortar mix they use and how the finished wall will be cured, and try to visit an ongoing job before committing.",
    },
    {
      q: "Can I build a boundary wall or room extension in the UAE without approval?",
      a: "Most emirates require municipal approval for external structures such as boundary walls, room extensions and pergolas, and gated communities add their own design rules. A proper contractor can show you how the approval is filed and who prepares the drawings, and building without approval risks a removal order. Interior non-structural blockwork in an apartment may still need building management permission even where no municipal permit applies.",
    },
    {
      q: "What should a masonry quote include, and what is usually separate?",
      a: "A masonry quote should state who supplies blocks, plus mortar, reinforcement and lintels over openings, plastering, curing and debris removal. Foundations, concrete work, waterproofing, tile finishing and scaffolding for high walls are usually separate trades or priced as extras. For villa walls, ask explicitly whether excavation and footings are included, because a low blockwork rate hides the real cost when the groundworks arrive as an add-on.",
    },
  ],
  "massage-therapists": [
    {
      q: "How can I tell a legitimate massage centre from a shady one in the UAE?",
      a: "Legitimate centres display their municipal licence, list clear treatment menus and durations with fixed prices, employ therapists with visible professional certificates, and operate from real shopfronts in malls, hotels or clinic buildings. If a listing has no address, no menu price or only suggestive photos, skip it. Licensed centres in the UAE also follow strict rules on therapist gender matching and room doors, which honest operators state openly.",
    },
    {
      q: "Can a massage therapist come to my home in the UAE?",
      a: "Yes — mobile massage and physiotherapy-at-home services are established, with male therapists for male clients and female therapists for female clients as standard practice. Home visits suit recovery after sport, elderly care and postnatal support. Expect to book a window rather than an exact hour, and confirm the therapist's qualification (physiotherapy degree versus massage certification) if you have a medical aim.",
    },
    {
      q: "What should I expect at a first appointment at a sports massage or physio clinic?",
      a: "A proper session starts with an assessment: history of the pain, movement tests, then treatment and exercises to do at home. Clinics with physiotherapists will document findings and progress. Ask upfront whether sessions are one therapist throughout, what a treatment plan typically involves, and whether your insurance covers physiotherapy, since many UAE health insurance policies reimburse clinic physio but not spa massage.",
    },
  ],
  "movers": [
    {
      q: "How do I know a moving company in the UAE is actually licensed?",
      a: "Ask for the company's trade licence and check the emirate it was issued in — a Dubai-licensed firm can serve other emirates, but a low-cost operator running out of a northern emirate may not hold the approvals you expect for Dubai villa work. Registered firms will share their licence number without hesitation on WhatsApp. Providers marked verified on EasyFinder have had their details checked before listing.",
    },
    {
      q: "Do I need building permission before moving out of a Dubai apartment?",
      a: "Most managed communities and Dubai buildings require a move-in/move-out permit from the building management or the developer's customer service, often booked a day or two ahead so the service lift and loading bay are reserved. Ask your building first, then tell your mover the slot — movers who know the process will ask which community you live in before quoting.",
    },
    {
      q: "What is normally included in a movers and packers package?",
      a: "A standard full package covers packing materials, labour for packing and unpacking, furniture dismantling and reassembly, and transport between the two addresses. What varies is whether boxes, bubble wrap and wardrobe cartons are billed separately, and whether high-value items like art or electronics are insured in transit. Get the quote itemised so you know if unpacking and debris removal are included or extras.",
    },
  ],
  "packers-movers": [
    {
      q: "How do I choose a moving company in the UAE that will not damage my furniture?",
      a: "Check that the trade licence covers house shifting rather than plain transport, and read reviews naming specific items like wardrobes or televisions. Ask whether the crew are company staff or day labour, and whether boxes, blankets and tape are included. Insist on a video or in-person survey for the quote, because a fixed price from a phone call invites disputes and extra charges on moving day.",
    },
    {
      q: "Do movers in the UAE handle building NOCs and community move rules?",
      a: "Many Dubai and Abu Dhabi buildings require a no-objection certificate and a booked lift slot before movers start, and some communities charge a deposit. Some companies help obtain the NOC, but the responsibility and sometimes the fee sit with you, so confirm who does what when booking. Lift slots fill quickly at month-end during rent renewal season, so book the date early.",
    },
    {
      q: "What does a movers quote include, and what do I pay extra for?",
      a: "A standard quote covers labour, packing materials, dismantling and reassembling standard furniture, loading, transport and unloading. Typical add-ons are full pack and unpack services, fragile-item handling, TV wall-mount removal and refitting, appliance disconnection, plants and aquariums, and floors without a lift. Ask whether the truck is dedicated to your job or shares space with other moves, and check whether the quoted price is inclusive of VAT.",
    },
  ],
  "painters": [
    {
      q: "How should I compare a cheap painter with a licensed paint contractor?",
      a: "Ask who supplies the paint, because low quotes often assume thin trade paint unless you name the brand and finish yourself. Check the trade licence and ask for villas or apartments repainted in your community, since heat and humidity expose poor preparation within months. A serious painter talks about crack filling, priming and coat counts before quoting, and gives you a quote that separates labour from materials so you can compare fairly.",
    },
    {
      q: "Do painters in the UAE work around building hours, Ramadan and the summer?",
      a: "Apartments follow the building's permitted work hours, which usually means weekdays, so plan around management rules rather than the weekend. Villa interiors can be painted in summer if air conditioning runs to control humidity, while exterior work slows in peak heat. Most contractors adjust schedules during Ramadan and the Eid break. Give your target dates and get a written start and completion period, not a verbal promise.",
    },
    {
      q: "What is included in a standard painting job, and what costs extra?",
      a: "Standard pricing usually covers surface preparation, filling minor cracks, primer and two emulsion coats on walls and ceilings, with masking and cleaning. Extras typically include bridging movement cracks, damp treatment on affected walls, paint on wood or metal, textured finishes and high or double-height ceilings. Ask whether furniture moving is included and who paints skirting boards and architraves, because both are frequently left out of the quoted rate.",
    },
  ],
  "personal-trainers": [
    {
      q: "How do I check a personal trainer in the UAE has real, valid qualifications?",
      a: "Ask which body certified them, with recognised names such as ACE, NASM or ACSM, and note that Dubai requires fitness instructors to hold the local fitness certificate, so ask whether it is current. Look for trainers with clients at a similar age or goal to yours. A serious trainer asks about injuries and medical history before the first session, and lets you watch or trial a session before selling a package.",
    },
    {
      q: "Can a trainer come to my villa or a park, and how do heat and Ramadan change sessions?",
      a: "Many trainers work from home gyms, villa gardens or community parks, and outdoor sessions shift to early mornings in summer, when midday training is miserable and risky. Gym-based sessions continue indoors year-round, though you may need a day pass. In Ramadan, trainers typically schedule before iftar or later in the evening and dial the intensity down. Confirm the venue, backup plan and timing in writing.",
    },
    {
      q: "What does a personal training package include, and what is charged separately?",
      a: "A package normally covers an initial assessment and the sessions themselves, with session count and length defining the price. Nutrition guidance, body composition scans, gym fees or facility rentals and online programming between sessions are commonly separate. Before paying, ask the cancellation and make-up policy, what happens to unused sessions and whether the package expires after a set window, because those terms decide real value more than the headline rate.",
    },
  ],
  "pest-control": [
    {
      q: "How do I choose a licensed pest control company in Dubai?",
      a: "Pest control companies must be approved by Dubai Municipality or the municipality of the emirate they serve, and technicians should carry accreditation cards. Ask which products will be used and request the safety data sheet, especially with children or pets at home. Firms that inspect your property and quote based on the actual infestation, rather than quoting sight unseen over the phone, usually treat the root cause instead of spraying generically.",
    },
    {
      q: "Do I need to vacate my home or inform anyone before treatment?",
      a: "In apartment buildings, building management or the owners' association are often involved because pests travel between units and coordinated treatment may be scheduled. Inside your unit, most gel bait or crack and crevice treatments need only light preparation, and full evacuation is usually unnecessary. Clear kitchen surfaces and store food properly beforehand. During Ramadan, book around iftar and daylight hours so the preparation does not disrupt fasting household members.",
    },
    {
      q: "What is normally included in a pest control treatment?",
      a: "Ask whether the quoted price covers the inspection, the treatment, follow-up visits and a service report naming the product used. Cockroach and bedbug jobs often require more than one visit, so clarify how many visits the price includes and what happens if the problem returns shortly after treatment. Ask whether the method is gel baiting, spraying or fumigation, and whether any follow-up cover applies to the treated areas and the reported pest only.",
    },
  ],
  "photographers": [
    {
      q: "How far in advance should I book a photographer in the UAE?",
      a: "Weekend slots and peak seasons — wedding season from roughly October to April, graduation periods, and Ramadan evening shoots — fill weeks ahead, so enquire early even for a single-session shoot. Last-minute booking is usually possible for weekday work. Photographers who shoot iconic Dubai locations know which spots need permits or are restricted, so ask about location access when you confirm the plan.",
    },
    {
      q: "Do I need permission to photograph in public places in the UAE?",
      a: "General personal and commercial photography is common, but you should never photograph people close-up without consent, and government buildings, military areas, airports and some private communities restrict or control shooting. Wedding parties in public places are best handled by photographers who have done it before, because they know how to keep the crew low-key and avoid getting stopped mid-session.",
    },
    {
      q: "What should be written in a photography package before paying a deposit?",
      a: "Clarify shooting hours, number of locations, team size, how many edited final images you receive, retouching level, turnaround time for delivery, and licensing — whether you may publish the images commercially or only personally. Unsigned raw files, extra hours and travel outside the emirate are the usual extra line items. A deposit is normal; the balance should be tied to agreed delivery terms.",
    },
  ],
  "plumbers": [
    {
      q: "How do I find a plumber in the UAE who will not overcharge?",
      a: "Get two or three itemised quotes from licensed providers, ask whether the price covers parts or only labour, and insist on a call-out fee you know before work starts. A good plumber diagnoses in front of you, shows the failed part, and explains why. Avoid anyone who refuses WhatsApp quotes or 'inspects' for minutes before producing a single round figure.",
    },
    {
      q: "Who fixes a burst pipe in my villa — the plumber or the municipality?",
      a: "Inside your property boundary, plumbing is your or your landlord's contractor. Water leaking from the main supply line on the street side is the utility's responsibility. While waiting, locate your stop valve and shut it — most residents never find it until the emergency. For apartments, also inform building management immediately, since water below can become a liability against neighbours.",
    },
    {
      q: "What makes a bathroom or kitchen fitting job done properly?",
      a: "Correct falls on waste pipes so drains do not back up, proper supports and seals under basins, silicone that is mould-resistant and applied on dry surfaces, and isolation valves fitted at each fixture so future repairs are simple. If a plumber can answer those questions, their work usually reflects it. Ask whether old pipes are being replaced or patched — repeated patching on aging galvanized lines wastes money.",
    },
  ],
  "salons-beauty": [
    {
      q: "How do I find a beauty salon in the UAE that is properly licensed?",
      a: "Salons need a municipal licence and technicians carry professional classification, so a legitimate salon has no problem showing credentials when asked. Check recent reviews on more than one platform, and look for clear price lists on display — salons with opaque pricing invite disputes. Providers listed on EasyFinder can be contacted directly on WhatsApp before you visit to confirm the service and price you want.",
    },
    {
      q: "Can salons come to my home or hotel, and how does that work?",
      a: "Many UAE salons and independent artists offer home service, usually for an added travel charge and with a booking window rather than an exact time. Home visits are common for bridal work, nails and basic hair treatments. Confirm what equipment the artist brings versus what you must provide, and book the morning for bridal schedules so makeup, hair and dressing finish in time.",
    },
    {
      q: "What is the tipping and payment culture at UAE salons?",
      a: "Most salons display VAT-inclusive menu prices, and service charge treatment varies by chain. Tipping staff directly is customary when you are happy but not mandatory. Watch out for menu prices quoted per small section of hair or per single nail rather than the full service, and agree the full scope price before work starts, especially during promotions.",
    },
  ],
  "security-systems-cctv": [
    {
      q: "Are CCTV installation companies in Dubai regulated?",
      a: "Yes. In Dubai, security systems companies must be approved by SIRA, the Security Industry Regulatory Agency, and technicians should hold the corresponding accreditation. Ask to see the company approval and the installer's accreditation card before work starts. In other emirates, check the relevant municipality approvals and the trade licence instead. A competent installer will also plan camera angles carefully, since filming shared areas or a neighbour's property can breach UAE privacy rules.",
    },
    {
      q: "Do I need approval before installing cameras at my villa or apartment?",
      a: "Inside your own home you generally have freedom, but cameras on a shared facade, a villa boundary wall, or pointing toward neighbours' windows or common walkways can require building management consent and, in some communities, written NOCs. Discuss the angle of every lens with the installer before drilling. Positioning each camera to cover only your own property keeps you compliant and usually avoids disputes with neighbours entirely.",
    },
    {
      q: "What should a standard CCTV package include?",
      a: "A clear quote should list the camera count and resolution, the recorder and hard drive capacity, cable runs and trunking, mounting labour and app-based mobile viewing setup. Ask whether cloud storage is optional or paid, how many days of footage the drive actually holds, and whether tall or high-wall mounting equipment is priced in. Check whether maintenance visits for lens cleaning and firmware updates are inside the package or charged separately.",
    },
  ],
  "signage-branding": [
    {
      q: "How do I choose a signage company for my shop in the UAE?",
      a: "Ask a signage maker for installed work you can visit in person, because photos hide weld quality, finishing and LED performance. Check the trade licence, ask whether fabrication happens in their own workshop or is subcontracted, and whether they have handled permit applications in your specific area or free zone. Compare quotes by materials, LED brand and warranty terms rather than the headline figure, and ask what aftercare they provide.",
    },
    {
      q: "Do I need a permit for my shop signboard in Dubai?",
      a: "External signage normally requires approval through the municipality channel or the free zone authority governing your building, and your landlord or building management may need to consent first. Size limits, illumination rules and placement restrictions vary by emirate, area and building type, and non-compliant signs can be removed or fined. Ask your signage company explicitly whether obtaining the permit is included in the quoted price, since established firms usually handle it.",
    },
    {
      q: "What should a signage project price cover?",
      a: "A complete quote covers design, fabrication, transport, installation including lifting equipment where needed, electrical connection and testing, and the permit application when included. Ask whether the power feed and timer or dimmer for a lightbox are priced in, and whether the warranty covers LEDs, transformers and water ingress, since dust and wash-downs cause most failures. Clarify who renews the signage permit when required and what repairs cost once warranty ends.",
    },
  ],
  "smart-home-installation": [
    {
      q: "How do I choose a smart home installer in the UAE?",
      a: "Ask which systems the installer actually works with, whether plug-and-play platforms like Tuya or Aqara or wired standards like KNX, and whether they design a whole system or just sell gadgets. Look for local UAE installations you can visit, because dust, heat and apartment wall thickness affect device reliability. Request a written design listing every device, its location, and its network dependencies, and confirm the trade licence covers installation work.",
    },
    {
      q: "Can I install smart devices in a Dubai apartment without asking anyone?",
      a: "Inside your unit you can normally add smart plugs, sensors and switches, but drilling into facades, replacing the building intercom, mounting cameras on shared walls, or wiring that touches common systems usually needs building management or community consent. Tenants should check restoration clauses before cutting wires or swapping switches, and photograph the original setup so everything can be reversed at the end of the lease without deposit disputes.",
    },
    {
      q: "What should a smart home installation quote include?",
      a: "The quote should itemise devices, hubs and network gear, wired versus wireless for each item, installation labour, scene and automation configuration, and app setup with shared family access. Ask whether the installer trains your household to use the system, how long support covers automations that misbehave later, and who supplies the router, mesh points or small UPS that keep hubs online during power flicks.",
    },
  ],
  "solar-panel-installation": [
    {
      q: "How do I choose a solar installer for my Dubai home?",
      a: "Rooftop solar in Dubai connects through the Shams Dubai programme, and your installer should know how to register a system with DEWA and secure the approvals, so ask how many grid-tied villa projects they have completed and request references you can actually call. A credible installer inspects your roof, checks shading and studies your consumption bills before quoting. Ask whether they handle the approvals paperwork themselves or leave follow-ups to you.",
    },
    {
      q: "Can I install solar panels on my villa roof or apartment without permission?",
      a: "Villa owners typically need DEWA approvals and, in many communities, developer or building management consent, with the roof structure and wind loading checked before mounting anything. For apartments and rentals, shared roofs generally require the owner's or owners' association's written agreement, and some communities restrict externally visible panels outright. Ask your installer exactly which approvals and NOCs they secure, and get the list in writing before signing the contract.",
    },
    {
      q: "What should a solar quote include in the UAE?",
      a: "A serious quote lists panel and inverter models with rated output, mounting structure, wiring, the DEWA interconnection application, monitoring setup, and a panel cleaning plan, because dust accumulation here cuts output noticeably without regular cleaning. Ask which warranties cover panels, inverter and workmanship, who performs post-commissioning inspections, and whether the design and inverter leave headroom for batteries or a future electric vehicle charger before you commit.",
    },
  ],
  "swimming-pool-maintenance": [
    {
      q: "How do I choose a pool maintenance company for my villa in the UAE?",
      a: "Ask exactly what each visit includes and how often the water is tested, because keeping chemicals balanced through summer heat is the real job. Ask for the name of the technician who will actually attend your pool rather than just an office number, and check how long the company has serviced pools in your community. Clarify whether chemicals are included in the monthly fee or billed per litre on top.",
    },
    {
      q: "How often does a pool need servicing in the UAE, and how does summer change things?",
      a: "Most villa pools are serviced weekly year-round, but algae grows explosively at peak temperatures, so a good company increases checks during the hottest months. Evaporation concentrates chemicals and water levels drop fast, so top-ups matter. Ask what happens while you travel in the summer holidays, because an unattended pool can turn green within days and an emergency green-water clean costs far more than the routine visit you skipped.",
    },
    {
      q: "What does a routine pool maintenance visit include, and what counts as a repair?",
      a: "A standard visit covers skimming, brushing, emptying pump baskets, vacuuming, backwashing the filter and testing and balancing chlorine and pH. Repairs sit outside it: pump motors, filter sand or cartridges, salt chlorinator cells, cracked tiles, leaks, and acid washing or resurfacing are all separate jobs. Ask who pays for chemical top-ups and get written quotes before agreeing to any equipment replacement suggested during a routine visit.",
    },
  ],
  "tile-marble-workers": [
    {
      q: "How do I vet tile and marble workers before they start on my villa or apartment?",
      a: "Agree on the exact stone and see the actual slabs or cartons before any cutting, because colour batches vary between shipments. Ask whether fixing uses cement adhesive or sand and cement, which matters on screeded floors in this climate, and confirm who supplies materials versus who supplies labour only. If possible, visit a job they are running now and look closely at grout lines, edges and levelling.",
    },
    {
      q: "Can tile or marble work be done in an occupied apartment, and what building rules apply?",
      a: "Most UAE buildings restrict noisy work to set daytime hours and require contractor registration or an owner no-objection letter before crews enter. Marble cutting creates fine dust, so ask for wet cutting and dust sheets protecting the common areas. Check the service lift dimensions before ordering large slabs, because many slabs simply will not fit, and confirm who removes the debris, as this is often forgotten in the quote.",
    },
    {
      q: "What is usually included in a marble polishing and installation quote?",
      a: "An installation quote should list removal of the old floor, floor levelling where needed, adhesive, the tiles or slabs, grout and threshold strips. Polishing is a separate job: grinding, filling, honing and crystallisation, with sealing usually an optional add-on. Ask how skirting is priced, usually per running metre, and get stairs, curved cuts and mitred edges measured and written into the quote, since these are near-universal extras.",
    },
  ],
  "tire-shop": [
    {
      q: "How do I find a tyre shop I can trust?",
      a: "Ask whether the tyres are GCC-spec stock with the manufacturer's markings, and check the production date code moulded into the sidewall before purchase. A trustworthy shop shows you the actual tyres, measures tread depth honestly, and tells you when replacement is not yet needed. Verify the shop's trade licence and read reviews that mention puncture repair quality and balancing rather than low prices alone. Ask whether they can print the invoice for vehicle testing purposes.",
    },
    {
      q: "Why do so many tyre failures happen in the UAE summer?",
      a: "Road heat and long highway runs age rubber faster here, and blowouts are a genuine risk during the hottest months. Check tyre pressures when the tyres are cold, because pressures read higher mid-drive and hide an underinflated tyre. Older or poorly repaired tyres can fail the periodic vehicle test, so inspect sidewalls for cracks and bulges yourself and consider swapping before peak summer rather than waiting for an inspection appointment.",
    },
    {
      q: "What should be included when new tyres are fitted?",
      a: "Fitting normally covers removal, the new tyre, a new or reused valve and wheel balancing, while wheel alignment is usually a separate charge, so ask for both prices in writing. Confirm whether disposing of the old tyres, air or nitrogen filling and a workmanship warranty are included, and what happens if the tyre leaks at the bead days later. If you have alloy wheels, ask whether the machine is set up to avoid scratching rims.",
    },
  ],
  "translation-services": [
    {
      q: "How do I choose a translation service for official UAE documents?",
      a: "For courts, immigration and most government submissions, translations generally must come from a legally certified translator accredited by the Ministry of Justice, and the translator's seal and accreditation number are what make the document accepted. Ask for that accreditation number before paying anything. For purely business documents, accreditation matters less, so judge quality with a short paid test translation in your subject area instead of relying on promises.",
    },
    {
      q: "Do my foreign documents need attestation as well as translation?",
      a: "Usually, and the order matters. Foreign documents used in the UAE typically need attestation in the issuing country, including by the UAE embassy or consulate there, and then by the Ministry of Foreign Affairs and International Cooperation once in the UAE, before authorities accept them. Translation alone will not make an unattested document usable. Ask the office to outline the exact route for your document type and issuing country before you commit.",
    },
    {
      q: "What should a certified translation quote include?",
      a: "The quote should cover the translation itself, formatting that mirrors the original document, the translator's certification and seal, and corrections if errors trace back to the translator rather than your source copy. Clarify whether notarisation or attestation coordination is offered as an add-on or not at all, and whether you receive printed copies, scanned PDFs, or both. Ask how names will be spelled across documents, since inconsistent transliteration delays government applications.",
    },
  ],
  "tutors-private-teachers": [
    {
      q: "How do I find a reliable private tutor in the UAE?",
      a: "Match the tutor to your child's curriculum first, whether MOE, British, American or IB, and ask for subject-specific experience with that board plus references from families you can contact. Established tuition centres under KHDA regulation in Dubai offer more accountability than informal online ads, with contracts and refund terms. Tutor quality here spans many countries and backgrounds, so judge by a trial lesson and teaching examples rather than certificates alone.",
    },
    {
      q: "When do UAE students need tutoring most, and how does Ramadan affect lessons?",
      a: "Demand peaks before end-of-year exams, which most UAE schools hold in the spring term, and around external exams such as IGCSEs, SATs and APs, so exam-season slots should be booked well ahead. In Ramadan, shorter school days and lower energy push many families to after-iftar slots or lighter weekly loads. Summer catch-up tutoring is also popular, though availability drops sharply during the July travel season.",
    },
    {
      q: "What should a tutoring package cover before I pay?",
      a: "Ask whether the first lesson is an assessment and how it is charged, how many sessions the package includes, and whether you receive progress notes after every session or only at the end. Clarify whether homework help, past papers and practice materials are included or sold separately, and what the cancellation terms are. Confirm whether the tutor follows the school syllabus exactly or supplies their own materials, and where lessons take place.",
    },
  ],
  "tv-mounting-installation": [
    {
      q: "Who can safely mount a large TV on my wall, and what should I ask first?",
      a: "Ask what wall they will be fixing into, because UAE apartments commonly use hollow block or partition board needing specific anchors, while villa block walls need different fixings. A professional carries a stud or pipe detector and a range of brackets rated for your screen size. Check reviews that mention large screens, and ask for a fixed price rather than an hourly estimate before anyone drills.",
    },
    {
      q: "Can a TV installer work in the evening or weekend, and do building rules matter?",
      a: "Yes, most installers work evenings and weekends, since that is when you are home. In apartments, drilling noise follows the building's permitted hours, and some communities register contractors before entry. Send photos of the wall, the sockets and your media setup when booking, so the right bracket and cable sleeves arrive with them and the job fits into a single visit instead of two.",
    },
    {
      q: "What does a TV wall mount price include, and what costs extra?",
      a: "The quoted price normally covers a suitable bracket, fixing it level, hanging the TV and basic cable tidying. Concealing cables inside the wall means chasing the plaster and is a separate cost, as are soundbar mounting, connecting set-top boxes, fixing over tile or stone and removing old mounts. Confirm whether the bracket is included in the price or whether you are expected to buy it yourself.",
    },
  ],
  "videographers": [
    {
      q: "How do I check that a videographer's event footage is real before booking?",
      a: "Ask for a complete film from an event like yours, not only an edited highlight reel, and confirm they shot it themselves rather than a freelance operator. Ask whether the company sends its own crew or subcontracts on the day, because that changes the final cut. Review footage shot in harsh midday sun and dim indoor light, the two conditions that expose weak gear or inexperienced operators faster than anything else.",
    },
    {
      q: "Do I need filming permissions at UAE venues for an event?",
      a: "Malls, hotels, beaches and public venues often set their own filming rules, and drone footage requires civil aviation permits that very few client-facing videographers arrange unless it is booked properly. Wedding venues can restrict which areas a camera may cover. Share the venue name early, because an experienced UAE videographer already knows its rules and will plan camera positions and access around them before the day.",
    },
    {
      q: "What is usually included in an event videography package?",
      a: "A typical package covers a set number of coverage hours, one or two operators, basic audio capture, colour grading and one edited highlight film. The full unedited footage, a second shooter, legal drone work, a same-day edit and vertical cuts for social media are commonly add-ons. Ask how long the raw footage is stored and confirm the delivery format and turnaround window in writing before the event.",
    },
  ],
  "water-tank-cleaning": [
    {
      q: "How do I choose a water tank cleaning company I can actually trust?",
      a: "Ask what disinfection method they use for potable tanks and whether technicians are trained for confined-space work, because a careless clean can leave a tank unsafe. Ask for a written report of what was found inside: sediment levels, cracks, the float valve and lid condition. A serious company photographs the tank before and after and flags repairs, rather than only selling you the cleaning itself.",
    },
    {
      q: "How often should water tanks be cleaned in the UAE, and do buildings keep records?",
      a: "Cleaning frequencies commonly recommended in the Emirates run to at least twice a year for drinking water tanks, and sediment and algae build up faster in the heat. Many buildings maintain a service log that management can show on inspection. If you rent, ask the landlord or building management for the last cleaning date before booking, so you are not paying twice for the same service.",
    },
    {
      q: "What does a water tank cleaning service include, and what counts as a repair?",
      a: "The service normally covers draining, removing sludge and sediment, scrubbing the walls, disinfection, refilling and flushing, plus inspection of ladders, lids, vents and the float valve. Repairs are separate: replacement lids, gaskets, float valves, cracked walls, waterproofing and booster pump problems. Ask whether the quote covers both the underground tank and the rooftop tank, because many prices quietly cover only one of them.",
    },
  ],
  "web-designers": [
    {
      q: "How do I choose a web design agency in the UAE?",
      a: "Review live websites they built for UAE-based businesses, not pitch decks, and check how those sites handle Arabic, because proper right-to-left layouts take real engineering rather than pasted machine translation. Ask who owns the domain, hosting account and source code, and what happens if you part ways. An agency that quotes a fixed scope in writing, with named deliverables per phase, is safer than one billing vaguely as work progresses.",
    },
    {
      q: "Do I need a licence to sell products online from the UAE?",
      a: "Selling online from the UAE generally requires a business, e-commerce or e-trader licence suited to your emirate and activity, and payment gateway providers ask for licence and trade documents before activating a merchant account. Mainland licences, free zone licences and social seller permits carry different rules and costs, so confirm which fits your model before building. Domain names ending in .ae are registered through the local domain administrator's channel.",
    },
    {
      q: "What should a website project price include?",
      a: "A clear scope covers design, development, domain and hosting setup, contact and WhatsApp enquiry forms, Arabic and English pages, and basic on-page SEO for local search. Ask who supplies content and photography, since most quotes exclude both, and what ongoing maintenance covers, including backups, updates, small edits and uptime monitoring. Confirm the payment gateway integration cost separately, and make sure you own the finished site outright after the final payment.",
    },
  ],
  "wedding-planners": [
    {
      q: "How do I check that a wedding planner is trustworthy before paying a deposit?",
      a: "Ask for weddings from the past year you can verify, ideally naming the venues, and read reviews on independent platforms rather than only their own testimonials. Clarify who actually runs your day, because some firms sell a brand name and hand you to a junior coordinator. Ask exactly how suppliers are paid and what happens to deposits if the event changes, since money routed through the planner needs clear terms.",
    },
    {
      q: "How do UAE venue rules shape what a wedding planner can arrange?",
      a: "Hotels and venues set their own rules on alcohol, decor, music and noise, and many require decor drawings and vendor registration before setup. Beach and desert venues need permits plus a weather backup plan, and some venues only accept caterers from their approved list. A planner who works your venue regularly already knows these rules, and that familiarity is worth more to your budget than a glossy portfolio.",
    },
    {
      q: "What does a full-service wedding planner handle, and what do I pay suppliers for directly?",
      a: "Full service usually covers venue shortlisting and negotiation, budget tracking, vendor booking and contracts, timelines and a coordination team on the day. Photographers, florists, bands and cake suppliers are typically paid separately, sometimes direct and sometimes bundled with a margin, so ask which model applies before signing. Partial planning or month-of coordination costs less if you have already booked the major suppliers yourself.",
    },
  ],
  "welding-services": [
    {
      q: "How do I choose a welding fabricator for a gate or structure at home?",
      a: "Ask for the trade licence, photos of completed work in your area and, ideally, a visit to the workshop. Watch how they finish the job: proper surface preparation, priming and paint or powder coating matter enormously here, because bare welds rust fast in coastal humidity. Compare quotes by the steel thickness and sections specified rather than the total figure alone, and ask what weld inspection or load testing they stand behind.",
    },
    {
      q: "Can a welder work on my villa balcony or boundary wall in Dubai?",
      a: "Work that changes a visible facade, extends a balcony or modifies a boundary wall often needs community or building management approval, and larger structural changes may require approved drawings. Ask what your community's rules require before the welder arrives. Plan around neighbours too, since grinding noise and sparks disturb quiet hours. In summer, experienced fabricators schedule site work for early mornings or evenings to keep crews safe in the heat.",
    },
    {
      q: "What should a gate or welding quote include?",
      a: "The quote should state the steel sections and thickness, weld method, surface preparation, primer and paint or powder coating, transport and installation labour. Ask whether dismantling and disposing of the old structure is included, whether concrete foundations for gate posts fall to the welder or a separate contractor, and if automation is wanted, whether motors, wiring, remotes and safety sensors are priced separately from the metalwork itself.",
    },
  ],
};
