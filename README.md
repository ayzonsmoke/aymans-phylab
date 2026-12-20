# Ayman’s PhyLab

[![Open Ayman’s PhyLab — interactive AQA A-level physics](assets/phylab-banner.webp)](https://ayzonsmoke.github.io/aymans-phylab/)

**[Open Ayman’s PhyLab](https://ayzonsmoke.github.io/aymans-phylab/)**

Explore 102 interactive A-level physics activities, from pendulum motion to particle physics. Make predictions, test them on live graphs and check your reasoning with worked examples.

## Run locally

Open index.html in a modern browser. Keep models.js, app.js, spring.html and the assets folder beside it. No build, account or network is required for calculations. The standalone edition is generated with node bundle.cjs. To deploy the modular edition, place the four web files and assets folder in the GitHub Pages publishing folder. The previous Spring Lab remains available at spring.html.

## Try these investigations

- Search 29. Set launch speed to 20 m/s. Compare 30° and 60°. Both land about 35.3 m away, with different peak heights. Sweep the flight fraction to follow the path.
- Search 20. Double slit separation and look for half the fringe spacing. Change the horizontal axis to wavelength for a different experiment.
- Search 70. Leave discharge selected. Record readings at 0, 1, 2, 3 and 4 seconds. Open Practical analysis in the notebook. The log plot should give a slope of −0.5 per second and a time constant of 2 seconds.
- Search 79. Try several seeds, then compare with 80. Individual counts fluctuate around an exponential trend.

## Research and scope

The [AQA 7408 subject content](https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification/subject-content) provides the topic structure. Every activity links to the relevant section. IDs 1–84 follow the original menu. IDs 85–99 sample the five option areas. IDs 100–102 complete the practical mapping. AQA specifies subject content, not these particular models, graphics or questions.

The [AQA practical assessment list](https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification/practical-assessment) and [practical handbook](https://filestore.aqa.org.uk/resources/physics/AQA-7407-7408-PHBK.PDF) inform the practical selections.

| RP | Activity IDs | Main analysis |
|---|---|---|
|1|19|Fundamental vs reciprocal length|
|2|20, 21|Fringe spacing and grating angle|
|3|100|Height vs time squared|
|4|40|Wire extension vs load|
|5|44|Resistance vs length|
|6|48|Terminal voltage vs current|
|7|52, 53|Period squared vs mass or length|
|8|59, 101|Isothermal and isobaric changes|
|9|70|Log of remaining fraction vs time|
|10|73|Force vs current|
|11|102|Peak induced voltage vs absolute cosine|
|12|81|Corrected count rate vs inverse distance squared|

## Limits and checks

The catalogue combines graphical calculators, schematic diagrams and experiments. A sweep changes a parameter. It is not a real-time solver. Schematics are illustrative and the graph and numeric output carry the quantitative result. Lines between categorical states only guide the eye. Some models are qualitative or use enrichment formulas. The circuit builder is restricted to two resistors. Optional topics are samples. The practice generator checks a numerical result within 1% with a small absolute tolerance near zero. Reasoning is self-marked. These are original exercises, not official exam materials.

Progress and theme use local browser storage when available. Data tables live in memory and are lost on reload. Practical fits use matching controls and finite transformed values. Both fits keep sources separate and average matching repeats before fitting. The default prefers observed readings. See [Research and design notes](Research.md) for the method and limitations. Model data generally omit random errors. No hands-on certification is implied.

Run node test.cjs in this directory for the model and mock DOM checks. They exercise 102 defaults, three settings for each of 254 controls, SVG numeric validity, recording, practical analysis and 17 numerical benchmarks. These checks do not certify every formula, browser rendering, accessibility or mobile layout.

## Refined edition

Use ☆ Save for favourites and the Saved filter to reopen them. Resume returns to your most recent activity. Completion, favourites, theme and most recent activity use browser storage if permitted. Experiment settings and notebook readings persist while navigating PhyLab during one page session.

Enter a number next to a slider for precise control. Values snap to the nearest available step. Drag on the graph or use its left and right arrow keys. Pin a reference curve and change another variable to compare results on shared axes. Switching the horizontal variable clears the reference. In the notebook, use Save graph for an SVG or export the raw readings to CSV. On the graph, points are filtered to match the other controls. Model values are purple circles and observations are red squares. Repeat bars show the mean ± half-range.

The mass–spring, pendulum and driven oscillator activities have a separate fixed-settings motion button. Playback speed affects both this animation and parameter sweep. Drawings are schematic. Use the numerical results to read physical quantities.

### Verification

Run node test.cjs for 762 control settings, 17 reference results, one additional benchmark per activity and 5 invalid-domain checks. For the optional integration suite, run node bundle.cjs, then install jsdom version 26 as a development dependency and run node integration.cjs in this folder. The web app itself needs no installed packages. The integration suite uses the bundled HTML in a simulated DOM, checks all 102 activity workflows, then tests the separate Spring Lab. It stubs file downloads and animation timing. It does not test native rendering, actual downloaded files, or touch hardware.

## Live explanations and worked solutions

Each activity explains the current point beside its controls. Select Use my settings under Practice to create a fixed worked example. Adjusting the graph then changes the live explanation while leaving that example intact. New question generates another set of inputs. Outside a model’s valid range, the interface explains why the point is unavailable.

Each solution separates the method, numerical substitution and interpretation. One mark is self-assessed for the method and one is available for the result. The checker accepts numbers only. This is an original practice rubric. Simulated or illustrative values should be read from the model when no closed-form calculation is appropriate.

For a check, open activity 33 and set time to 5.3 s, mass to 65 kg and drag coefficient to 0.4 kg/m. Select Use my settings. The speed should be 34.428 m/s. Increase time and compare the changing drag and acceleration with the saved example.

