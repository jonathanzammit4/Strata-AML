import { lessons as previous, terms } from "./foundations.js";
export { terms };
export const lessons = [];
function unit(
  id,
  source,
  title,
  intro,
  summary,
  practice = "",
  math = "",
  quiz = "",
) {
  const old = previous.find((x) => x.id === id);
  const [lab, tip, text] = practice.split("|");
  const [q, a, b, c, index, why] = quiz.split("|");
  const steps = math ? math.split("\n").map((s) => s.split("|")) : [];
  lessons.push({
    id,
    title,
    intro,
    lab,
    tip,
    text,
    q,
    answers: [a, b, c],
    correct: Number(index),
    why,
    ...old,
    steps: [...steps, ...(old?.steps || [])],
    source,
    summary,
    group: source.split(" · ")[0],
  });
}
unit(
  "learning",
  "L1 · pp. 5–85",
  "How machines learn",
  "Explore how a model learns from examples and why a perfect training score can be misleading.",
  `Human processing filters sensory input through attention and memory. Mental models help us generalise. A learning algorithm instead fits a representation to data under an objective. Moravec’s paradox cautions against equating fluent output with human development or competence across tasks. Generated code still needs verification to avoid technical debt.
A feature is information available at prediction time. Numerical measures, categories and learned embeddings can all be features. A labelled example pairs inputs with a target. Predicting a category is classification, predicting a quantity is regression. Check whether a simple rule already solves the task.
Training adjusts parameters. Validation guides model choices. The test set estimates performance on unseen examples. A proxy can reward the wrong behaviour, a spurious correlation can disappear after deployment, and a feature recorded after the outcome can leak the answer.`,
  "The generalisation gap|Move the model complexity slider. Find the lowest validation error.|Imagine fitting house prices. A constant misses differences between streets. A very flexible model can memorise unusual sales. These illustrative curves describe one possible experiment, not a universal law.",
  `Measure fit|E = mistakes / examples|Eight wrong labels out of 100 give 8% error. Compare splits using the same loss.
Compare splits|gap = Eᵥₐₗ − Eₜᵣₐᵢₙ|With 12% validation and 4% training error the gap is eight percentage points. A small gap with high errors suggests underfitting.
Select complexity|c* = argmin Eᵥₐₗ(c)|Pick the lowest validation error, then evaluate once on an independent test set. Repeatedly choosing by test results leaks information.`,
  "Which feature leaks information when predicting a late delivery at checkout?|Parcel weight|Actual delivery date|Destination|1|The actual date is only known after the prediction must be made.",
);
unit(
  "strategy",
  "L1 · pp. 86–132",
  "Choosing an approach",
  "Decide what a model can learn from labels, unlabelled examples, feedback or retrieved information.",
  `Supervised learning uses targets. Unsupervised learning discovers structure. Semi-supervised learning combines a small labelled set with unlabelled data. Self-supervision constructs targets from the input, such as a missing token. Reinforcement learning uses rewards for actions over time. RLHF applies human preferences, which can reward confident prose even when it is wrong.
Foundation models pair large-scale pre-training with adaptation. Zero-shot and few-shot prompting differ in examples supplied in context. Retrieval-augmented generation (RAG) brings in documents at inference. Fine-tuning updates weights. Training from scratch offers control at a high data and compute cost.
Learning Using Privileged Information (LUPI) lets a teacher use extra training information unavailable to the deployed student. Federated learning aggregates updates across sites. Consider consent, fairness, privacy, accountability and failure costs before deployment.`,
  "Budget for labels|Allocate a fixed budget between annotation cost and the number of examples.|Treat the available labels as a constraint. With many unlabelled examples, compare a semi-supervised baseline to fine-tuning. Label count alone cannot establish quality.",
  `Count labels|n = floor(B / c)|A €600 budget at €3 per example buys 200 labels. Leave room for quality checks.
Reserve evaluation|n_train = n − n_test|Holding out 20% leaves 160 examples for training and validation.
Assess uncertainty|SE ≈ √(p̂(1−p̂)/n_test)|At 80% accuracy on 40 independent cases, the approximate standard error is 6.3 percentage points. Rare subgroups may need more data.`,
  "Which approach can use a policy document updated this morning without retraining?|Training from scratch|Fine-tuning alone|RAG with an updated index|2|Retrieval supplies the current document at inference. Check that the generated answer uses it correctly.",
);
unit(
  "metrics",
  "L2 · pp. 2–56",
  "Precision and recall",
  "Measure the cost of missed detections and false alarms as the decision threshold changes.",
  `Choose an evaluation metric according to who is harmed by errors. In the SODA example, altitude changes the apparent size of objects. Break results down by altitude to expose weaknesses hidden in the average. Compare models on the same held-out data.
Use ground truth to distinguish true positives (TP), false positives (FP), true negatives (TN) and false negatives (FN). The slides give Rc = 80/(80+20) for 20 misses and Pr = 80/(80+20) for 20 false alarms. Specificity is TN/(TN+FP).
Sweeping thresholds traces the ROC curve (recall against false positive rate) and precision–recall curve (precision against recall). ROC-AUC measures ranking. Under severe imbalance inspect PR and average precision too. Saliency maps can be thresholded pixel by pixel.`,
  "Inspect the confusion matrix|Raise the minimum score for a positive prediction. Adjust β to change the weight on recall.|The sample contains four positives and six negatives. Read rows as actual classes and columns as predictions. A higher threshold removes positive calls. Precision may rise or fall.",
  `Separate denominators|Pr = TP/(TP+FP)  ·  Rc = TP/(TP+FN)|For TP=3, FP=2, FN=1, three of five alarms are real and three of four positives are found.
Combine both rates|F₁ = 2 Pr Rc / (Pr + Rc)|Substitute 0.6 and 0.75 to obtain 0.667. The harmonic mean penalises a low rate.
Weight recall|Fᵦ = (1+β²) Pr Rc / (β² Pr + Rc)|β = 2 gives 15/21 ≈ 0.714. β below one favours precision. With no positive calls precision is undefined.
Read the ROC point|FPR = FP/(TN+FP)|Two false alarms among six negatives give FPR = 1/3. Plot (1/3, 0.75).`,
  "Which metric directly asks how many real positives were found?|Recall|Precision|Specificity|0|Recall conditions on the actual positives, including missed cases.",
);
unit(
  "quality",
  "L2 · pp. 9–11, 57–67",
  "Image quality and error",
  "See why equal pixel errors can have different perceptual effects.",
  `Full-reference methods compare with an original. Reduced-reference methods compare selected descriptors. No-reference methods estimate quality without an original. SSD, MSE and RMSE quantify pixel errors. SNR compares signal power to noise power. PSNR uses a peak value. SSIM compares local luminance, contrast and structure.
Match the metric to the output. IoU measures intersection over union, Dice doubles overlap and divides by total mask sizes, and mAP averages detection AP across classes or evaluation settings. LPIPS uses learned visual features. BLEU and ROUGE check text overlap, BERTScore compares contextual representations. FID and CMMD compare image distributions, while CLIP Score assesses image–text alignment. Human preferences and model judges also require bias checks.`,
  "Distort a grayscale image|Increase the offset of alternating tiles and compare the reconstruction with the reference.|Every other tile is brighter. Half the pixels are unchanged, so the MSE is half the squared offset. Pixel values stay within the eight-bit range.",
  `Square each difference|SSD = Σᵢ (xᵢ − yᵢ)²|Errors 0 and 10 contribute 100 in total.
Restore the original units|MSE = SSD / N  ·  RMSE = √MSE|Two pixels give MSE 50 and RMSE 7.07. MAE averages absolute errors and gives 5.
Convert to decibels|PSNR = 10 log₁₀(MAX² / MSE)|With MAX = 255 and MSE = 50 this is 31.14 dB. A perfect reconstruction has infinite PSNR. Doubling nonzero errors costs about 6 dB.`,
  "Which comparison can be made without a reference image?|PSNR against the original|A no-reference quality estimate|SSD against the original|1|No-reference methods use properties of the output itself.",
);
unit(
  "knn",
  "L3 · pp. 5–21",
  "",
  "",
  `KNN stores examples and does its work at prediction time. Small k follows noise. Large k can blur boundaries. Use a majority vote for classification or average neighbours for regression. Scale numerical features using training statistics. One-hot encoding avoids imposing an order on nominal categories.
Euclidean distance measures straight-line separation. Manhattan sums absolute differences. Cosine similarity compares direction for nonzero vectors. For mixed data, Gower’s numerical similarity is sᵢ = 1 − |xᵢ−yᵢ|/Rᵢ for a nonzero range. Use ranks divided by R−1 for ordinal differences and equality for symmetric binary features.`,
  "",
  "Check the direction|d = 1 − mean(sᵢ)|The slides display the mean similarity under d. Subtract it from one before sorting in increasing dissimilarity. Identical records then have distance zero.",
);
unit(
  "svm",
  "L3 · pp. 22–32",
  "Support vector machines",
  "Find the widest gap between classes and identify the examples that constrain the boundary.",
  `A separating hyperplane divides feature space. Support vectors determine the margin. A soft margin allows violations. Larger C penalises these more heavily. Standardise features before tuning. A kernel computes similarity in a transformed space without explicitly constructing every transformed coordinate.
Linear kernels suit approximately straight boundaries. Polynomial kernels model interactions. The Gaussian RBF kernel has a reach controlled by γ. Large γ creates local influence. The lecture’s C = 100, γ = 30 example achieved perfect training accuracy but only 83% test accuracy.`,
  "Move the separator|Shift the vertical decision boundary and maximise its distance from the closest sample of either class.|The dashed lines mark the symmetric margin. This one-dimensional search fixes the orientation. A trained SVM can also rotate its boundary.",
  `Classify a point|ŷ = sign(wᵀx + b)|With w = 1 and b = −5, x = 3 gives −2 and x = 7 gives +2.
Measure clearance|distance = abs(wᵀx+b) / ‖w‖|Both points are two units away. With canonical scaling the two supporting planes are 2/‖w‖ apart.
Allow violations|min ½‖w‖² + C Σᵢ max(0, 1−yᵢ(wᵀxᵢ+b))|For labels ±1, a signed score of 0.4 incurs hinge loss 0.6. A score of 2 incurs zero.
Compare similarities|K(x,z) = exp(−γ‖x−z‖²)|At distance 2, γ = 1 gives about 0.018. Smaller γ broadens the influence.`,
  "What happens to RBF similarity at a fixed nonzero distance when γ increases?|It increases|It stays constant|It decreases|2|The exponent becomes more negative.",
);
unit(
  "pca",
  "L3 · pp. 33–63",
  "Feature selection & PCA",
  "Rotate an axis through a cloud of points to see which direction preserves the most variation.",
  `Irrelevant and redundant features can swamp distances. Filters use scores such as Pearson correlation or mutual information. Wrappers retrain models on candidate subsets, for example by greedy forward selection. Embedded approaches include LASSO. Selection keeps columns. Extraction creates new coordinates.
Principal component analysis (PCA) finds orthogonal directions of decreasing variance without labels. A low-variance direction can still carry the class signal. LDA uses labels for separation. t-SNE is useful for visualising local neighbourhoods.
In the digits example, 64 pixel features become 29 components at 95% retained variance. Use inner cross-validation to tune k, C or γ and outer folds to estimate performance. Fit scaling, selection and PCA inside each training fold.`,
  "Project onto one axis|Rotate the green line. Watch how much of the original variance survives.|Each orange segment is information lost when a point is replaced by its projection. The shortest total squared reconstruction error identifies the first principal direction.",
  `Centre the observations|Xᶜ = X − 1μᵀ|Subtract each column mean. Decide whether differences in units warrant standardisation.
Project onto a unit direction|zᵢ = (xᵢ − μ)ᵀu|At 0° only the first centred coordinate survives. At 45° add the two and divide by √2.
Maximise projected variance|S = (Xᶜ)ᵀXᶜ/(n−1)  ·  Su = λu|Maximising uᵀSu at unit length gives the leading eigenvector. The retained fraction is λ₁ divided by the sum of eigenvalues.`,
  "Which operation leaks information into a validation fold?|Fitting PCA before splitting|Learning means on training rows|Applying a frozen transform|0|Even unsupervised PCA uses the distribution of any rows supplied to fit.",
);
unit(
  "linear",
  "L4–5 · pp. 12–51",
  "",
  "",
  `Pearson’s r divides covariance by the product of standard deviations and measures linear association. A zero value can hide a curved relationship. A least squares line minimises squared vertical residuals. The slides use m and b for slope and intercept.
Look for curvature, unequal spread and dependence in residuals. Classical inference assumes an appropriate linear conditional mean, independent errors and constant variance, with normal errors for exact small-sample tests. Inspect individual misses as well as averages. Extrapolation beyond the training range is risky.
Correlation does not establish cause. In Simpson’s paradox, an association can reverse when groups are pooled because group proportions differ. Compare within-group slopes and investigate confounders before interpreting an overall trend.`,
  "",
  "Connect to the slide formula|m = (nΣxy − ΣxΣy) / (nΣx² − (Σx)²)|For (1,2), (2,4), (3,6), substitute (84−72)/(42−36) = 2. Then b = ȳ−mx̄ = 0.",
);
unit(
  "multiple",
  "L4–5 · pp. 52–58, 103–110",
  "Multiple regression",
  "Separate the contribution of each predictor and explore what happens when coefficients are penalised.",
  `Multiple linear regression fits a plane or hyperplane. Each coefficient describes a change holding other predictors fixed. Strong collinearity can make individual coefficients unstable. Training error alone cannot diagnose generalisation.
Underfitting often reflects high bias. Overfitting often reflects sensitivity to the training sample, or high variance. Regularisation discourages large coefficients. Scale predictors first so the penalty treats units comparably. Tune penalty strength on validation data.`,
  "Shrink the coefficients|Increase λ for a ridge fit with two centred, orthogonal predictors.|The unpenalised effects are 4 and 2. Each predictor has squared length one. Shrinking both reduces sensitivity to noise at the price of bias. The intercept is unpenalised.",
  `Write one row|Yᵢ = β₀ + β₁X₁ᵢ + β₂X₂ᵢ + ϵᵢ|With β₀ = 10 and inputs (1, 2), the predicted response is 10 + 4 + 4 = 18.
Stack rows|Y = Xβ + ϵ|Add a column of ones for the intercept. Setting the least squares gradient to zero gives XᵀXβ̂ = XᵀY. Use a numerical least squares solver in practice.
Add shrinkage|β̂ = (XᵀX + λI)⁻¹XᵀY|Here X and Y are centred and the intercept is separate. For XᵀX = I, divide each slope by 1+λ. At λ = 1 the prediction becomes 14.`,
  "With orthonormal columns and λ = 3, what does a slope of 4 become?|3|1|0|1|Divide by 1 + 3. Ridge shrinks continuously.",
);
unit(
  "descent",
  "L4–5 · pp. 59–74",
  "",
  "",
  `A point on the loss surface represents one setting of the parameters. Its height is the cost. The lecture update P ← P − α dc/dP moves against the slope. For a fitted line, update the slope and intercept together using derivatives calculated at the same old values.
Batch gradient descent uses all observations per update. Stochastic gradient descent uses one. Mini-batch updates trade noise against computation. Monitor the loss curve and stop when further improvement becomes negligible. A large learning rate can overshoot.`,
  "",
  "Translate the notation|P ↔ w, α ↔ η, c ↔ J|The lab reduces the problem to a single adjustable prediction so the entire loss curve is visible. Reset after twelve updates to try another rate.",
);
unit(
  "logistic",
  "L4–5 · pp. 75–102",
  "",
  "",
  `For dichotomous outcomes, model the conditional probability of a positive label. Introduce x₀ = 1 so the intercept w₀ belongs in wᵀx. The log odds are linear in the chosen features. Adding a squared feature can curve the decision boundary in the original coordinates.
A coefficient changes odds multiplicatively. Fit weights by minimising cross-entropy using independent observations and check for collinearity and perfect separation. A threshold turns the probability into an action. High accuracy can disguise missed rare events. One-vs-all trains one binary classifier per class and compares scores.`,
  "",
  "Read a coefficient|log(p/(1−p)) = wᵀx|If w₁ = ln 2 then a unit increase doubles the odds. Starting at p = 0.2 gives odds 0.25, then 0.5 and p = 1/3. In the demo w₀ = −5m and w₁ = m.",
);
unit(
  "means",
  "L6 · k-Means pp. 3–15",
  "k-Means clustering",
  "Alternate assignment and averaging to discover groups without class labels.",
  `Partition points into k nonempty subsets Sⱼ with centroids μⱼ. Lloyd’s algorithm assigns each point to the nearest centre, then replaces each centre by the mean of its members. Each stage cannot increase the squared objective. Different starts can converge to different local solutions.
In vector quantisation, centroids form a codebook and each observation stores a centre index. Plot within-cluster sum of squared errors against k. An elbow suggests diminishing returns. Unequal scales, outliers and elongated clusters can distort the result.`,
  "Run Lloyd’s algorithm|Change k and advance the iteration slider. Crosses mark the current centres.|The initial centres come from the first k samples. Each frame shows assignments to the displayed centres. An unchanged frame indicates a stable assignment or coincident update.",
  `Assign a sample|j* = argminⱼ ‖x − μⱼ‖²|At x = 4, centres 1 and 6 give squared distances 9 and 4. Choose 6.
Recompute a centre|μⱼ = Σₓ∈Sⱼ x / |Sⱼ||For the lecture triangle (−1,−2), (3,1), (7,−3), average each coordinate to obtain (3,−4/3).
Check the objective|SSE = Σⱼ Σₓ∈Sⱼ ‖x−μⱼ‖²|For points 4 and 6 the new mean 5 gives 1 + 1 = 2. Squaring is essential for the mean update.`.replace(
    "|Sⱼ|",
    "size(Sⱼ)",
  ),
  "Why can two runs with identical k disagree?|Labels are required|Means are random at every step|Different initial centres can lead to different local minima|2|Compare multiple starts using their final squared error.",
);
unit(
  "density",
  "L6 · DBSCAN pp. 3–26",
  "DBSCAN",
  "Discover dense regions, border points and isolated observations without setting a cluster count.",
  `Density-Based Spatial Clustering of Applications with Noise uses a radius ε and min_pts including the query point itself. A core point can expand a cluster. A non-core neighbour can join as a border point. Remaining observations are noise.
Direct reachability starts at a core point and can be asymmetric. Reachability follows chains. Slide 13 calls the shared-origin relation density-reachable and illustrates density-connected points. Standard terminology calls this symmetric relation density-connected.
A border point shared between groups can depend on traversal order. Naive neighbourhood queries lead to quadratic time overall. Spatial indexing can accelerate suitable low-dimensional data. One radius struggles with varying densities.`,
  "Grow dense regions|Change ε and min_pts. The ring shows the first sample’s neighbourhood.|Filled dots are core points, hollow dots are borders and grey crosses are noise. Try bridging two dense groups by increasing the radius.",
  `Count the neighbourhood|Nε(p) = {q : d(p,q) ≤ ε}|At positions 0, 1, 2, 5 with ε = 1, the neighbourhood of 1 contains 0, 1 and 2.
Start expansion|size(Nε(p)) ≥ min_pts|At min_pts = 3 only 1 is core. Its neighbours join but cannot expand the group.
Identify noise|cluster = {0, 1, 2}|Point 5 lies outside every core neighbourhood. An initially unassigned observation must be reconsidered if a later core reaches it.`,
  "With min_pts = 4, how many other neighbours make a point core?|Three|Fourteen|Five|0|The query contributes one to its own neighbourhood count.",
);
unit(
  "tree",
  "L7 · pp. 3–35",
  "Hierarchical clustering",
  "Read a dendrogram and change the rule used to merge groups.",
  `Agglomerative clustering starts with singleton clusters and merges the closest pair repeatedly. A distance matrix stores pairwise dissimilarities. Euclidean distance measures straight-line length, Manhattan sums absolute differences and Hamming counts mismatched positions, such as humid versus dry.
Single linkage uses the nearest pair and may chain observations. Complete linkage uses the farthest pair. Centroid linkage measures separation of means. A dendrogram records merge heights. Cutting across it selects a partition. Clustered heatmaps reorder rows or columns to reveal blocks of similar values. Check the colour scale and normalisation before interpreting a block.`,
  "Cut the dendrogram|Set the distance cut and choose linkage 1 for single or 2 for complete.|Leaves show positions on a number line. Merges at or below the orange cut belong to the same group. Horizontal spacing is for readability. Height carries the merge distance.",
  `Build distances|d(p,q) = √Σᵢ(pᵢ−qᵢ)²|Points at 1, 2 and 6 have pair distances 1, 5 and 4. Merge 1 and 2 first.
Choose linkage|single = min(5,4)  ·  complete = max(5,4)|The next merge happens at 4 or 5. Centroid linkage would give 6 − 1.5 = 4.5.
Cut the tree|groups = leaves − merges below or at cut|At 4.2 single linkage gives one group while complete gives two.`,
  "Which linkage is most susceptible to a chain of close points?|Complete|Single|Centroid|1|One close pair is sufficient to connect groups under single linkage.",
);
unit(
  "neuron",
  "L8 · pp. 3–47",
  "Neural networks",
  "Build a non-linear classifier from simple weighted sums.",
  `A perceptron thresholds a weighted sum. Its decision boundary is linear, so one perceptron cannot separate XOR. Combining hidden units with non-linear activations allows more complex regions. Sigmoid squashes to (0,1), tanh to (−1,1) and ReLU retains positive inputs.
A feedforward network passes activations from input through hidden layers to output. A bias can be a weight on a constant input. Binary logistic regression is a one-layer sigmoid network. Multinomial logistic regression uses softmax. Backpropagation applies the chain rule to compute gradients before updating weights.
Sentiment classification can start with hand-crafted counts or learned embeddings. Pooling creates fixed-length inputs for variable-length texts but can lose order.`,
  "Construct XOR|Change the hidden threshold and compare outputs for all four pairs of binary inputs.|The first unit checks whether the sum clears the threshold. The second detects two ones. A final threshold tests whether only the first fired. Try lowering the threshold to zero.",
  `Combine inputs|z = wᵀx + b|Inputs (1,0) with weights (1,1) and bias −0.5 give 0.5. A step at zero returns 1.
Create hidden features|h₁ = 1[x₁+x₂ ≥ 0.5], h₂ = 1[x₁+x₂ ≥ 1.5]|Both units fire for (1,1). Only the first fires for either mixed pair.
Decode the difference|ŷ = 1[h₁−h₂ ≥ 0.5]|The outputs in binary order are 0,1,1,0. These hard steps illustrate representation. Training normally uses activations with useful gradients.`,
  "Why do two purely affine layers fail at XOR?|Too few examples|They collapse to one affine map|Too many biases|1|Substitution gives W₂W₁x + W₂b₁ + b₂, still affine.",
);
unit(
  "rnn",
  "L8 · pp. 48–83",
  "Recurrent networks",
  "Follow a signal through time and see why distant context can fade.",
  `An Elman RNN shares weights across time. Unrolling displays a copy of the same computation at each position. Backpropagation through time sums contributions to shared parameters. Repeated Jacobian products can shrink or explode.
A language model embeds each token and predicts the next. Teacher forcing feeds the true previous token during training. During generation a model consumes its own sampled outputs. A feedforward model has a fixed input window while an RNN compresses a growing prefix.
Sequence labelling needs one decision per token. Sequence classification can pool hidden states. Bidirectional RNNs concatenate forward and backward context, which requires future inputs and prevents ordinary causal generation.`,
  "Track a memory trace|Change recurrent weight U and watch the effect of a single input pulse over eight steps.|Only the first input equals one. With small U, early evidence vanishes rapidly. Negative U alternates the sign. This shows hidden activations, not gradients.",
  `Update memory|hₜ = tanh(Wxₜ + Uhₜ₋₁)|Set W = 1, h₀ = 0. The first state is tanh(1) ≈ 0.762. With U = 0.5, the second is 0.363.
Predict the next token|ŷₜ = softmax(Vhₜ)|Logits (0, ln 3) give probabilities (0.25, 0.75). Multiplying next-token conditional probabilities gives a sequence probability.
Compute cross-entropy|Lₜ = −Σⱼ yₜⱼ log ŷₜⱼ|If the second token is correct the loss is −ln 0.75 ≈ 0.288. The scalar recurrence derivative U(1−hₜ²) explains why long products can vanish.`,
  "What is supplied during teacher forcing?|The true previous token|Only random noise|The future hidden state|0|Training conditions on the observed prefix.",
);
unit(
  "lstm",
  "L8 · pp. 84–103",
  "Long short-term memory",
  "Control what a memory cell keeps, writes and reveals.",
  `Long short-term memory (LSTM) adds a context vector cₜ alongside the hidden state hₜ. Sigmoid masks act coordinate by coordinate. The forget gate scales existing memory. The add gate selects candidate information. The output gate controls exposure.
The additive update gives a path through time with a direct derivative equal to the forget mask when gate values are held fixed. This helps retain long dependencies but does not guarantee permanent memory.`,
  "Open the gates|Adjust the forget, add and output masks for a single cell.|Start with cₜ₋₁ = 0.8 and candidate gₜ = −0.6. Close the output while keeping the forget gate open. Stored context can remain even when the visible state is zero.",
  `Retain old context|fₜ = σ(U_f hₜ₋₁ + W_f xₜ), kₜ = cₜ₋₁ ⊙ fₜ|The symbol ⊙ means element-wise multiplication. With fₜ = 0.75 retain 0.6.
Write a candidate|gₜ = tanh(U_g hₜ₋₁ + W_g xₜ), iₜ = σ(U_i hₜ₋₁ + W_i xₜ)|For iₜ = 0.5 the selected contribution jₜ = gₜ ⊙ iₜ is −0.3.
Update and expose|cₜ = kₜ + jₜ, hₜ = oₜ ⊙ tanh(cₜ)|With oₜ = σ(U_o hₜ₋₁ + W_o xₜ) = 0.8, the new context is 0.3 and the output about 0.233.`,
  "Which gate controls exposure of the new context?|Forget|Add|Output|2|The output mask multiplies tanh of the updated context.",
);
unit(
  "attention",
  "L9 · pp. 18–73",
  "Self-attention",
  "Calculate which earlier words contribute to a contextual representation.",
  `A static word embedding gives a word the same vector across contexts. Self-attention produces contextual embeddings by mixing representations from the same sequence. Queries describe what a position seeks, keys describe what each position offers and values carry the information to combine.
In left-to-right attention the current position may attend to itself and its past. A causal mask excludes future positions before softmax. Scaling by √dₖ controls the typical size of dot products as key dimension grows.`,
  "Inspect attention weights|Select the query position and change its strength. Future tokens receive zero weight.|For “the river bank flooded” use a toy one-dimensional query and keys [0, 1, 0.5, −1]. The bars are weights, not explanations of a trained model. Values are [1, 3, 2, 0].",
  `Project each input|qᵢ = xᵢWᴽ, kᵢ = xᵢWᴷ, vᵢ = xᵢWⱽ|For position three let the scalar query equal 2. Compare only keys one through three.
Scale and normalise|score(xᵢ,xⱼ) = qᵢ·kⱼ / √dₖ|With dₖ = 1 scores are (0,2,1). Exponentiate and divide by their sum. The αᵢⱼ weights are approximately (0.090,0.665,0.245).
Mix values|aᵢ = Σⱼ≤ᵢ αᵢⱼvⱼ|The weighted sum is 0.090 + 1.995 + 0.490 = 2.575. An output projection can restore the model width.`,
  "Where should a causal mask exclude future scores?|After sampling|Before softmax|After the weighted sum|1|Masked scores take negative infinity so the permitted weights still sum to one.",
);
unit(
  "blocks",
  "L9 · pp. 74–96",
  "Transformer blocks",
  "Trace a sequence from token embeddings through attention heads to a next-token distribution.",
  `Token embeddings E combine with position information. Multiple heads learn separate projections and can capture different relationships. Concatenate their results and project to model width. A position-wise feedforward network transforms each position with shared parameters.
In the illustrated post-normalisation encoder, residual connections surround each sublayer followed by layer normalisation. Stacked layers have separate weights. A decoder uses masked self-attention. In encoder–decoder models, cross-attention uses decoder queries and encoder keys and values.
A language modelling head maps each final state through U to vocabulary logits. Softmax supplies next-token probabilities. Generation repeats with the extended prefix. Decoder-only language models omit encoder cross-attention.`,
  "Sample the next token|Change temperature for fixed logits. Compare the four candidate probabilities.|The prefix “The river” has illustrative candidate logits [3, 2, 1, 0]. Temperature changes concentration while preserving their ranking. It is an inference setting.",
  `Combine heads|MultiHead(X) = Concat(head₁,…,headₕ)Wᴼ|Eight heads with 64 value coordinates each concatenate to 512. Project back to the residual width so addition is defined.
Follow one block|z = LayerNorm(X + MultiHead(X))|Apply LayerNorm(z + FFN(z)) next in the lecture encoder. Each row keeps the same width. Self-attention forms n² pair scores per head for n tokens.
Produce probabilities|pⱼ = exp(logitⱼ/T) / Σₖ exp(logitₖ/T)|At T = 1 the first candidate has probability about 0.644. Subtract the maximum logit before exponentiation for numerical stability.`,
  "In encoder–decoder cross-attention, where do keys and values originate?|Encoder outputs|The causal mask|Random samples|0|Decoder queries retrieve relevant encoder information.",
);
Object.assign(terms, {
  "Data leakage":
    "Training or selection uses information unavailable at prediction time.",
  Proxy: "An observable substitute for the quantity of real interest.",
  RAG: "Retrieval-augmented generation supplies retrieved material in the model context.",
  Precision: "Fraction of positive predictions that are correct.",
  Recall:
    "Fraction of actual positives that are found. Also called sensitivity.",
  Specificity: "Fraction of actual negatives correctly rejected.",
  PSNR: "Peak signal-to-noise ratio in decibels.",
  Kernel:
    "A similarity function corresponding to an inner product in a feature space.",
  "Support vector":
    "A training example with nonzero weight in the SVM dual solution.",
  PCA: "Principal component analysis projects centred data onto orthogonal variance directions.",
  Regularisation: "A constraint or penalty that discourages complex fits.",
  Centroid: "Coordinate-wise mean of the members of a cluster.",
  "Core point":
    "A DBSCAN point meeting min_pts inside its closed ε neighbourhood.",
  Dendrogram: "Tree diagram showing nested merges and their heights.",
  Embedding: "A vector representation of an item such as a token.",
  Logit:
    "Unnormalised class score. In binary logistic regression the log odds.",
  Softmax: "Normalised exponentials producing a probability distribution.",
  "Teacher forcing": "Training with the true preceding tokens.",
  Attention: "A weighted combination of values using query–key compatibility.",
  "Residual connection": "A shortcut adding a sublayer input to its output.",
  "Cross-entropy":
    "Expected negative log probability assigned to the true distribution.",
  IoU: "Intersection over union of two regions.",
  Bias: "Systematic deviation of an average estimator from the truth.",
  Variance: "Expected squared deviation around a mean.",
  F1: "Harmonic mean of precision and recall.",
});
