# Meridian — recording guide

## Open the product

Open `meridian.html` in a current desktop browser. The website and the working platform are separate: choose **Open demo** to enter the workspace, and **Website** to return.

The HTML includes the PDF text-extraction engine and two municipal reference sheets. No application account or map API key is required. Live imagery and public GIS queries need an internet connection. Save the HTML to a stable location and use the same browser if you want browser-local scenarios and document history to persist. There is no server-side account or collaboration service in this build.

## Choose a recording path

**For a reliable rehearsal:** click **Open recorded example**. This loads an actual public-data investigation of Cherry Hill Road in Princeton. Its source capture times are retained, and the workspace marks it **Recorded evidence**. The aerial imagery still loads from NJOGIS. Use **Refresh live analysis** when you want new service responses.

**For a fresh investigation:** search an address or enter latitude, longitude, zoom to parcel scale, and click a parcel. You can also draw a search area or search the visible map and filter assessor acreage. Then choose **Run site analysis**. Statewide parcel discovery is supported where the public source returns a record; detailed zoning connectors currently cover Princeton and Trenton. Other municipalities retain the document-based review workflow and an explicit unresolved district where appropriate.

The recorded example is **John Witherspoon Woods**, an exact match to a NJDEP preserved-open-space record. It is a useful negative case: the proposed housing layout can fit geometrically while the preservation record still prevents advancing that proposal. It is not presented as available land for development.

## A 90-second recording

Use **Present** in the platform header for chapter shortcuts. The right-arrow key advances those chapters when you are not editing a field. The chapter buttons open real views; they do not simulate an analysis or fabricate a result.

| Time | On screen | What to communicate in your own words |
|---|---|---|
| 0–8 s | Minimal homepage, then Open demo | What Meridian is and why you wanted to build it. A land decision depends on disconnected maps, documents and assumptions. |
| 8–20 s | Open recorded example; pan or zoom the actual aerial map | The parcel is real. Point out the parcel identifier and the source capture state. If using the recorded investigation, call it recorded public evidence. |
| 20–34 s | Decision → preserved-land issue | Open the source inspection. Show the exact parcel match, Princeton ownership and encumbrance record. Explain why a visually attractive site can still fail an acquisition screen. |
| 34–48 s | Evidence → Inspect R-1 T | Show the original municipal sheet and page-linked numeric candidates. The sheet is printed Rev. 2/2023 and has not been confirmed current. Values stay unapproved until their context and applicability are reviewed. |
| 48–66 s | Scenarios → save baseline, edit plan, save an alternative | Change the number of buildings, an assumed buffer or footprint and show the map respond. Compare saved inputs, geometry and modeled economics. Distinguish assumed costs from verified facts. |
| 66–78 s | Comparison / Decision | Explain that a different layout changes the spatial result but does not remove the preserved-land restriction. Show the next action and assign an owner if useful. |
| 78–90 s | Review & export report → Download PDF | Show the executive decision, vector site map, scenario table and source register. Close with how you built the workflow: public GIS queries, local PDF text extraction, deterministic spatial/financial calculations, and evidence-linked decisions. |

Keep the narration natural. The feature tour should support three points: **what you built, why it matters to you, and how it works**. A short explanation of a difficult engineering choice is more useful than naming every control.

## Prepare the comparison before filming

1. Load the recorded example and open **Scenarios**.
2. Save the untouched proposal as **Baseline concept**.
3. Open **Site plan**. Change **Buildings requested** from 1 to 3 and **Wetland / flood extra buffer** from 15 to 50 ft. These are illustrative inputs, not verified requirements.
4. If modeling three sale units, separately change **Proposed units** and **Sale units** to 3. Building count and sale-unit count are intentionally separate inputs.
5. Return to Scenarios and save **Three-building concept**. The side-by-side table highlights changed values.
6. For an optional second interaction, choose **Test 12 orientations**. The system tests a discrete set of rotations against the conservative grid and selects the best tested result. It is not a globally optimal or engineered site plan.

