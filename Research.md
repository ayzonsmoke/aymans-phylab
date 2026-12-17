# Ayman’s PhyLab · Research and design notes

## What to try first

Open **48 · EMF and internal resistance**. Choose **Predict before you try**, make a prediction and explain what happens to the lost volts. Then open the notebook. At 0.4 A enter observed voltages 2.2, 2.4 and 2.6 V. The mean should be 2.4 V with a half-range of 0.2 V. At 0.8 A enter 1.8 V. The slope between the means is −1.5 V/A, giving an internal resistance of 1.5 Ω. These are illustrative data. The simulated cell can have a different internal resistance.

## What informed this release

| Evidence | Design response | Limit |
|---|---|---|
| [AQA assessment scheme](https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification/scheme-of-assessment) assigns 40% to mathematical skills at Level 2 or above and at least 15% to practical knowledge and skills. | Keep raw observations visible, show the transformation behind practical plots and separate model readings from measurements. | The two percentages can overlap. They are not a recommended allocation of revision time. |
| [AQA practical assessment](https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification/practical-assessment) and [practical handbook](https://filestore.aqa.org.uk/resources/physics/AQA-7407-7408-PHBK.PDF#page=44) cover data analysis and uncertainties. | Repeated observations give a mean, half-range, relative spread and vertical bars on the original graph. | Half-range only measures scatter. Identical repeats can still have calibration or resolution errors. Bars do not include horizontal uncertainty. Transformed graphs do not propagate the bars. |
| [AQA physics command words](https://www.aqa.org.uk/resources/science/as-and-a-level/physics-7407-7408/teach/command-words) distinguish predictions, calculations and explanations. | A prediction, a numerical answer and a worked explanation are separate steps. | The checker assesses numbers. Students judge explanations using the marking guidance. These are original exercises. |
| [Miller, Lasry, Chu and Mazur, 2013](https://eric.ed.gov/?id=EJ1015727) studied prediction and correct observation in physics lectures. [PhET’s active learning guidance](https://phet.colorado.edu/assets/virtual-workshop/Active_Learning_with_PhET.pdf) discusses guided exploration. | Ask what changes before revealing the second result. The two cases differ in exactly one control. | The research concerns other learning settings. No measured improvement is claimed for PhyLab. |
| [US Institute of Education Sciences practice guide](https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf#page=20) recommends alternating worked examples with independent practice. | Study a chosen point, then try a new problem without opening its solution. | A new numerical example can still use the same procedure. Mix topics to practise selecting the correct method. |
| [Australian Education Research Organisation](https://www.edresearch.edu.au/summaries-explainers/explainers/spacing-retrieval) discusses spaced retrieval and feedback. | Missed predictions and first numerical attempts enter Review due. Correct attempts schedule later practice by activity. | The 1, 3, 7 and 14 day intervals are a design choice. They are not a validated schedule for this learner. Storage is local and may be unavailable for offline files. |
| [W3C guidance on colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) and [dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements) emphasises alternatives to colour and dragging. | Use circles and squares for readings, dashed references for continuous curves, and offer input fields, keys and clicks. | This is not an accessibility certification. A screen-reader and real-device audit remains useful. |

## How the notebook decides what to fit

1. The raw graph groups observations by the selected horizontal variable. The practical analysis uses the variable appropriate to the practical. Other settings must match.
2. The default fit prefers observations when available. You can explicitly select model or observed data. The two sources never contribute to one line.
3. Matching repeats form one arithmetic mean at each input value. The practical applies its transformation to these means and omits undefined results. Each input value contributes one equal-weight point.
4. Half-range is (largest − smallest) / 2. A zero mean has no defined percentage spread. Save raw data before reloading.
5. A slope alone cannot establish a relationship. Look for curvature, systematic offsets and scatter. A two-point fit cannot establish linearity.

## Three improvements worth testing next

**1. Explain a surprising result.** Add a small set of carefully reviewed distractors and explanations for common misconceptions. Start with zero velocity at the top of a vertical throw, potential versus field, and current in series circuits. The [EEF secondary science guidance](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/science-ks3-ks4) supports surfacing existing ideas. Its audience is younger than A-level, so pilot questions with A-level students before relying on them.

**2. Uncertainty in gradients.** Add a manual steepest and shallowest acceptable line tool for practical plots with user-entered instrument uncertainties. Check it against the [AQA handbook treatment](https://filestore.aqa.org.uk/resources/physics/AQA-7407-7408-PHBK.PDF#page=45). A repeat half-range alone cannot supply all the error bounds.

**3. Real-device usability.** Test keyboard navigation, zoom, screen-reader output, graph labels and touch interactions with students. Keep advanced tools in optional sections. Check whether a learner can find a missed topic and interpret a graph without prompting.

## Verification

Automated checks cover 102 numerical benchmarks, 17 further reference values, 5 invalid cases and 762 input settings. The jsdom test checks five prediction scenarios per activity, the worked example flow, scheduling and an observed internal-resistance fit. Downloads are stubbed, and jsdom cannot certify actual layout, browser rendering or device interaction.
