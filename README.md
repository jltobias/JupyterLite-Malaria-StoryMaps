# JupyterLite Malaria StoryMaps

![Atlas-style illustration of a mosquito beneath a globe centered on Africa, with a wetland in the background.](assets/malaria-atlas.jpg)

[Malaria Atlas Project maps](https://data.malariaatlas.org/maps) · [MAP data platform](https://data.malariaatlas.org/) · [Historical malaria map (Our World in Data)](https://ourworldindata.org/malaria-past-prevalence) · [Wikimedia Commons map collection](https://commons.wikimedia.org/wiki/Category:Malaria_maps)

[Project homepage](https://jltobias.github.io/JupyterLite-Malaria-StoryMaps/) · [Data sources](#data-sources-and-attributions) · [References](REFERENCES.md)

Where was malaria common a century ago, and where does it take the greatest toll today? This project is a browser-based atlas in development. The aim is to let readers follow a place through time, inspect the evidence behind a map, and reproduce a chart in a notebook.

## What we plan to build

- **Jupyter Book.** Illustrated chapters will walk readers through the maps and explain what each indicator measures. The book will use publishing tools from the Jupyter Book Project. [Jupyter Book guide](https://jupyterbook.org/stable/) · [Project Jupyter et al., 2025](https://doi.org/10.25080/hwcj9957)
- **JupyterLite lab.** Readers will be able to open a notebook in their browser, select countries and years, and plot new malaria cases per 1,000 people at risk. The browser environment comes from the JupyterLite contributors. [JupyterLite documentation](https://jupyterlite.readthedocs.io/en/stable/)
- **Story maps with a timeline.** A reader will be able to step through dated maps and see how malaria’s geographic range changed. Hay and colleagues traced that range from around 1900 to 2002. Max Roser digitized their first figure for Our World in Data, showing where and when malaria receded. [Hay et al., 2004](https://pubmed.ncbi.nlm.nih.gov/15172341/) · [Roser, 2019](https://ourworldindata.org/malaria-past-prevalence)
- **2D maps, 3D maps, and globes.** A 2D map will let readers compare country rates for the same year. A 3D view will show regional patterns against terrain, and a rotatable globe will put each region in its worldwide context.

## Global malaria in 2025

The World Health Organization (WHO) estimated **287 million cases** across 80 malaria-endemic countries and **634,000 deaths** worldwide. The corresponding rates were **64.2 cases per 1,000 people at risk** and **14.2 deaths per 100,000 people at risk**. [WHO, *World malaria report 2026*](https://www.who.int/publications/i/item/9789240127111) · [Global Health Observatory estimates](https://www.who.int/data/gho/data/themes/malaria)

The WHO African Region accounted for about **94% of global cases** and **95% of global deaths**. Within that region, children under five accounted for about **75% of malaria deaths**. [WHO Global Health Observatory](https://www.who.int/data/gho/data/themes/malaria)

## Data sources and attributions

The snapshot above uses WHO estimates. The following portals provide data for readers to explore while the book, lab, and maps are in development.

| Source | What readers can explore | Credit and access |
| --- | --- | --- |
| WHO Global Health Observatory | Country and global estimates of cases and deaths, plus indicators for bed nets, indoor spraying, testing, and treatment. | WHO and its reporting countries. [Malaria indicators](https://www.who.int/data/gho/data/themes/malaria) |
| Malaria Atlas Project (MAP) | Downloadable gridded estimates of malaria risk, burden, and intervention coverage, with public HTTP access. | MAP supplies citations and reuse terms for individual layers. [Data platform](https://data.malariaatlas.org/) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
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
