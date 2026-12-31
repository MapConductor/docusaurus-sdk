/**
 * `@mapconductor/docusaurus-for-arcgis/dsl`: the map views of ```mapconductor blocks. The
 * remark plugin finds this entry through the `mapconductor.docusaurus` field of
 * package.json. Data only (no map SDK at build time): a design is written as
 * `ArcGISDesign.None` and carried by its name (design.ts).
 */
import type { DslModule, MapViewDefinition } from '@mapconductor/docusaurus-sdk/dsl';

/** The design constants of @mapconductor/react-for-arcgis's `ArcGISDesign`. */
const NAMES = ["None", "Streets", "Imagery", "ImageryStandard", "ImageryLabels", "LightGray", "LightGrayBase", "LightGrayLabels", "DarkGray", "DarkGrayBase", "DarkGrayLabels", "Navigation", "NavigationNight", "StreetsNight", "StreetsRelief", "Topographic", "Oceans", "OceansBase", "OceansLabels", "Terrain", "TerrainBase", "TerrainDetail", "Community", "ChartedTerritory", "ColoredPencil", "Nova", "ModernAntique", "Midcentury", "Newspaper", "HillshadeLight", "HillshadeDark", "StreetsReliefBase", "TopographicBase", "ChartedTerritoryBase", "ModernAntiqueBase", "HumanGeography", "HumanGeographyBase", "HumanGeographyDetail", "HumanGeographyLabels", "HumanGeographyDark", "HumanGeographyDarkBase", "HumanGeographyDarkDetail", "HumanGeographyDarkLabels", "Outdoor", "OsmStandard", "OsmStandardRelief", "OsmStandardReliefBase", "OsmStreets", "OsmStreetsRelief", "OsmLightGray", "OsmLightGrayBase", "OsmLightGrayLabels", "OsmDarkGray", "OsmDarkGrayBase", "OsmDarkGrayLabels", "OsmStreetsReliefBase", "OsmBlueprint", "OsmHybrid", "OsmHybridDetail", "OsmNavigation", "OsmNavigationDark"];
const designs: Record<string, unknown> = Object.fromEntries(NAMES.map((name) => [name, { $mc: 'ArcGISDesign', v: name }]));

/** The key is not written in the Markdown: the build reads it from the site's environment. */
const envParams = { apiKey: 'PUBLIC_ARCGIS_API_KEY' };

export const mapViews: MapViewDefinition[] = [
  { name: 'ArcGISMapView', tag: 'ArcGISMapView', client: '@mapconductor/docusaurus-for-arcgis/view', designs: { namespace: 'ArcGISDesign', values: designs }, envParams },
  { name: 'ArcGISMapView2D', tag: 'ArcGISMapView2D', client: '@mapconductor/docusaurus-for-arcgis/view-2d', designs: { namespace: 'ArcGISDesign', values: designs }, envParams },
];

export default { mapViews } satisfies DslModule;