Both alternatives should continue to show the preservation restriction. Do not frame an improved financial result as making this parcel legally developable.

## What is working

- Real NJ aerial imagery, parcel lookup, address/coordinate search, area search and acreage filtering.
- Public flood, wetland, water/sewer service-area, nearby water, road, soil and elevation requests, with explicit unavailable states.
- Statewide preserved-open-space screening with exact parcel-ID matches distinguished from general intersections.
- Princeton and Trenton municipal zoning adapters; mapped districts do not establish permitted use.
- Local PDF text extraction, document search, page navigation, numeric candidate review and provenance when a reviewed value is applied.
- Multiple concept footprints, rotation tests, building-spacing assumptions, a rectangular parking-area allowance, septic candidate area and editable setbacks/buffers.
- Saved alternatives with inputs, map geometry, economics and decision comparisons, scoped to the selected parcel.
- An editable build-to-sell model, sensitivity cases, cost-based ROI and a simple staged capital/schedule model.
- Historical 2020 Census county population, housing units, land area and calculated density, plus manual source-based market/community evidence.
- Next-action owners, dates, status and evidence references.
- A readable report preview and downloadable PDF with vector maps, scenarios, findings, sources and assumptions.

## Boundaries to describe accurately

This is a working browser prototype. It does not claim company adoption, deployment to a customer, a Palantir affiliation, survey accuracy, full statewide zoning-rule extraction, title clearance, utility capacity, septic approval, or professional engineering certification.

Document candidates use text extraction and transparent patterns. They are not an LLM legal interpretation, and scanned PDFs require an OCR text layer or a pasted excerpt. Local rules, exceptions, dates and district applicability need review. The two embedded Princeton sheets are official source documents with an older printed revision, not a certification of current requirements.

The site layout uses a coarse conservative grid. Parking is a preliminary area/rectangle allowance; it does not lay out compliant stalls, circulation, fire access, ADA routes, stormwater, grading or a subdivision. Elevations are public DEM samples, not a surveyed road crown or flood boundary. If a service fails, the result remains unresolved.

Financial figures are assumptions. The model does not include a full debt-draw schedule, discounted cash-flow analysis, tax treatment or current sales comparables. Census county counts are historical context, not a project demand forecast.

The report is generated from the active investigation and its saved alternatives. Uploaded PDFs and extracted text are retained in this browser when IndexedDB is available; scenarios and tasks use local browser storage. Export the report before clearing browser data.

## Before recording

- Use a desktop viewport around 1440–1600 pixels wide and browser zoom at 100%.
- Open the demo once so imagery is loaded. If you refresh the analysis, wait for the live requests to finish before filming the recorded walkthrough.
- Open each municipal reference sheet once; text extraction is local and the extracted document will be available on the next visit in the same browser.
- Prepare the two named alternatives. Start from the baseline if you want to show the change live.
- Download one report in advance and check the first page at normal reading size.
- If an external source is down, use the labeled recorded example and say so. Do not imply a cached response is a new live query.

## Source notes for the recorded example

- Parcel: NJOGIS, `1114_3901_13`, block 3901 / lot 13, Cherry Hill Road, Princeton, assessor acreage 41.18.
- Preserved-land record: NJDEP Open Space, feature 45988, John Witherspoon Woods, owner Princeton, encumbrance “Encumbered,” exact parcel match.
- Municipal district intersections: R-1 T and R-A T. The source service's URL retains “Draft” wording; the connected municipal ArcGIS item is titled “2026 Zoning (Authoritative).” The current ordinance remains the authority for use and dimensional requirements.
- Municipal source sheets: [R-1 T](https://www.princetonnj.gov/DocumentCenter/View/3113/R-1-T-PDF) and [R-A T](https://www.princetonnj.gov/DocumentCenter/View/3105/R-A-T-PDF-), printed Rev. 2/2023.
- Every investigation retains its own returned source URLs and capture times in the report.

Mozilla PDF.js 5.6.205 is bundled under the Apache 2.0 license. Its license is provided in `THIRD-PARTY-NOTICES.txt`.
