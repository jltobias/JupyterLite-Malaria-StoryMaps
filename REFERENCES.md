# References

These sources accompany the [project introduction](README.md) and the StoryMap tours. The [data source guide](README.md#data-sources-and-attributions) credits the portals and links to the datasets. See [public reuse](README.md#public-reuse) for the original CC0 materials and the terms for reusing third-party data and maps.

## Reuse review

Reviewed December 16, 2026, against *Cartography and Disease StoryMaps*, revision `d14d6c6`. That project checks the rights of the exact digital file before displaying a map, tile, terrain layer, or other geographic image, including a remote embed. It requires public-domain or CC0 evidence and free access, display and reuse. Its plan applies the same test to a locator's underlying data. It separately documents dataset sources and transformations and preserves software licenses. [Source and reuse policy](https://github.com/jltobias/JupyterLite-Cartography-and-Disease-StoryMaps/blob/d14d6c6/README.md#source-and-reuse-policy) · [Locator and map acceptance rules](https://github.com/jltobias/JupyterLite-Cartography-and-Disease-StoryMaps/blob/d14d6c6/STORYMAP_PLAN.md#editorial-sequence)

| Material reviewed | Finding |
| --- | --- |
| Country boundaries, 2D map and globe | The exact Natural Earth file meets the public-domain rule. The browser draws both projections from that local file. [Boundary source and changes](#country-boundaries) |
| Incidence layer and country trend charts | The WHO series distributed through the World Bank is CC BY 4.0. The license permits attributed reuse. Its use to color countries puts the choropleth outside the benchmark's public-domain-or-CC0 rule for map inputs. A strict version could use the cleared country outlines and tour pins as a locator and link to the publisher's incidence chart, or use a verified public-domain or CC0 series. [Data credit and terms](#storymap-incidence-data) |
| Cover and story download | The project's December 2026 mosquito-and-globe illustration is original decorative artwork generated with OpenAI. The ZIP contains the JPEG, the two tours in Markdown and JSON, and the CC0 dedication for rights the contributors hold. The publisher links in the stories lead to works under their own terms. [Cover and prompt](README.md#splash-illustration) · [Download contents](scripts/build-reuse-package.cjs) · [Dedication](LICENSE) |
| Tour evidence and external figures | Each of the 12 stops links to its historical evidence. The WHO report supplies the separately dated 2025 figures on the homepage. The Hay et al. figure, Roser's redrawing, MAP maps, Commons collection, UNICEF and HDX records are external reading or data links. The atlas displays its own maps and charts. [Changing burden](#changing-burden) · [Elimination milestones](#elimination-milestones) · [Reports and research](#malaria-reports-research-and-data) · [Provider credits](README.md#data-sources-and-attributions) |
| Bundled StoryMap software | Mike Bostock's D3 Array 3.2.4, its embedded InternMap, and D3 Geo 3.1.1 use the ISC license. D3 Geo also includes code from Charles Karney's GeographicLib under MIT. The distributed notices must accompany copies of the software. [D3 Array source](https://github.com/d3/d3-array/tree/v3.2.4) · [InternMap source](https://github.com/mbostock/internmap) · [D3 Geo source](https://github.com/d3/d3-geo/tree/v3.1.1) · [Bundled notices](README.md#public-reuse) |
| Generated homepage and references page | GitHub Pages adds Primer styling and AnchorJS heading links. The component credits cover the theme, compiled CSS and the heading-link icon. [Pages software and icon credits](assets/pages-notices.txt) |

**Application to Polio.** The Polio repository already applies its public-domain-or-CC0 test to every reproduced map, basemap, terrain layer, image **and dataset**. Its reuse guide records two public-domain U.S. statistical tables, Natural Earth files and four archival images with individual rights records. It lists WHO, GPEI and Our World in Data international series as publisher links. For a new Polio item, use its exact file or edition, verify the provider's rights statement and free access, record any changes, and carry the credit into each map, notebook or download that uses it. [Polio policy and item records, revision 76aab15](https://github.com/jltobias/JupyterLite-Polio-StoryMaps/blob/76aab15/REUSE.md#source-and-reuse-policy)

## StoryMap incidence data

The World Bank: *World Development Indicators*, “Incidence of malaria (per 1,000 population at risk)” (`SH.MLR.INCD.P3`): World Health Organization, Global Health Observatory Data Repository/World Health Statistics. Database update November 11, 2026. Retrieved December 15, 2026. Credit the Bank and WHO, retain the links to the license and dataset terms, and describe changes when redistributing. [Indicator](https://data.worldbank.org/indicator/SH.MLR.INCD.P3) · [Indicator metadata and license designation](https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SH.MLR.INCD.P3) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [World Bank dataset terms](https://www.worldbank.org/ext/en/legal/terms-conditions/datasets)

The snapshot groups 2000–2024 observations into annual series for 217 countries and economies and retains the World Bank's published world aggregate. A null means the source lacks an estimate. The stored values match the API observations. The maps group rates into color bands, and labels round rates for display. Each rate estimates annual new cases per 1,000 people at risk in the reporting area. The tour pins mark approximate story locations. A country's rate in a milestone year cannot establish the impact of a local intervention. [Observations query](https://api.worldbank.org/v2/country/all/indicator/SH.MLR.INCD.P3?format=json&source=2&date=2000:2026&per_page=20000) · [Country and economy lookup](https://api.worldbank.org/v2/country?format=json&per_page=400) · [Bundled snapshot with attribution](storymaps/data/incidence.json)

## Country boundaries

Tom Patterson, Nathaniel Vaughn Kelso and the Natural Earth contributors. *1:110 million Admin 0 – Countries*, version 5.1.1, May 2022. The publisher places its vector releases in the public domain and provides free downloads. The map uses this edition's generalized, de facto boundaries for all tour years. [Tagged file record](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.1/geojson/ne_110m_admin_0_countries.geojson) · [Exact GeoJSON download](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.1/geojson/ne_110m_admin_0_countries.geojson) · [Publisher's item record](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/) · [Public-domain statement](https://www.naturalearthdata.com/about/terms-of-use/)

Verified December 16, 2026. All 177 geometries and their order match the tagged file. The project keeps the English name (`NAME_EN`) and uses `ISO_A3_EH` as the feature ID, with `CYN` for Northern Cyprus, `SOL` for Somaliland and `XKX` for Kosovo. It omits the remaining source attributes. The original download date was not recorded. [Bundled boundaries and credit](storymaps/data/world.geojson)

## Changing burden

| Tour stop | Source for the story |
| --- | --- |
| Nigeria, 2000 | African Heads of State and Government. (2000, April 25). *The Abuja Declaration on Roll Back Malaria in Africa*. Section 3 sets the treatment and prevention targets. [Declaration, African Union archive (PDF)](https://au.int/sites/default/files/pages/32904-file-2000_abuja_declaration.pdf) |
| Uganda, 2004 | Uganda Ministry of Health. (2011). *Uganda National Malaria Control Policy*. Section 1.1 (printed p. 8) describes the evidence behind the 2004 treatment decision. [Policy (PDF)](https://library.health.go.ug/sites/default/files/resources/Uganda%20National%20Malaria%20Control%20Policy%202011.pdf#page=6) |
| Senegal, 2007 | World Health Organization. (2010). *World malaria report 2010*. Box 5.1 (p. 26) describes the introduction of rapid diagnostic tests in Senegal and the change in reported case counts. [Report](https://www.who.int/publications/i/item/9789241564106) |
| India, 2016 | Government of India, Ministry of Health and Family Welfare. (2016). *National framework for malaria elimination in India 2016–2030*. [Framework, hosted by WHO India](https://www.who.int/india/publications/m/item/national-framework-for-malaria-elimination-in-india-2016-2030) |
| Brazil, 2022 | Pan American Health Organization. (2022, May 12). *Brasil lança plano nacional para eliminação da malária no país, com apoio da OPAS*. Brazil launched its plan on May 11. [Announcement in Portuguese](https://www.paho.org/pt/noticias/12-5-2022-brasil-lanca-plano-nacional-para-eliminacao-da-malaria-no-pais-com-apoio-da-opas) |
| Mozambique, 2024 | WHO Regional Office for Africa. (2024, August 5). *Mozambique introduces R21 vaccine, bolstering malaria control efforts*. [News release](https://www.afro.who.int/countries/mozambique/news/mozambique-introduces-r21-vaccine-bolstering-malaria-control-efforts) |

## Elimination milestones

Each stop uses the year WHO granted certification. WHO reviews evidence that local transmission stopped throughout the country for at least three consecutive years and that its surveillance and response systems can prevent transmission from becoming re-established. [WHO Global Malaria Programme, *Malaria elimination certification process*](https://www.who.int/teams/global-malaria-programme/elimination/certification-process)

| Tour stop | Source for the story |
| --- | --- |
| United Arab Emirates, 2007 · Morocco, 2010 | WHO Global Malaria Programme. (2025, July 15 update). *Countries and territories certified malaria-free by WHO*. The Eastern Mediterranean Region entries give both dates. [Certification register](https://www.who.int/teams/global-malaria-programme/elimination/countries-and-territories-certified-malaria-free-by-who) |
| Sri Lanka, 2016 | WHO Regional Office for South-East Asia. (2016, September 5). *WHO certifies Sri Lanka malaria-free*. [Announcement](https://www.who.int/southeastasia/news/detail/05-09-2016-who-certifies-sri-lanka-malaria-free) |
| Paraguay, 2018 | World Health Organization. (2018, June 11). *WHO certifies Paraguay malaria-free*. [Announcement](https://www.who.int/news/item/11-06-2018-who-certifies-paraguay-malaria-free) |
| China, 2021 | World Health Organization. (2021, June 30). *From 30 million cases to zero: China is certified malaria-free by WHO*. [Announcement](https://www.who.int/news/item/30-06-2021-from-30-million-cases-to-zero-china-is-certified-malaria-free-by-who) |
| Egypt, 2024 | World Health Organization. (2024, October 20). *Egypt is certified malaria-free by WHO*. [Announcement](https://www.who.int/news/item/20-10-2024-egypt-is-certified-malaria-free-by-who) |

## Malaria reports, research, and data

- Hay, S. I., Guerra, C. A., Tatem, A. J., Noor, A. M., & Snow, R. W. (2004). The global distribution and population at risk of malaria: past, present, and future. *The Lancet Infectious Diseases*, 4(6), 327–336. DOI 10.1016/S1473-3099(04)01043-6. [PubMed](https://pubmed.ncbi.nlm.nih.gov/15172341/)
- Our World in Data. (2026). *Data page: New cases of malaria per 1,000 people at risk*. Data from the World Health Organization’s Global Health Observatory via the World Bank, processed by Our World in Data. Accessed December 15, 2026. [Chart and source metadata](https://ourworldindata.org/grapher/incidence-of-malaria)
- Roser, M. (2019, April 25). *Malaria was common across half the world – since then it has been eliminated in many regions*. Our World in Data. The map adapts Figure 1 from Hay et al. (2004). [Article and map](https://ourworldindata.org/malaria-past-prevalence)
- Roser, M., & Ritchie, H. (2015). *Malaria*. Our World in Data. Updated February 2024. [Article](https://ourworldindata.org/malaria)
- UNICEF. (2022). *Malaria data*. UNICEF Data. [Dataset](https://data.unicef.org/resources/dataset/malaria/) · [Companion indicator definitions](https://data.unicef.org/topic/child-health/malaria/)
- World Health Organization. (2026). *World malaria report 2026: Ten years of progress and challenges towards the targets of the global technical strategy*. Geneva, Switzerland. ISBN 978-92-4-012711-1. [Report](https://www.who.int/publications/i/item/9789240127111) · [Global Health Observatory summary, accessed December 15, 2026](https://www.who.int/data/gho/data/themes/malaria)

## Computational publishing

- Project Jupyter, Bolyen, E., Caporaso, J. G., Cockett, R., Garside, D., Holdgraf, C., Hollands, A., Kent, J., Koch, F., Madge, J., McKay, M., Morrison, M., Pérez, F., Purves, S., Kelley, M. R., Rose, B. E. J., Sharan, M., Sipőcz, B. M., van der Walt, S. J., & Whitaker, K. J. (2025). Jupyter Book 2 and the MyST Document Stack: A modular, extensible, web-native stack for authoring and publishing computational narratives. *Proceedings of the 24th Python in Science Conference*, 173–193. [DOI 10.25080/hwcj9957](https://doi.org/10.25080/hwcj9957) · [Jupyter Book citation guide](https://jupyterbook.org/cite/)
