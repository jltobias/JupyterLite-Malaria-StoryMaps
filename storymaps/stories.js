// SPDX-License-Identifier: CC0-1.0
window.MALARIA_TOURS = [
  {
    id: "burden",
    title: "Changing burden",
    description: "Follow six public health decisions from Abuja to Zambézia. The map shows estimated new malaria cases per 1,000 people at risk in the year of each stop.",
    stops: [
      {
        id: "nigeria-2000",
        year: 2000,
        iso: "NGA",
        name: "Nigeria",
        title: "The Abuja declaration",
        lon: 7.5,
        lat: 9.1,
        text: "In April 2000, African leaders met in Abuja and set targets for getting treatment and insecticide-treated nets to people at risk. The declaration gives the tour a starting point for following Nigeria’s malaria burden over the next two decades.",
        sourceTitle: "African Heads of State and Government, Abuja Declaration (2000), §3",
        sourceUrl: "https://au.int/sites/default/files/pages/32904-file-2000_abuja_declaration.pdf"
      },
      {
        id: "uganda-2004",
        year: 2004,
        iso: "UGA",
        name: "Uganda",
        title: "A change in first-line treatment",
        lon: 32.4,
        lat: 1.3,
        text: "Between 2002 and 2004, Ugandan monitoring sites found that the standard malaria treatment was failing more often. In 2004 the ministry chose artemisinin-based combination therapy as the first-line treatment for uncomplicated malaria.",
        sourceTitle: "Uganda Ministry of Health, National Malaria Control Policy (2011), §1.1",
        sourceUrl: "https://library.health.go.ug/sites/default/files/resources/Uganda%20National%20Malaria%20Control%20Policy%202011.pdf#page=6"
      },
      {
        id: "senegal-2007",
        year: 2007,
        iso: "SEN",
        name: "Senegal",
        title: "Testing changes how cases are counted",
        lon: -14.5,
        lat: 14.5,
        text: "In 2007 Senegal began introducing rapid malaria tests in public health centres and posts. A patient with fever could now have a diagnosis confirmed on site. This change matters when comparing clinic reports across years. The map uses WHO’s estimate of new cases in the population at risk.",
        sourceTitle: "WHO, World malaria report 2010, box 5.1 (p. 26)",
        sourceUrl: "https://www.who.int/publications/i/item/9789241564106"
      },
      {
        id: "india-2016",
        year: 2016,
        iso: "IND",
        name: "India",
        title: "A national goal for elimination",
        lon: 79.1,
        lat: 23.4,
        text: "India launched its national elimination framework in February 2016, setting a goal of ending local transmission by 2030. The country’s timeline lets readers follow malaria incidence before and after the framework’s launch.",
        sourceTitle: "Government of India, National framework for malaria elimination in India 2016–2030",
        sourceUrl: "https://www.who.int/india/publications/m/item/national-framework-for-malaria-elimination-in-india-2016-2030"
      },
      {
        id: "brazil-2022",
        year: 2022,
        iso: "BRA",
        name: "Brazil",
        title: "A timetable from Brasília",
        lon: -47.9,
        lat: -15.8,
        text: "Brazil presented its elimination plan in Brasília in May 2022. It set separate targets for reaching zero malaria deaths by 2030 and ending local transmission by 2035. The incidence map follows a third measure, the annual rate of new cases among people at risk.",
        sourceTitle: "PAHO, Brazil’s malaria elimination plan (May 12, 2022, in Portuguese)",
        sourceUrl: "https://www.paho.org/pt/noticias/12-5-2022-brasil-lanca-plano-nacional-para-eliminacao-da-malaria-no-pais-com-apoio-da-opas"
      },
      {
        id: "mozambique-2024",
        year: 2024,
        iso: "MOZ",
        name: "Mozambique",
        title: "Vaccination begins in Zambézia",
        lon: 36.9,
        lat: -16.4,
        text: "Mozambique began introducing the R21 malaria vaccine in August 2024. The first phase targeted 22 districts in Zambézia province. The map gives the national incidence estimate for that year. Measuring the impact of the rollout would require follow-up in the districts where children received the vaccine.",
        sourceTitle: "WHO Africa on the 2024 vaccine introduction",
        sourceUrl: "https://www.afro.who.int/countries/mozambique/news/mozambique-introduces-r21-vaccine-bolstering-malaria-control-efforts"
      }
    ]
  },
  {
    id: "elimination",
    title: "Elimination milestones",
    description: "Visit six countries in the year WHO certified them malaria-free. Certification follows at least three consecutive years without local transmission and a review of the country’s ability to prevent its return.",
    stops: [
      {
        id: "united-arab-emirates-2007",
        year: 2007,
        iso: "ARE",
        name: "United Arab Emirates",
        title: "How a country enters the register",
        lon: 54.3,
        lat: 24.0,
        text: "The United Arab Emirates entered WHO’s malaria-free register in 2007. The year on this timeline records WHO’s decision. Before a country can apply, it must document at least three consecutive years without indigenous malaria cases.",
        sourceTitle: "WHO register of countries certified malaria-free",
        sourceUrl: "https://www.who.int/teams/global-malaria-programme/elimination/countries-and-territories-certified-malaria-free-by-who"
      },
      {
        id: "morocco-2010",
        year: 2010,
        iso: "MAR",
        name: "Morocco",
        title: "Certification reaches the Maghreb",
        lon: -6.6,
        lat: 32.0,
        text: "WHO certified Morocco malaria-free in 2010, three years after the United Arab Emirates. Both appear in WHO’s Eastern Mediterranean Region. Moving between their pins shows how that reporting region spans North Africa and the Arabian Peninsula.",
        sourceTitle: "WHO register of countries certified malaria-free",
        sourceUrl: "https://www.who.int/teams/global-malaria-programme/elimination/countries-and-territories-certified-malaria-free-by-who"
      },
      {
        id: "sri-lanka-2016",
        year: 2016,
        iso: "LKA",
        name: "Sri Lanka",
        title: "Mobile clinics on the island",
        lon: 80.7,
        lat: 7.8,
        text: "Sri Lanka sent mobile clinics into areas with high transmission so people could get tested and treated promptly. By 2012 the island had interrupted local transmission. In September 2016 WHO certified the country malaria-free.",
        sourceTitle: "WHO certifies Sri Lanka malaria-free",
        sourceUrl: "https://www.who.int/southeastasia/news/detail/05-09-2016-who-certifies-sri-lanka-malaria-free"
      },
      {
        id: "paraguay-2018",
        year: 2018,
        iso: "PRY",
        name: "Paraguay",
        title: "Two species, two timelines",
        lon: -57.6,
        lat: -23.4,
        text: "Paraguay recorded its last locally acquired falciparum malaria case in 1995. The last local vivax malaria case followed in 2011. The two dates trace different histories within the same country. WHO certified Paraguay malaria-free in June 2018.",
        sourceTitle: "WHO certifies Paraguay malaria-free",
        sourceUrl: "https://www.who.int/news/item/11-06-2018-who-certifies-paraguay-malaria-free"
      },
      {
        id: "china-2021",
        year: 2021,
        iso: "CHN",
        name: "China",
        title: "Verifying four years at zero",
        lon: 104.0,
        lat: 35.5,
        text: "China applied for certification in 2020 after four consecutive years without an indigenous case. An independent WHO panel visited in May 2021 to review the evidence and the country’s plans for preventing transmission from returning. Certification followed in June.",
        sourceTitle: "WHO’s announcement of China’s certification",
        sourceUrl: "https://www.who.int/news/item/30-06-2021-from-30-million-cases-to-zero-china-is-certified-malaria-free-by-who"
      },
      {
        id: "egypt-2024",
        year: 2024,
        iso: "EGY",
        name: "Egypt",
        title: "From Aswan to certification",
        lon: 32.9,
        lat: 24.1,
        text: "In 2014, Egypt contained a small malaria outbreak in Aswan Governorate. Health teams identified and treated cases, controlled mosquitoes and shared information with residents. A decade later, in October 2024, WHO certified Egypt malaria-free.",
        sourceTitle: "Egypt is certified malaria-free by WHO",
        sourceUrl: "https://www.who.int/news/item/20-10-2024-egypt-is-certified-malaria-free-by-who"
      }
    ]
  }
];
