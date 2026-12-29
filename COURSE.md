# Applied Machine Learning study guide

## Source map

Page numbers refer to PDF positions, which sometimes differ from printed slide numbers. The guide focuses on taught concepts. It omits administration, biographies, media clips and bibliographies. Use the original PDFs alongside it for full figures and worked classroom exercises. Original PDFs are excluded from the deployable site.

| Supplied PDF | Pages used | Strata lessons |
|---|---|---|
| L1 Introduction to Machine Learning 2026 | 5–132 | How machines learn, choosing an approach |
| L2 Performance Measurement for Machine Learning | 2–67 | Precision and recall, image quality and error |
| L3 KNN, SVM, Dimensionality Reduction and Feature Extraction | 5–63 | K-nearest neighbours, support vector machines, feature selection and PCA |
| L4&5 Linear And Logistic Regression | 12–110 | Linear regression, multiple regression, gradient descent, logistic regression |
| L6 k-Means Clustering | 3–15 | k-Means clustering |
| L6 DBSCAN | 3–26 | DBSCAN |
| L7 Heirarchical Clustering | 3–35 | Hierarchical clustering |
| L8 RNNs LSTMs CB | 3–103 | Neural networks, recurrent networks, long short-term memory |
| L9 Transformers | 18–96 | Self-attention, transformer blocks. Pages 2–17 review L8. |

The lecture summaries condense the key ideas. Supplementary panels include original examples, mathematical derivations and occasional worked values from the slides. Training curves and token scores are illustrative. The SVM exercise fixes the orientation, PCA uses two dimensions, and the recurrent and attention labs use small numerical examples. The transformer output exercise isolates temperature scaling. These labs teach individual operations rather than training production models.

### Reading notation

- L3 PDF page 15 displays an average of similarities under the symbol d. Strata explicitly subtracts it from one for increasing-distance ranking.
- L4&5 uses m and b for the fitted line and also discusses c as an intercept. The descent lesson maps P, α and cost c to w, η and J in a scalar example.
- L6 DBSCAN page 13 describes a symmetric shared-origin relation. Strata distinguishes the figure's density-connected terminology from directional reachability.
- L8 uses k and j for retained and added context. L9 uses k for an attention key. Their roles differ.
- The L2 page 29 diagram uses relevance and selection. Read relevant as actually positive and selected as predicted positive.

## Cortex review

Reviewed the [published HTML](https://jonathanzammit4.github.io/cortex-academy/) and [GitHub README](https://github.com/jonathanzammit4/cortex-academy). This was a source review, without comparative user testing.

| Finding | Design response |
|---|---|
| Cortex offers a low-friction single file, a dashboard, prerequisites and related lessons across several subjects. | Strata keeps static hosting and hash links, with a persistent lecture sidebar, last-lesson resume and direct page references. The build adds a Node dependency for authors. |
| The gradient, softmax and other widgets encourage experimentation. | Each Strata lesson pairs a controllable example with worked mathematics and Python. |
| The roadmap includes planned topics and mixes ML with systems and Python. | Navigation follows the supplied unit and displays implemented lessons. |
| In the live HTML, routing, content, persistence, CSS and widget code share one file. | Content, numerical tasks, formula rendering, simulations and testing live in separate modules. |
| Cortex has flashcards, project checklists, notes, backups and revision tools. | Strata retains local notes and progress and adds calculation practice. It does not import Cortex data or reproduce its dashboard, backup, bookmarks, flashcards or project tracker. |
