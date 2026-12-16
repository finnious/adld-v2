// Landing-page FAQs. Every answer is taken from the current site (page noted per item),
// lightly trimmed for length. Nothing here adds prices, warranties or claims the site doesn't make.
export type QA = { q: string; a: string };

export const general: QA[] = [
  // Home page FAQ accordion
  {
    q: 'What can I expect from the consultation process?',
    a: "During the consultation process, our team will assess your property's drainage issues, discuss your goals and concerns, and develop a customized plan tailored to your needs. We prioritize clear communication and transparency to ensure that you are fully informed and confident in the solutions we provide.",
  },
  {
    q: 'How can I request a free estimate?',
    a: 'Fill out the form on this page, or call (512) 453-4932 or email office@atxdrainage.com. Our team will work with you to find a convenient time to discuss your needs.',
  },
  {
    q: 'What are your operating hours?',
    a: 'Monday through Friday, 8:00 AM – 5:00 PM. Closed Saturday and Sunday.',
  },
];

export const faqs: Record<string, QA[]> = {
  // /drainage/french-drains/
  frenchDrain: [
    { q: 'How long does a French drain last?', a: "A French drain installed with Schedule 40 PVC and proper grade should last 30+ years with minimal maintenance. Corrugated pipe systems typically need replacement within 10 years in Austin's clay soil." },
    { q: 'How deep should a French drain be?', a: "Depth depends on the water table, limestone depth, and the problem you're solving. Foundation-relief drains are typically 18–24 inches deep. Yard drainage drains vary based on grade and discharge point. We determine the correct depth during our site visit." },
    { q: 'Does a French drain require maintenance?', a: 'Schedule 40 PVC systems require very little maintenance. We recommend an annual visual inspection of discharge points to confirm flow is unobstructed.' },
    { q: 'Can I install a French drain myself?', a: 'The trench and gravel can be DIY\'d, but proper pipe grade, discharge point selection, and pipe sizing require professional assessment. Improperly graded French drains create standing water inside the pipe — defeating the entire purpose.' },
  ],
  // /blog/everything-you-want-to-know-about-french-drains/
  frenchDrainPermit: [
    { q: 'Does a French drain need a permit in Austin?', a: "Most residential French drain installations don't require a permit in Austin. Installations that discharge to the street or connect to storm infrastructure may require approval." },
  ],
  // /drainage/drainage-deep-french-drain-systems/
  deepFrench: [
    { q: 'How deep is a deep French drain?', a: 'Typically 3 to 6 feet, compared to 12 to 18 inches for a standard system. The target depth is determined by where water is actually moving in the soil.' },
    { q: 'Does depth make a French drain more expensive?', a: 'Yes. More excavation, more gravel, more pipe, and more labor. In Austin, limestone at depth can add equipment cost for rock removal.' },
    { q: 'Can a deep French drain be added next to an existing shallow one?', a: 'Yes. If a shallow system is already installed but not solving the problem, we can install a deeper system alongside it or replace the shallow one.' },
    { q: 'How long does a deep French drain installation take?', a: 'Most residential deep French drain installations take two to three days depending on scope, limestone conditions, and trench length.' },
  ],
  // /drainage/downspout-collection/
  downspout: [
    { q: 'How far should downspouts discharge from the foundation?', a: 'At minimum, discharge should be 6 feet from the foundation. Ideally, underground collection routes water to the street or a drainage easement 20–50 feet away depending on yard size and grade.' },
    { q: 'Can downspout collection connect to the city storm drain?', a: 'In Austin, discharge to a street or drainage easement is typically permitted. Direct connection to city storm drain infrastructure requires approval. We handle all permitting questions during the site visit.' },
    { q: "What if I don't have a good discharge point?", a: 'For properties without natural grade to the street or a drainage easement, we design dry well systems that store and slowly disperse water underground. We evaluate every discharge option during the site assessment.' },
    { q: 'Does downspout collection require gutter replacement?', a: "No. We connect to your existing downspouts at the base. You don't need to replace or modify your gutters." },
  ],
  // /drainage/drainage-driveway-grate-drain/
  driveway: [
    { q: 'What are the key considerations when selecting a driveway drain grate?', a: 'Load class, traffic patterns, environmental conditions, and aesthetics. Load class determines the weight a grate can support, so a driveway used by delivery trucks needs a different grate than one used only by personal vehicles.' },
    { q: 'Why is proper installation of driveway drain grates important?', a: 'Proper installation is critical for the performance, longevity, and safety of your drainage system. Incorrect installation may lead to inefficient drainage.' },
    { q: 'What products do you install?', a: 'We utilize top-tier products like NDS channel drains and grates, which are widely recognized for their reliability and ease of installation, combining concrete grate drains and metal channel drains for driveways.' },
  ],
  // /drainage/drainage-installation/
  installation: [
    { q: 'How do you tailor drainage solutions to individual properties?', a: 'Our experienced drainage contractors assess the terrain, slope, and specific requirements of your home to design the optimal drainage system solution.' },
    { q: 'Can you help with foundation moisture and water pooling in the yard?', a: 'Absolutely. Our team is adept at addressing foundation moisture issues and water pooling in your yard. Through a thorough assessment, we install a drainage system that addresses the problem.' },
    { q: 'Is the cost of drainage installation transparent and competitive?', a: 'Yes. We provide competitively priced, transparent installation costs that reflect the high-quality materials used and the attention to detail in our work.' },
  ],
  // /blog/backyard-drainage-solutions/
  backyard: [
    { q: 'What usually fixes a backyard drainage problem?', a: 'In most Austin backyards, the answer is a combination — French drains to intercept subsurface flow, downspout collection to handle roof runoff, and area drains for surface low spots.' },
  ],
  // /sump-pump-installation/ and /blog/exterior-sump-pump/
  sump: [
    { q: 'When is a sump pump the right answer?', a: 'Sump pumps allow us to collect water in a centralized low spot on the property, and then pump that runoff to an area that will drain naturally off the property. They are used when it is not possible to find or create enough elevation drop for water to drain above ground (also called sheet flow).' },
    { q: 'How does an exterior sump pump work?', a: 'We install the outdoor sump pump in the lowest spot in the yard and connect it to a pipe buried below ground. After a rain, the pump sends the water somewhere outside the area that has the high water issues — more often than not to the curb, where it flows into the street and the storm sewer system.' },
    { q: 'Do sump pumps need maintenance?', a: 'Your sump pump should be checked regularly for organic debris such as excess grass clippings, leaves or rocks, as these may clog the pump. Remember that sump pumps do not work if your property loses power.' },
  ],
  // /other/retaining-walls/
  retaining: [
    { q: 'What types of retaining walls do you build?', a: 'Poured concrete, metal (steel), limestone and wood retaining walls, plus stacked limestone, gabion and pre-manufactured block walls.' },
    { q: 'Do I really need a professional for a retaining wall?', a: 'Retaining walls seem relatively easy to install, but structure and stability are the most important element in any retaining wall so it can cope with the pressure of the land. It is important to hire a trained professional.' },
    { q: 'Can a retaining wall help with drainage?', a: 'Yes. We can help you design a retaining wall drainage plan that protects your landscape from water drainage and adds to the beauty and functionality of your property.' },
  ],
  // /landscape-contractor/
  landscape: [
    { q: 'What landscaping services do you offer?', a: 'Landscape design, hardscape installations, plant selection and care, and implementation of effective irrigation systems and drainage management — for both residential and commercial clients in and around Austin. We also provide post-installation plant care.' },
    { q: 'Why choose Austin Drainage + Landscape Development for my landscape project?', a: "We create unique landscapes that truly reflect our client's vision and taste. We guarantee satisfaction with our design and work." },
  ],
  // /turf/
  turf: [
    { q: 'Why combine turf with drainage?', a: 'Poor drainage kills lawns. Our approach combines professional turf installation with engineered drainage to eliminate puddles and keep your turf looking perfect — even after heavy rain.' },
    { q: 'Can I see a sample first?', a: 'Yes — free quote and turf samples are available.' },
  ],
};
