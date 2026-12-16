// Every testimonial on the current site (/testimonials/ and the home page), word for word.
// Names come from the Google review screenshots and the Divi testimonial modules.
// tags: which landing pages show them.
export type Testimonial = { name: string; text: string; tags: string[]; source?: string };

export const testimonials: Testimonial[] = [
  {
    name: 'Dasha',
    text: "I had flooding issues in my newly purchased 1965 house and had spoken with quite a few other companies who's suggestions were pretty far from away from necessary in order to fix the problem. ADLD came in, looked at the property, and within about 10 minutes had a really rational recommendation at a very reasonable price. From that moment on I could tell this was the right company to hire to fix the problem. They just finished the project which only took about two days to complete and the work they did was fantastic in both function + curb appeal. In addition, the overall communication was fantastic. Highly recommend you hire ADLD for your flooding/drainage issues!",
    tags: ['drainage', 'general'],
  },
  {
    name: 'Meghann Hallock',
    source: 'Google review',
    text: 'After having a complex landscaping job completed in our yard by another landscaping company that went wrong we turned to ADL for help. Our yard was facing water retention issues that we were concerned would effect our foundation, and was washing away our flower beds. We contacted ADL and immediately had a date set up for a consultation and proper survey of our yard. We were then given a very detailed comprehensive plan on how the yard would be remedied. Workers were kind, efficient, knowledgeable and did a wonderful job with our property. When we still had issues in a few areas after a rain with completion they came out and adjusted some of the work to make it right. So thankful that we could get our yard back in shape. Would recommend this company without reservation.',
    tags: ['drainage', 'landscaping', 'general'],
  },
  {
    name: 'George Rislov',
    source: 'Google review',
    text: "I had an old 1938 retaining wall collapse during recent storms, and contacted ADLD a few days later. I got an estimate quickly, and they came out and completed the work in 2 days. I can't say enough positive things about them. The wall looks great, the property was completely cleaned up afterward, and everyone I encountered was professional and courteous. Highly recommend them.",
    tags: ['retaining', 'hardscape', 'general'],
  },
  {
    name: 'Alicia Jones',
    text: 'Super affordable and managed to make our house not flood anymore while also having everything they built look like an intentional part of the landscaping.',
    tags: ['drainage', 'landscaping', 'turf', 'general'],
  },
  {
    name: 'Puneet',
    text: 'Kyle understood the problem very quickly and had a very clear idea on the solution. I have contacted many other firms until I came to knew about Austin Drainage + Landscape Development, none of them had this clear solution. Kyle was very professional and flexible during the entire process of the project',
    tags: ['drainage', 'general'],
  },
  {
    name: 'Brad B.',
    text: "I came back into town last night and see that you guys put the leaf guards on our channel drain. Thank you! Also, I meant to clean the leaves out beforehand, but between the weather and Christmas and our son getting sick, I just didn't get around to it. Well, your crew cleaned the leaves out when they put the mesh on. I am really surprised they did that and really appreciate it! I just wanted to send a note to say how grateful I was for your team going the extra mile. It really helps me out.",
    tags: ['channel', 'drainage'],
  },
  {
    name: 'James Hyde',
    source: 'Google review',
    text: 'As a general contractor, and with 3 decades of services in contracting in the Austin area, I have had great success in utilizing their services. I worked with Scott , directly for at least 15 years, on a frequent basis and I look forward to working with them in the future.',
    tags: ['general', 'hardscape', 'landscaping', 'retaining', 'turf'],
  },
  {
    name: 'Jennifer Johnson',
    source: 'Google review',
    text: 'Punctual, professional, honest, fair. Thanks again Dale Jennings.',
    tags: ['general', 'landscaping', 'hardscape', 'turf'],
  },
];

/** Up to `n` testimonials for a landing page: its own tags first, then general ones. */
export function testimonialsFor(tags: string[], n = 3) {
  const pick = testimonials.filter((t) => t.tags.some((x) => tags.includes(x)));
  const rest = testimonials.filter((t) => !pick.includes(t) && t.tags.includes('general'));
  return [...pick, ...rest].slice(0, n);
}
