/**
 * "A Brief History of Kilang Mountain": historical, cultural and tourism overview
 * written by Mark M. Alfinti, Chief Executive Officer of Kilang Adventures.
 *
 * Shown in full on /history and summarised on the home page. Edit the text here
 * and both places update.
 */

export const HISTORY = {
  title: "A Brief History of Kilang Mountain",
  place: "Kaltungo, Gombe State",
  subtitle: "Historical, Cultural and Tourism Overview",
  /** One-paragraph summary used on the home page. */
  summary:
    "Kilang Mountain, known in the Tangale language as “Pan Kilang” and referred to in some publications as “Tangale Peak”, is one of the distinctive natural landmarks of the Tangale geographical and cultural landscape. It deserves recognition not only as a destination for hiking and mountaineering, but also as a site of historical and cultural interest.",
  intro: [
    "Kilang Mountain, locally known in the Tangale language as “Pan Kilang” and also referred to as “Tangale Peak” in some publications, is one of the distinctive natural landmarks of the Tangale geographical and cultural landscape. It is located in present-day Kaltungo Local Government Area of Gombe State, Nigeria.",
    "Historical and geographical descriptions identify the mountain as a basaltic volcanic cone approximately 1,300 metres high, situated about eight kilometres southwest of Kaltungo and Shongom. Its distinctive rocky formation, elevated summit, surrounding landscape and challenging climbing routes make it an important feature of the area’s natural environment.",
    "The mountain has attracted interest from local residents, visitors, researchers, historians and adventure enthusiasts. Its significance, however, extends beyond its physical features. It also has a documented historical connection to the early twentieth-century colonial period. The events surrounding the death of Lieutenant G. F. Phillips in 1907 constitute one of the earliest extensively documented European climbing incidents associated with the mountain.",
    "Beyond its physical landscape, Kilang Mountain provides an important setting for exploring local history, community identity and the relationship between people and their natural environment. It therefore deserves recognition not only as a destination for hiking and mountaineering, but also as a site of historical and cultural interest.",
  ],
} as const;

/** Headline facts drawn from the overview. */
export const HISTORY_FACTS = [
  { value: "≈ 1,300 m", caption: "A basaltic volcanic cone" },
  { value: "8 km", caption: "Southwest of Kaltungo and Shongom" },
  { value: "1907", caption: "Earliest extensively documented European climbing incident" },
] as const;

export const HISTORY_BACKGROUND = {
  id: "background",
  title: "Historical and Cultural Background",
  body: [
    "The history of Kilang Mountain is closely connected to the historical settlement and cultural development of the surrounding area. The Tangale people are historically associated with this region and have maintained strong connections with their land, traditional institutions, settlements and natural landmarks.",
    "As is the case with many mountains in traditional African communities, Kilang Mountain may hold cultural significance beyond its geographical features. Its surroundings offer opportunities to investigate traditional knowledge, local history, community identity and the relationship between people and their natural environment. Specific accounts concerning the mountain’s origin, traditional ownership, historical events and earlier uses require further documentation through oral interviews with community elders and consultation of relevant historical records.",
  ],
} as const;

export const HISTORY_NATURE = {
  id: "natural-significance",
  title: "The Mountain and Its Natural Significance",
  body: [
    "Kilang Mountain is recognised for its rocky landscape, elevated terrain and scenic natural environment. These geographical features make it an attractive setting for hiking, mountaineering, sightseeing, nature appreciation and outdoor recreation. The mountain also offers opportunities to promote environmental awareness, biodiversity conservation and sustainable tourism in Kaltungo and across Gombe State.",
  ],
} as const;

export const HISTORY_1907 = {
  id: "1907",
  title: "Historical Account of the 1907 British Colonial-Era Incident",
  body: [
    "One of the significant historical events associated with Kilang Mountain occurred on 9 April 1907, when British colonial officer Lieutenant G. F. Phillips died during an attempted ascent of the mountain. Historical research by Jörg Adelberger, published in 1994 under the title “An Incident at Kilang Mountain: A Further Note on the Death of Lieutenant G. F. Phillips”, examined colonial archival records relating to the incident.",
    "The published research reports that Phillips sustained fatal injuries after falling against rocks. His remains were subsequently recovered, and he was buried on 21 April 1907 at the British Colonial Residency in Ture-Mai, Kaltungo Local Government Area of Gombe State.",
    "According to the account provided in the original document, the tombstone was sent from England by his mother, Mrs T. H. Phillips. The tombstone remains standing to this day. This incident forms an important part of the documented history associated with Kilang Mountain. Further examination of the original archival records and local accounts would help establish a fuller and more detailed history of the event.",
  ],
  timeline: [
    { date: "9 April 1907", event: "Lieutenant G. F. Phillips dies during an attempted ascent of the mountain." },
    { date: "21 April 1907", event: "He is buried at the British Colonial Residency in Ture-Mai, Kaltungo." },
    { date: "1994", event: "Jörg Adelberger publishes his study of the colonial archival records." },
  ],
} as const;

export const HISTORY_MODERN = {
  id: "modern-times",
  title: "Kilang Mountain in Modern Times",
  body: "In addition to its historical and cultural significance, Kilang Mountain has considerable potential to become a recognised tourism destination. The development of the Kilang Hiking and Mountaineering Expeditions presents opportunities to advance the following objectives:",
  objectives: [
    "Promoting tourism and preserving cultural heritage",
    "Encouraging unity and peaceful coexistence",
    "Creating opportunities for leisure and recreational activities",
    "Engaging young people and supporting economic empowerment",
    "Strengthening community collaboration and social integration",
    "Promoting healthy living through outdoor activities",
    "Positioning Kilang Mountain as a recognised tourist destination",
  ],
} as const;

export const HISTORY_CONCLUSION = {
  id: "conclusion",
  title: "Conclusion",
  body: [
    "Kilang Mountain is an important geographical and historical landmark in Kaltungo, Gombe State, Nigeria. Its natural features, its association with the surrounding communities and the documented 1907 colonial-era tragedy make it worthy of further historical investigation, documentation and preservation.",
    "The story of Kilang Mountain should extend beyond hiking and recreation. The mountain deserves to be researched, documented and preserved for future generations as part of the historical and cultural heritage of the Tangale people in Gombe State.",
  ],
} as const;

export const HISTORY_AUTHOR = {
  name: "Mark M. Alfinti",
  role: "Chief Executive Officer, Kilang Adventures",
  organisation: "Organisers of the Kilang Hiking & Mountaineering Expeditions",
  phones: ["08031907825", "08027367193"],
} as const;
