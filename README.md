# JupyterLite Malaria StoryMaps

![Atlas-style illustration of a mosquito beneath a globe centered on Africa, with a wetland in the background.](assets/malaria-atlas.jpg)

*Cover illustration by the Malaria StoryMaps project, generated with OpenAI in December 2026. The project dedicates its rights in the artwork under CC0. [Image provenance and prompt](#splash-illustration) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)*

**Open a StoryMap** · [Changing burden, 2000–2024](https://jltobias.github.io/JupyterLite-Malaria-StoryMaps/storymaps/#tour=burden) · [Elimination milestones, 2007–2024](https://jltobias.github.io/JupyterLite-Malaria-StoryMaps/storymaps/#tour=elimination) · [Explore the globe](https://jltobias.github.io/JupyterLite-Malaria-StoryMaps/storymaps/#tour=burden&view=globe)

[Malaria Atlas Project maps](https://data.malariaatlas.org/maps) · [MAP data platform](https://data.malariaatlas.org/) · [Historical malaria map (Our World in Data)](https://ourworldindata.org/malaria-past-prevalence) · [Wikimedia Commons map collection](https://commons.wikimedia.org/wiki/Category:Malaria_maps)

[Project homepage](https://jltobias.github.io/JupyterLite-Malaria-StoryMaps/) · [Download CC0 stories and artwork (ZIP)](https://jltobias.github.io/JupyterLite-Malaria-StoryMaps/malaria-cc0.zip) · [Data sources](#data-sources-and-attributions) · [References](REFERENCES.md)

How has malaria incidence changed in Nigeria since the Abuja declaration? When did Sri Lanka interrupt local transmission, and when did WHO certify it malaria-free? This browser atlas takes readers through those questions in two six-stop tours. Select a year on the timeline or a numbered map pin to open its story, country trend, and sources.

## Inside the StoryMaps

- **Changing burden** follows six public health decisions, from the 2000 Abuja declaration to Mozambique’s 2024 vaccine introduction. Each stop pairs the decision with the national incidence estimate for that year. [Sources for all six stops](REFERENCES.md#changing-burden)
- **Elimination milestones** follows six WHO certifications, from the United Arab Emirates in 2007 to Egypt in 2024. The dates mark certification. Each story explains the local history behind it. [Certification sources](REFERENCES.md#elimination-milestones)
- **Explore a year or country.** Switch between the 2D map and the rotatable globe, adjust the map year, or inspect a country by name. The colors show annual new cases per 1,000 people at risk. Hatched areas have no published estimate for that year. The country picker includes small island states omitted by the map scale. Copy the browser address to share a stop, projection, country, and year. [Incidence series and data vintage](REFERENCES.md#storymap-incidence-data)

The layout takes its cue from the Ebola StoryMaps project’s timeline, numbered pins, and side-by-side story panel. The malaria tours use original narratives, country-level data, and locally bundled map layers. [Ebola StoryMaps project](https://github.com/jltobias/JupyterLite-Ebola-1976-2026-StoryMaps)

## Planned additions

- **Jupyter Book.** Illustrated chapters will walk readers through the maps and explain what each indicator measures. The book will use publishing tools from the Jupyter Book Project. [Jupyter Book guide](https://jupyterbook.org/stable/) · [Project Jupyter et al., 2025](https://doi.org/10.25080/hwcj9957)
- **JupyterLite lab.** Readers will be able to open a notebook in their browser, select countries and years, and plot new malaria cases per 1,000 people at risk. The browser environment comes from the JupyterLite contributors. [JupyterLite documentation](https://jupyterlite.readthedocs.io/en/stable/)
- **3D terrain map.** A regional terrain view is planned alongside the live globe.

For a longer historical view, Hay and colleagues traced malaria’s range from around 1900 to 2002. Max Roser digitized their first figure for Our World in Data. [Hay et al., 2004](https://pubmed.ncbi.nlm.nih.gov/15172341/) · [Roser, 2019](https://ourworldindata.org/malaria-past-prevalence)

## Global malaria in 2025

The World Health Organization (WHO) estimated **287 million cases** across 80 malaria-endemic countries and **634,000 deaths** worldwide. The corresponding rates were **64.2 cases per 1,000 people at risk** and **14.2 deaths per 100,000 people at risk**. [WHO, *World malaria report 2026*](https://www.who.int/publications/i/item/9789240127111) · [Global Health Observatory estimates](https://www.who.int/data/gho/data/themes/malaria)

The WHO African Region accounted for about **94% of global cases** and **95% of global deaths**. Within that region, children under five accounted for about **75% of malaria deaths**. [WHO Global Health Observatory](https://www.who.int/data/gho/data/themes/malaria)

## Public reuse

The project dedicates its rights in the original tour narratives, documentation, StoryMap code, and AI-generated splash illustration to the public domain under **CC0 1.0 Universal**. You can copy, translate, adapt, and redistribute these materials, including commercially, without asking permission or giving attribution. The download contains both tours in Markdown and JSON, their source links, the cover image, and the dedication. [Download the CC0 collection](https://jltobias.github.io/JupyterLite-Malaria-StoryMaps/malaria-cc0.zip) · [CC0 summary](https://creativecommons.org/publicdomain/zero/1.0/) · [Full legal text](LICENSE)

| When reusing | Terms and credit |
| --- | --- |
| Incidence values, including values shown on maps and charts | The World Bank: *World Development Indicators*, indicator `SH.MLR.INCD.P3`: World Health Organization, Global Health Observatory Data Repository/World Health Statistics. The project reshaped the observations into annual series and displays rounded rates. When sharing the data or map, retain the credit, link the license and World Bank dataset terms, and identify your changes. [Indicator](https://data.worldbank.org/indicator/SH.MLR.INCD.P3) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [World Bank dataset terms](https://www.worldbank.org/ext/en/legal/terms-conditions/datasets) |
| Geographic boundaries | Made with Natural Earth. Tom Patterson, Nathaniel Vaughn Kelso and contributors, *1:110 million Admin 0 – Countries*, v5.1.1 (2022). The atlas retains the source geometry and selects names and identifiers for display. [Exact source file](https://github.com/nvkelso/natural-earth-vector/blob/v5.1.1/geojson/ne_110m_admin_0_countries.geojson) · [Public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/) |
| Bundled map libraries | Retain the copyright and permission notices when redistributing D3 or InternMap. D3 Geo also includes a GeographicLib MIT notice. [D3 Array notice](storymaps/vendor/d3-array-LICENSE.txt) · [D3 Geo and GeographicLib notices](storymaps/vendor/d3-geo-LICENSE.txt) · [InternMap notice](storymaps/vendor/internmap-LICENSE.txt) |
| Homepage and references page | GitHub Pages adds theme styles and heading links to these pages. Retain the component notices when redistributing the rendered pages. [Pages software and icon credits](assets/pages-notices.txt) |
| Linked maps, articles, images, and data portals | The original publishers specify reuse terms for their materials. The source guide below links to the relevant providers. Wikimedia Commons gives the creator and license on each file page. [Data sources and attributions](#data-sources-and-attributions) |

**Comparison with Cartography and Disease.** The boundary file meets that project's public-domain-or-CC0 rule. The WHO/World Bank incidence values that color the map carry an attribution license, so the colored map falls outside the stricter standard. The CC0 download contains the stories and cover. See the review for the exact files, terms and implications for the Polio atlas. [Reuse review, December 16, 2026](REFERENCES.md#reuse-review) · [Cartography map acceptance checklist](https://github.com/jltobias/JupyterLite-Cartography-and-Disease-StoryMaps/blob/d14d6c6/STORYMAP_PLAN.md#map-acceptance-checklist)

## Data sources and attributions

The tours use WHO incidence estimates from the World Bank’s November 2026 database release, which covers 2000–2024. The 2025 snapshot above comes from the separate *World malaria report 2026*. The World Bank series preserves missing observations, including gaps after certification. Tour pins mark approximate places mentioned in the stories. [Bundled incidence data](storymaps/data/incidence.json) · [Publication citations and story sources](REFERENCES.md)

The country boundaries come from Natural Earth’s public-domain 1:110m Admin 0 countries dataset, version 5.1.1. The maps use Mike Bostock’s D3 Geo, D3 Array, and bundled InternMap code. [Natural Earth boundaries](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/) · [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/) · [D3 Geo](https://github.com/d3/d3-geo) · [D3 Geo license](storymaps/vendor/d3-geo-LICENSE.txt) · [D3 Array license](storymaps/vendor/d3-array-LICENSE.txt) · [InternMap license](storymaps/vendor/internmap-LICENSE.txt)

| Source | What readers can explore | Credit and access |
| --- | --- | --- |
| WHO Global Health Observatory | Country and global estimates of cases and deaths, plus indicators for bed nets, indoor spraying, testing, and treatment. | WHO and its reporting countries. [Malaria indicators](https://www.who.int/data/gho/data/themes/malaria) |
| Malaria Atlas Project (MAP) | Downloadable gridded estimates of malaria risk, burden, and intervention coverage. | MAP releases its own maps under CC BY 3.0. For survey records or routine case data, consult the original provider credit supplied with the download. [Data platform](https://data.malariaatlas.org/) · [MAP open-access policy](https://malariaatlas.org/open-access-policy/) |
| World Bank Open Data | Country and regional incidence series per 1,000 people at risk, indicator `SH.MLR.INCD.P3`. | WHO supplies the estimates. The World Bank distributes the series. [World Development Indicators](https://data.worldbank.org/indicator/SH.MLR.INCD.P3) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Our World in Data (OWID) | Historical context, interactive charts, and downloadable time series. | Max Roser and Hannah Ritchie wrote the overview. OWID processes the WHO incidence series distributed by the World Bank. Third-party data retain their source licenses. [Malaria overview](https://ourworldindata.org/malaria) · [Incidence chart and CSV](https://ourworldindata.org/grapher/incidence-of-malaria) |
| UNICEF Data | Household survey indicators on malaria testing for children under five with fever and use of first-line antimalarial treatment. | UNICEF credits the underlying household surveys and licenses the dataset download. [Malaria dataset](https://data.unicef.org/resources/dataset/malaria/) · [Indicator definitions](https://data.unicef.org/topic/child-health/malaria/) · [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/) |
| Humanitarian Data Exchange (HDX) | Country-level humanitarian datasets, including WHO health indicators for Kenya covering malaria incidence. | The UN Office for the Coordination of Humanitarian Affairs hosts HDX. Each record identifies its provider and license. [WHO’s HDX catalogue](https://data.humdata.org/en/organization/world-health-organization) · [Kenya health indicators](https://data.humdata.org/dataset/who-data-for-ken) |
| Wikimedia Commons | Browse maps of malaria worldwide or explore the collection of maps of Africa. | For each map you reuse, credit the creator listed on its file page and follow that file’s license or public-domain notice. [Map collection](https://commons.wikimedia.org/wiki/Category:Malaria_maps) · [Commons reuse guide](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) |

Full citations for the report, articles, and incidence chart appear in [REFERENCES.md](REFERENCES.md).

## Splash illustration

The cover is an original illustration created for this project with OpenAI’s built-in image generation tool. Its globe is decorative.

<details>
<summary>Image generation prompt</summary>

Create a panoramic 3:1 illustrated atlas frontispiece for a GitHub project on malaria through time and place. On a warm ivory field, a single finely engraved mosquito in profile balances a large blue-green terrestrial globe centered on Africa. Let the globe’s fine graticule and the soft relief of the land give it depth. Use an editorial natural-history print style with indigo ink, muted teal and small touches of ochre, generous margins, and crisp shapes that read well at README width. No lettering, numbers, logos, data markers or legends.

</details>
