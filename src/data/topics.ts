export type SimulatorKind =
  | "transformer"
  | "attention"
  | "cnn"
  | "ann"
  | "rag"
  | "agent"
  | "llm"
  | "gradient"
  | "embedding"
  | "graph";

export type Resource = { title: string; url: string; note?: string };

export type Topic = {
  slug: string;
  title: string;
  category: Category;
  level: "Foundation" | "Intermediate" | "Advanced";
  minutes: number;
  tagline: string;
  intro: string;
  visual: string;
  pipeline: string[];
  math?: { label: string; formula: string; note: string }[];
  applications: string[];
  advantages: string[];
  disadvantages: string[];
  mistakes: string[];
  cheatsheet: string[];
  interview: { q: string; a: string }[];
  mcqs?: { q: string; options: string[]; answer: number; explanation: string }[];
  coding?: { title: string; language: string; prompt: string; solution: string }[];
  projects: string[];
  tips: string[];
  resources: {
    papers?: Resource[];
    repos?: Resource[];
    videos?: Resource[];
    books?: Resource[];
    docs?: Resource[];
  };
  simulators: SimulatorKind[];
  companies?: string[];
};

export type Category =
  | "Foundations"
  | "Mathematics"
  | "Programming"
  | "Deep Learning"
  | "Transformers"
  | "LLMs"
  | "Retrieval"
  | "Agents"
  | "Generative"
  | "Applied AI"
  | "MLOps";

export const CATEGORIES: Category[] = [
  "Foundations",
  "Mathematics",
  "Programming",
  "Deep Learning",
  "Transformers",
  "LLMs",
  "Retrieval",
  "Agents",
  "Generative",
  "Applied AI",
  "MLOps",
];

export const TOPICS: Topic[] = [
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    category: "Foundations",
    level: "Foundation",
    minutes: 35,
    tagline: "Search, knowledge, reasoning and learning — the full AI landscape.",
    intro:
      "Artificial Intelligence is the engineering discipline of building systems that perceive an environment, represent knowledge about it, and select actions that maximise a performance measure. Classical AI leaned on explicit search and logic; modern AI learns the policy from data. Interviewers use AI fundamentals to check whether you can frame a messy product problem as an agent, an environment, a state space and an objective before you reach for a model.",
    visual:
      "Think of AI as a loop: the agent senses the environment, updates an internal state, plans over possible futures, acts, and receives feedback that improves the next decision.",
    pipeline: ["Percept", "State", "Model / Knowledge", "Plan or Policy", "Action", "Feedback"],
    math: [
      {
        label: "Rational agent objective",
        formula: "a* = argmax_a  E[ U(s') | s, a ]",
        note: "Pick the action with the highest expected utility over successor states.",
      },
      {
        label: "A* search",
        formula: "f(n) = g(n) + h(n)",
        note: "Cost so far plus an admissible heuristic; h must never overestimate.",
      },
    ],
    applications: [
      "Route planning and logistics optimisation",
      "Game engines and adversarial search (chess, Go)",
      "Fraud triage systems combining rules with learned scores",
      "Autonomous driving perception-planning stacks",
    ],
    advantages: [
      "Automates decisions at a scale humans cannot match",
      "Improves with more data and better feedback loops",
      "Search and planning give provable optimality guarantees",
    ],
    disadvantages: [
      "Brittle outside the distribution it was designed for",
      "Hard to audit when learned components dominate",
      "Cost and latency grow quickly with state-space size",
    ],
    mistakes: [
      "Jumping to a model before defining the performance measure",
      "Confusing an admissible heuristic with a consistent one",
      "Ignoring the environment properties (partially observable, stochastic, dynamic)",
    ],
    cheatsheet: [
      "PEAS = Performance, Environment, Actuators, Sensors",
      "BFS complete + optimal on unit costs; DFS is neither",
      "A* optimal iff h is admissible (tree) / consistent (graph)",
      "Minimax + alpha-beta prunes to O(b^(d/2)) in the best ordering",
    ],
    interview: [
      {
        q: "How would you decide between a rule engine and a learned model?",
        a: "Rules win when the logic is stable, auditable and low-volume-of-exceptions; learning wins when the mapping is high-dimensional, drifting and labelled data exists. In practice you ship a hybrid: rules as hard guardrails, a model for ranking inside those guardrails.",
      },
      {
        q: "What makes a heuristic admissible, and why does it matter?",
        a: "It never overestimates the true remaining cost. Admissibility guarantees A* returns an optimal path in tree search; consistency (triangle inequality) is the stronger condition needed for graph search with a closed set.",
      },
      {
        q: "Define the difference between AI, ML and Deep Learning.",
        a: "AI is the goal (rational behaviour), ML is one method (learn the mapping from data), Deep Learning is one family of ML models (stacked differentiable layers learning representations end to end).",
      },
    ],
    mcqs: [
      {
        q: "Which search algorithm is guaranteed optimal with an admissible heuristic?",
        options: ["Greedy best-first", "A*", "Depth-first search", "Hill climbing"],
        answer: 1,
        explanation:
          "A* combines path cost g(n) with the heuristic h(n); admissibility guarantees it never discards the optimal path.",
      },
      {
        q: "A chess environment is best described as…",
        options: [
          "Partially observable and stochastic",
          "Fully observable, deterministic, multi-agent",
          "Continuous and unknown",
          "Single-agent and episodic",
        ],
        answer: 1,
        explanation: "Both players see the whole board, moves are deterministic, and there are two agents.",
      },
    ],
    projects: [
      "Build an A* pathfinder with a visual grid and swappable heuristics",
      "Implement a minimax + alpha-beta Connect Four engine",
    ],
    tips: [
      "Always restate the problem as agent / environment / objective before answering.",
      "Quote complexity in terms of branching factor b and depth d.",
    ],
    resources: {
      papers: [
        { title: "Computing Machinery and Intelligence — Turing (1950)", url: "https://academic.oup.com/mind/article/LIX/236/433/986238" },
      ],
      repos: [
        { title: "aimacode/aima-python", url: "https://github.com/aimacode/aima-python", note: "Reference code for Russell & Norvig" },
      ],
      videos: [{ title: "MIT 6.034 Artificial Intelligence", url: "https://www.youtube.com/playlist?list=PLUl4u3cNGP63gFHB6xb-kVBiQHYe_4hSi" }],
      books: [{ title: "Artificial Intelligence: A Modern Approach", url: "https://aima.cs.berkeley.edu/" }],
    },
    simulators: ["graph"],
    companies: ["Google", "Microsoft", "Amazon"],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    category: "Foundations",
    level: "Foundation",
    minutes: 45,
    tagline: "Bias, variance, generalisation — the contract behind every model.",
    intro:
      "Machine Learning fits a function from data by minimising an empirical loss while controlling capacity so that the function generalises to unseen samples. Nearly every ML interview reduces to one question: can you reason about the gap between training error and test error, and can you name the lever that closes it?",
    visual:
      "Picture two curves against model capacity: training error falls monotonically, test error is U-shaped. The sweet spot is where the marginal reduction in bias stops beating the increase in variance.",
    pipeline: ["Data", "Features", "Model", "Loss", "Optimiser", "Validation", "Deployment"],
    math: [
      {
        label: "Bias-variance decomposition",
        formula: "E[(y - f̂(x))²] = Bias[f̂]² + Var[f̂] + σ²",
        note: "σ² is irreducible noise — no model removes it.",
      },
      {
        label: "Regularised risk",
        formula: "J(θ) = (1/n) Σ L(y_i, f_θ(x_i)) + λ‖θ‖²",
        note: "λ trades fit for smoothness; L2 shrinks, L1 selects.",
      },
    ],
    applications: [
      "Credit risk scoring and churn prediction",
      "Ranking and recommendation systems",
      "Demand forecasting and dynamic pricing",
    ],
    advantages: [
      "Learns relationships too complex to hand-code",
      "Improves continuously as data accumulates",
      "Well-understood evaluation and validation tooling",
    ],
    disadvantages: [
      "Silently degrades under distribution shift",
      "Requires labelled data that is expensive to obtain",
      "Correlational — not causal — without careful design",
    ],
    mistakes: [
      "Leaking target information through features built after the prediction time",
      "Tuning hyperparameters on the test set",
      "Reporting accuracy on a 99:1 imbalanced dataset",
    ],
    cheatsheet: [
      "High bias → bigger model, richer features, train longer",
      "High variance → more data, regularisation, early stopping, augmentation",
      "Use stratified K-fold for imbalance; time-based split for temporal data",
      "Precision = TP/(TP+FP), Recall = TP/(TP+FN), F1 = harmonic mean",
    ],
    interview: [
      {
        q: "Your model scores 0.99 AUC offline and fails in production. Debug it.",
        a: "Suspect leakage first: check whether any feature is computed after the label event. Then check split methodology (random split on temporal data), training/serving skew in feature computation, and population shift between the training window and live traffic.",
      },
      {
        q: "When would you prefer gradient boosting over a neural network?",
        a: "Tabular data with heterogeneous features, moderate sample sizes, and a need for fast iteration and feature importance. Trees handle monotone transforms and missing values natively; nets need heavy preprocessing to compete there.",
      },
      {
        q: "Explain regularisation to a non-technical stakeholder.",
        a: "It is a penalty for complexity: we deliberately make it costly for the model to memorise noise, so it prefers explanations that keep working on customers it has never seen.",
      },
    ],
    mcqs: [
      {
        q: "Which change most directly reduces variance?",
        options: ["Adding polynomial features", "Increasing model depth", "Adding more training data", "Removing regularisation"],
        answer: 2,
        explanation: "More data narrows the sampling distribution of the fitted function without adding bias.",
      },
      {
        q: "L1 regularisation is preferred over L2 when you want…",
        options: ["Smooth shrinkage", "Sparse feature selection", "Faster convergence", "Lower bias"],
        answer: 1,
        explanation: "The L1 penalty has a non-differentiable corner at zero, which drives coefficients exactly to zero.",
      },
    ],
    coding: [
      {
        title: "Implement K-fold cross validation from scratch",
        language: "python",
        prompt: "Write a generator yielding (train_idx, val_idx) pairs for K folds without using sklearn.",
        solution: `import numpy as np\n\ndef kfold(n, k=5, seed=0):\n    idx = np.random.default_rng(seed).permutation(n)\n    folds = np.array_split(idx, k)\n    for i in range(k):\n        val = folds[i]\n        train = np.concatenate([folds[j] for j in range(k) if j != i])\n        yield train, val`,
      },
    ],
    projects: [
      "End-to-end churn model with leakage audit and calibration curve",
      "Build a learning-curve dashboard that diagnoses bias vs variance automatically",
    ],
    tips: [
      "Name a metric before naming a model.",
      "Always ask what the baseline is — a well-tuned logistic regression beats many stories.",
    ],
    resources: {
      papers: [{ title: "A Few Useful Things to Know About Machine Learning — Domingos", url: "https://homes.cs.washington.edu/~pedrod/papers/cacm12.pdf" }],
      repos: [{ title: "scikit-learn/scikit-learn", url: "https://github.com/scikit-learn/scikit-learn" }],
      videos: [{ title: "StatQuest: Machine Learning", url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF" }],
      books: [{ title: "The Elements of Statistical Learning", url: "https://hastie.su.domains/ElemStatLearn/" }],
      docs: [{ title: "scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html" }],
    },
    simulators: ["gradient"],
    companies: ["Amazon", "Meta", "Microsoft"],
  },
  {
    slug: "deep-learning",
    title: "Deep Learning",
    category: "Deep Learning",
    level: "Intermediate",
    minutes: 50,
    tagline: "Representation learning through stacked differentiable layers.",
    intro:
      "Deep Learning replaces feature engineering with composition: each layer learns a representation that makes the next layer's job easier, and the whole stack is trained end to end by gradient descent through backpropagation. The engineering skill is not writing the layers — it is diagnosing why the gradients are dead, exploding, or perfectly fine while the model still fails.",
    visual:
      "Layers as progressive abstraction: edges → textures → parts → objects for vision; characters → tokens → syntax → semantics for language.",
    pipeline: ["Input", "Linear", "Non-linearity", "Normalisation", "Loss", "Backprop", "Update"],
    math: [
      { label: "Chain rule", formula: "∂L/∂W⁽ˡ⁾ = δ⁽ˡ⁾ · a⁽ˡ⁻¹⁾ᵀ", note: "δ propagates backwards layer by layer." },
      { label: "Adam update", formula: "θ ← θ − η · m̂ / (√v̂ + ε)", note: "Bias-corrected first and second moments." },
    ],
    applications: ["Image and video understanding", "Speech recognition", "Language modelling", "Protein structure prediction"],
    advantages: ["Learns features automatically", "Scales with data and compute", "Transfers across tasks via pretraining"],
    disadvantages: ["Data and compute hungry", "Hard to interpret", "Sensitive to initialisation and learning rate"],
    mistakes: [
      "Forgetting to zero gradients between steps in PyTorch",
      "Applying softmax twice (inside the model and inside the loss)",
      "Leaving the model in train mode during evaluation, so dropout and BatchNorm misbehave",
    ],
    cheatsheet: [
      "Loss NaN → lower LR, check for log(0), add gradient clipping",
      "Train loss flat → LR too small, dead ReLUs, or broken data pipeline",
      "Train ≪ val → overfitting: augment, dropout, weight decay, early stop",
      "Sanity check: overfit 8 samples to ~0 loss before scaling up",
    ],
    interview: [
      {
        q: "Why do we need non-linear activations?",
        a: "A composition of linear maps is still a linear map, so depth would add no expressive power. Non-linearities let the network carve the input space into arbitrarily complex regions.",
      },
      {
        q: "Explain vanishing gradients and three fixes.",
        a: "Repeated multiplication by Jacobians with small singular values shrinks gradients exponentially with depth. Fixes: ReLU-family activations, residual connections that give gradients an identity path, and normalisation (BatchNorm/LayerNorm) that keeps activations well-scaled.",
      },
      {
        q: "BatchNorm vs LayerNorm — when do you use which?",
        a: "BatchNorm normalises across the batch dimension, so it depends on batch statistics and breaks with tiny or variable-length batches — great for CNNs. LayerNorm normalises across features per sample, which is batch-independent and therefore standard in Transformers and RNNs.",
      },
    ],
    mcqs: [
      {
        q: "Residual connections primarily help by…",
        options: ["Reducing parameter count", "Providing an identity path for gradients", "Removing the need for normalisation", "Increasing batch size"],
        answer: 1,
        explanation: "The skip path gives the gradient a route with derivative 1, making very deep stacks trainable.",
      },
    ],
    coding: [
      {
        title: "Minimal training loop in PyTorch",
        language: "python",
        prompt: "Write a correct training step including zero_grad, backward, clipping and step.",
        solution: `for x, y in loader:\n    opt.zero_grad(set_to_none=True)\n    logits = model(x)              # no softmax here\n    loss = F.cross_entropy(logits, y)\n    loss.backward()\n    torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)\n    opt.step()\n    sched.step()`,
      },
    ],
    projects: ["Reimplement backprop for an MLP in pure NumPy", "Build a training-diagnostics dashboard (grad norms, LR, activation stats)"],
    tips: ["Talk about diagnostics, not just architectures.", "Mention the overfit-a-tiny-batch sanity check — interviewers love it."],
    resources: {
      papers: [{ title: "Deep Residual Learning for Image Recognition", url: "https://arxiv.org/abs/1512.03385" }],
      repos: [{ title: "pytorch/pytorch", url: "https://github.com/pytorch/pytorch" }],
      videos: [{ title: "Karpathy — Neural Networks: Zero to Hero", url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ" }],
      books: [{ title: "Deep Learning — Goodfellow, Bengio, Courville", url: "https://www.deeplearningbook.org/" }],
      docs: [{ title: "PyTorch Docs", url: "https://pytorch.org/docs/stable/index.html" }],
    },
    simulators: ["ann", "gradient"],
    companies: ["NVIDIA", "Google", "Meta"],
  },
  {
    slug: "neural-networks",
    title: "Neural Networks & ANN",
    category: "Deep Learning",
    level: "Foundation",
    minutes: 40,
    tagline: "Build a network neuron by neuron and watch it learn.",
    intro:
      "An artificial neural network is a stack of affine transforms interleaved with non-linearities. Forward propagation computes predictions; backpropagation computes the gradient of the loss with respect to every weight using the chain rule; the optimiser nudges the weights downhill. Everything else in deep learning is a variation on this theme.",
    visual:
      "Each edge is a weight, each node a neuron. Forward pass lights up left to right; the backward pass sweeps red gradients right to left and thickens or thins the edges.",
    pipeline: ["Input layer", "Weighted sum", "Activation", "Hidden layers", "Output", "Loss", "Backpropagation"],
    math: [
      { label: "Neuron", formula: "a = σ(Wx + b)", note: "σ is ReLU, tanh, sigmoid, GELU…" },
      { label: "Output delta", formula: "δᴸ = ∇ₐL ⊙ σ'(zᴸ)", note: "Start of the backward recursion." },
      { label: "Hidden delta", formula: "δˡ = (Wˡ⁺¹ᵀ δˡ⁺¹) ⊙ σ'(zˡ)", note: "Propagates the error backwards." },
    ],
    applications: ["Tabular classification", "Function approximation and control", "Embedding layers inside larger systems"],
    advantages: ["Universal function approximator", "Flexible architecture", "Differentiable end to end"],
    disadvantages: ["Needs tuning of depth, width and LR", "Prone to overfitting on small data", "Opaque decision process"],
    mistakes: ["Initialising all weights to zero (symmetry never breaks)", "Using sigmoid in deep hidden layers", "Not scaling inputs"],
    cheatsheet: [
      "He init for ReLU, Xavier/Glorot for tanh",
      "Universal approximation needs width OR depth — depth is cheaper",
      "Softmax + cross-entropy: use logits, never double-softmax",
      "Learning rate is the single most important hyperparameter",
    ],
    interview: [
      {
        q: "Why can't we initialise all weights to zero?",
        a: "Every neuron in a layer would compute the same output and receive the same gradient, so they stay identical forever. Random (He/Xavier) initialisation breaks that symmetry.",
      },
      {
        q: "Derive the gradient for a single hidden-layer MLP.",
        a: "δ² = (ŷ − y) for softmax+CE, ∂L/∂W² = δ²a¹ᵀ, δ¹ = (W²ᵀδ²) ⊙ σ'(z¹), ∂L/∂W¹ = δ¹xᵀ. Averaging over the batch gives the mini-batch gradient.",
      },
    ],
    mcqs: [
      {
        q: "Dying ReLU is best mitigated by…",
        options: ["Higher learning rate", "Leaky ReLU / GELU", "Removing bias terms", "Larger batch size"],
        answer: 1,
        explanation: "A small negative slope keeps gradients alive for negative pre-activations.",
      },
    ],
    coding: [
      {
        title: "Two-layer MLP forward + backward in NumPy",
        language: "python",
        prompt: "Implement one training step with ReLU hidden layer and softmax output.",
        solution: `z1 = X @ W1 + b1\na1 = np.maximum(0, z1)\nz2 = a1 @ W2 + b2\np  = np.exp(z2 - z2.max(1, keepdims=True))\np /= p.sum(1, keepdims=True)\n\nd2 = (p - Y) / len(X)\ngW2, gb2 = a1.T @ d2, d2.sum(0)\nd1 = (d2 @ W2.T) * (z1 > 0)\ngW1, gb1 = X.T @ d1, d1.sum(0)\n\nfor p_, g in ((W1,gW1),(b1,gb1),(W2,gW2),(b2,gb2)):\n    p_ -= lr * g`,
      },
    ],
    projects: ["Interactive network builder with live weight visualisation", "Digit classifier trained in the browser"],
    tips: ["Be ready to derive backprop on a whiteboard for one hidden layer.", "Know why cross-entropy pairs cleanly with softmax."],
    resources: {
      papers: [{ title: "Learning representations by back-propagating errors — Rumelhart et al.", url: "https://www.nature.com/articles/323533a0" }],
      repos: [{ title: "karpathy/micrograd", url: "https://github.com/karpathy/micrograd" }],
      videos: [{ title: "3Blue1Brown — Neural Networks", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi" }],
      books: [{ title: "Neural Networks and Deep Learning — Nielsen", url: "http://neuralnetworksanddeeplearning.com/" }],
    },
    simulators: ["ann", "gradient"],
    companies: ["Google", "Apple", "Amazon"],
  },
  {
    slug: "cnn",
    title: "Convolutional Neural Networks",
    category: "Deep Learning",
    level: "Intermediate",
    minutes: 45,
    tagline: "Weight sharing, locality and translation equivariance.",
    intro:
      "A CNN replaces dense connectivity with a small kernel slid across the input. That single change buys parameter sharing, locality and translation equivariance, which is exactly the right prior for images. Stacking convolutions grows the receptive field geometrically while keeping the parameter count almost flat.",
    visual:
      "A 3×3 kernel sweeps the image producing a feature map; pooling halves resolution; deeper maps respond to increasingly abstract patterns.",
    pipeline: ["Image", "Convolution", "Feature maps", "Activation", "Pooling", "Flatten", "Dense", "Prediction"],
    math: [
      { label: "Output size", formula: "O = ⌊(I − K + 2P)/S⌋ + 1", note: "Memorise this — it appears in almost every CNN interview." },
      { label: "Params per conv layer", formula: "(K·K·C_in + 1)·C_out", note: "Independent of spatial size." },
      { label: "Receptive field", formula: "RF_l = RF_{l−1} + (K_l − 1)·Π S_i", note: "Grows with depth and stride." },
    ],
    applications: ["Image classification and detection", "Medical imaging segmentation", "OCR and document AI", "Video action recognition"],
    advantages: ["Far fewer parameters than dense layers", "Translation equivariant", "Hierarchical features transfer well"],
    disadvantages: ["Weak at long-range global context", "Not rotation invariant by default", "Fixed input assumptions"],
    mistakes: [
      "Mixing up NCHW and NHWC layouts",
      "Forgetting padding, then wondering why spatial dims collapse",
      "Using large dense heads that dominate the parameter budget",
    ],
    cheatsheet: [
      "'same' padding with stride 1 → P = (K−1)/2",
      "1×1 conv = channel-wise linear mixing (cheap bottleneck)",
      "Global average pooling beats giant FC heads",
      "Depthwise separable conv ≈ 8–9× cheaper than standard 3×3",
    ],
    interview: [
      {
        q: "Compute the output shape: input 224×224×3, 7×7 conv, stride 2, padding 3, 64 filters.",
        a: "(224 − 7 + 6)/2 + 1 = 112, so 112×112×64. Parameters = (7·7·3 + 1)·64 = 9,472.",
      },
      {
        q: "Why 1×1 convolutions?",
        a: "They mix channels without touching spatial structure — used to cut channel depth before expensive 3×3 layers (bottlenecks in ResNet/Inception) and to add non-linearity cheaply.",
      },
      {
        q: "Max pooling vs strided convolution?",
        a: "Max pooling is parameter-free and gives small translation invariance; strided convolution learns the downsampling and is preferred in modern architectures where capacity is not the bottleneck.",
      },
    ],
    mcqs: [
      {
        q: "Which property does convolution give you for free?",
        options: ["Rotation invariance", "Translation equivariance", "Scale invariance", "Permutation invariance"],
        answer: 1,
        explanation: "Shift the input and the feature map shifts identically — equivariance, not invariance.",
      },
    ],
    coding: [
      {
        title: "2D convolution from scratch",
        language: "python",
        prompt: "Implement valid 2D cross-correlation with a stride parameter.",
        solution: `def conv2d(x, k, stride=1):\n    kh, kw = k.shape\n    oh = (x.shape[0] - kh)//stride + 1\n    ow = (x.shape[1] - kw)//stride + 1\n    out = np.zeros((oh, ow))\n    for i in range(oh):\n        for j in range(ow):\n            patch = x[i*stride:i*stride+kh, j*stride:j*stride+kw]\n            out[i, j] = (patch * k).sum()\n    return out`,
      },
    ],
    projects: ["Feature-map explorer that visualises every layer of a trained CNN", "Build a Grad-CAM explainability tool"],
    tips: ["Be fluent with the output-size formula under pressure.", "Mention receptive field when asked why depth matters."],
    resources: {
      papers: [
        { title: "ImageNet Classification with Deep CNNs (AlexNet)", url: "https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html" },
        { title: "Deep Residual Learning (ResNet)", url: "https://arxiv.org/abs/1512.03385" },
      ],
      repos: [{ title: "pytorch/vision", url: "https://github.com/pytorch/vision" }],
      videos: [{ title: "Stanford CS231n", url: "https://www.youtube.com/playlist?list=PL3FW7Lu3i5JvHM8ljYj-zLfQRF3EO8sYv" }],
      books: [{ title: "Dive into Deep Learning — CNN chapter", url: "https://d2l.ai/chapter_convolutional-neural-networks/index.html" }],
    },
    simulators: ["cnn"],
    companies: ["NVIDIA", "Apple", "Meta"],
  },
  {
    slug: "rnn-lstm-gru",
    title: "RNN, LSTM & GRU",
    category: "Deep Learning",
    level: "Intermediate",
    minutes: 40,
    tagline: "Recurrence, gates and the memory problem Transformers replaced.",
    intro:
      "Recurrent networks carry a hidden state across time steps, sharing weights along the sequence. Plain RNNs suffer vanishing gradients over long horizons; LSTMs add a cell state with input/forget/output gates so information can travel unchanged, and GRUs simplify that to update and reset gates with fewer parameters.",
    visual:
      "Unroll the network across time: the hidden state is a conveyor belt, and gates are valves deciding what to write, keep and read.",
    pipeline: ["x_t", "Gates", "Cell state", "Hidden state", "Output", "BPTT"],
    math: [
      { label: "RNN", formula: "h_t = tanh(W_x x_t + W_h h_{t−1} + b)", note: "Weights shared over time." },
      { label: "LSTM cell", formula: "c_t = f_t ⊙ c_{t−1} + i_t ⊙ g_t ,  h_t = o_t ⊙ tanh(c_t)", note: "Additive path preserves gradient." },
      { label: "GRU", formula: "h_t = (1−z_t) ⊙ h_{t−1} + z_t ⊙ h̃_t", note: "One gate does the work of two." },
    ],
    applications: ["Time-series forecasting", "Streaming speech recognition", "Anomaly detection on sensor data"],
    advantages: ["Constant memory per step at inference", "Naturally streaming / online", "Strong on short-to-medium sequences"],
    disadvantages: ["Sequential — cannot parallelise across time in training", "Struggles beyond a few hundred steps", "Slower to train than Transformers"],
    mistakes: ["Not clipping gradients during BPTT", "Feeding unsorted variable-length batches without packing", "Using the last hidden state when a masked mean would be better"],
    cheatsheet: [
      "LSTM params = 4·((n+m)·m + m); GRU = 3·(...)",
      "Clip grad norm to 1–5 for stability",
      "Truncated BPTT trades gradient fidelity for memory",
      "Bidirectional only for offline tasks — it sees the future",
    ],
    interview: [
      {
        q: "How does an LSTM solve vanishing gradients?",
        a: "The cell state update is additive and gated: ∂c_t/∂c_{t−1} = f_t. With the forget gate near 1, gradients flow across many steps without repeated multiplication by a shrinking Jacobian.",
      },
      {
        q: "GRU vs LSTM — which do you pick?",
        a: "GRU: fewer parameters, faster, usually equal on small/medium data. LSTM: separate cell state helps on long sequences and large datasets. Benchmark both; the difference is usually small.",
      },
    ],
    projects: ["Character-level LSTM text generator", "Sensor anomaly detector with GRU autoencoder"],
    tips: ["Be ready to explain why Transformers displaced RNNs (parallelism + long-range attention)."],
    resources: {
      papers: [{ title: "Long Short-Term Memory — Hochreiter & Schmidhuber", url: "https://www.bioinf.jku.at/publications/older/2604.pdf" }],
      repos: [{ title: "karpathy/char-rnn", url: "https://github.com/karpathy/char-rnn" }],
      videos: [{ title: "Understanding LSTMs (colah's blog walkthrough)", url: "https://www.youtube.com/watch?v=8HyCNIVRbSU" }],
      books: [{ title: "Dive into Deep Learning — RNN chapter", url: "https://d2l.ai/chapter_recurrent-neural-networks/index.html" }],
    },
    simulators: ["gradient"],
    companies: ["Amazon", "Apple"],
  },
  {
    slug: "transformers",
    title: "Transformers",
    category: "Transformers",
    level: "Advanced",
    minutes: 60,
    tagline: "Attention is all you need — literally the architecture behind every LLM.",
    intro:
      "The Transformer removes recurrence entirely and lets every token attend to every other token in one parallel operation. A block is: multi-head self-attention (mixing information across positions) followed by a position-wise feed-forward network (mixing information across features), each wrapped in a residual connection and layer normalisation. Depth stacks the blocks; scale does the rest.",
    visual:
      "Tokens enter as vectors, positional information is injected, attention draws weighted edges between every pair of tokens, and the FFN transforms each token independently.",
    pipeline: [
      "Tokenization",
      "Embedding",
      "Positional Encoding",
      "Multi-Head Attention",
      "Add & Norm",
      "Feed Forward",
      "Add & Norm",
      "Output logits",
    ],
    math: [
      { label: "Scaled dot-product attention", formula: "Attention(Q,K,V) = softmax(QKᵀ / √d_k) V", note: "√d_k keeps logits in a sane range so softmax doesn't saturate." },
      { label: "Multi-head", formula: "MHA = Concat(head₁…head_h) W^O", note: "Each head has d_k = d_model / h." },
      { label: "FFN", formula: "FFN(x) = W₂ · GELU(W₁x + b₁) + b₂", note: "Usually 4× expansion of d_model." },
    ],
    applications: ["Large language models", "Vision Transformers", "Protein folding (AlphaFold)", "Speech and multimodal models"],
    advantages: ["Fully parallel across sequence positions", "Direct long-range dependencies (path length 1)", "Scales predictably with data and compute"],
    disadvantages: ["O(n²) attention cost in sequence length", "Large memory footprint for KV cache", "Requires positional information to be injected explicitly"],
    mistakes: [
      "Forgetting the causal mask in decoder attention (label leakage)",
      "Dropping the √d_k scaling and getting saturated softmax",
      "Confusing pre-norm and post-norm and then failing to train deep stacks",
    ],
    cheatsheet: [
      "Attention cost: O(n²·d) time, O(n²) memory (unless FlashAttention)",
      "Params per block ≈ 12·d² (attention 4d² + FFN 8d²)",
      "Pre-norm trains deeper; post-norm was the original paper",
      "KV cache size = 2 · layers · heads · d_head · seq · bytes",
    ],
    interview: [
      {
        q: "Why divide by √d_k in attention?",
        a: "Dot products of d_k-dimensional random vectors have variance proportional to d_k. Without scaling, logits grow with dimension, softmax saturates, and gradients vanish. Dividing by √d_k restores unit-scale logits.",
      },
      {
        q: "What is the computational complexity of self-attention, and how do people reduce it?",
        a: "O(n²·d). Reductions: sliding-window/local attention, sparse patterns (Longformer/BigBird), low-rank approximations (Linformer), kernelised attention (Performer), and IO-aware exact methods like FlashAttention which reduce memory traffic rather than FLOPs.",
      },
      {
        q: "Encoder-only, decoder-only or encoder-decoder — how do you choose?",
        a: "Encoder-only (BERT) for understanding tasks with bidirectional context. Decoder-only (GPT) for generation and general-purpose LLMs. Encoder-decoder (T5, translation) when input and output are distinct sequences and cross-attention over a fixed source helps.",
      },
      {
        q: "Why multiple heads instead of one big head?",
        a: "Different heads specialise in different relations — syntax, coreference, positional offsets — and the concatenation lets the model attend to several subspaces simultaneously at the same total parameter cost.",
      },
    ],
    mcqs: [
      {
        q: "In a decoder-only Transformer, the causal mask is applied…",
        options: ["After softmax", "To the attention logits before softmax", "To the value matrix", "To the FFN output"],
        answer: 1,
        explanation: "Future positions are set to −∞ before softmax so their weights become exactly zero.",
      },
      {
        q: "For d_model = 512 and h = 8, what is d_k?",
        options: ["512", "128", "64", "8"],
        answer: 2,
        explanation: "d_k = d_model / h = 64.",
      },
    ],
    coding: [
      {
        title: "Scaled dot-product attention with causal mask",
        language: "python",
        prompt: "Implement single-head causal attention in PyTorch without using nn.MultiheadAttention.",
        solution: `import torch, math\n\ndef causal_attention(q, k, v):\n    # q,k,v: (B, T, D)\n    d = q.size(-1)\n    scores = q @ k.transpose(-2, -1) / math.sqrt(d)   # (B,T,T)\n    T = q.size(1)\n    mask = torch.triu(torch.ones(T, T, device=q.device), diagonal=1).bool()\n    scores = scores.masked_fill(mask, float("-inf"))\n    w = scores.softmax(-1)\n    return w @ v, w`,
      },
    ],
    projects: ["Build a nano-GPT from scratch and train it on your own notes", "Attention-pattern explorer with per-head heatmaps"],
    tips: [
      "Draw the block diagram unprompted — it structures the whole answer.",
      "Quantify: parameter counts, FLOPs, KV cache size. Numbers signal seniority.",
    ],
    resources: {
      papers: [
        { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" },
        { title: "FlashAttention", url: "https://arxiv.org/abs/2205.14135" },
      ],
      repos: [
        { title: "karpathy/nanoGPT", url: "https://github.com/karpathy/nanoGPT" },
        { title: "huggingface/transformers", url: "https://github.com/huggingface/transformers" },
      ],
      videos: [{ title: "Let's build GPT — Karpathy", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY" }],
      books: [{ title: "Natural Language Processing with Transformers", url: "https://transformersbook.com/" }],
      docs: [{ title: "The Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/" }],
    },
    simulators: ["transformer", "attention", "embedding"],
    companies: ["OpenAI", "Anthropic", "Google", "NVIDIA"],
  },
  {
    slug: "attention",
    title: "Attention & Self-Attention",
    category: "Transformers",
    level: "Advanced",
    minutes: 35,
    tagline: "Query, Key, Value — a differentiable dictionary lookup.",
    intro:
      "Attention is soft dictionary lookup. Each token emits a query; every token exposes a key and a value. The similarity between a query and all keys becomes a probability distribution, and the output is the weighted average of values. Self-attention is the case where queries, keys and values all come from the same sequence.",
    visual:
      "An n×n heatmap where cell (i, j) is how much token i reads from token j. Rows sum to 1.",
    pipeline: ["Project Q,K,V", "Score QKᵀ", "Scale /√d_k", "Mask", "Softmax", "Weighted sum of V"],
    math: [
      { label: "Attention", formula: "A = softmax(QKᵀ/√d_k),  out = A·V", note: "A is row-stochastic." },
      { label: "Cross-attention", formula: "Q from decoder, K/V from encoder", note: "How the decoder reads the source." },
    ],
    applications: ["Machine translation alignment", "Retrieval-augmented reading", "Vision Transformers", "Multimodal fusion"],
    advantages: ["Constant path length between any two tokens", "Interpretable weights", "Content-based, not position-based, routing"],
    disadvantages: ["Quadratic in sequence length", "Attention weights are not a faithful explanation", "Needs masking discipline"],
    mistakes: ["Interpreting attention weights as causal explanations", "Applying padding mask to the wrong axis", "Softmax over the wrong dimension"],
    cheatsheet: [
      "Softmax over the key axis (last dim) — always",
      "Padding mask: −inf on padded keys; causal mask: upper triangular",
      "MQA/GQA share K/V across heads to shrink the KV cache",
    ],
    interview: [
      {
        q: "Difference between self-attention and cross-attention?",
        a: "Self-attention derives Q, K and V from the same sequence, so tokens exchange information internally. Cross-attention takes Q from one sequence (the decoder) and K/V from another (the encoder or retrieved context).",
      },
      {
        q: "Are attention weights an explanation?",
        a: "Not reliably. Multiple attention distributions can yield the same output, and value vectors carry magnitude information the weights hide. Use them as a hint, not proof; prefer gradient-based or ablation attribution.",
      },
    ],
    mcqs: [
      {
        q: "Multi-Query Attention primarily reduces…",
        options: ["Training FLOPs", "KV cache memory at inference", "Parameter count of the FFN", "Softmax cost"],
        answer: 1,
        explanation: "All heads share one K and V projection, shrinking the cache by a factor of h.",
      },
    ],
    projects: ["Interactive attention heatmap over a sentence you type", "Visualise head specialisation across layers"],
    tips: ["Explain QKV with the dictionary analogy — it lands instantly."],
    resources: {
      papers: [
        { title: "Neural Machine Translation by Jointly Learning to Align and Translate", url: "https://arxiv.org/abs/1409.0473" },
        { title: "Fast Transformer Decoding: One Write-Head is All You Need", url: "https://arxiv.org/abs/1911.02150" },
      ],
      repos: [{ title: "jessevig/bertviz", url: "https://github.com/jessevig/bertviz" }],
      videos: [{ title: "Attention mechanism explained — 3Blue1Brown", url: "https://www.youtube.com/watch?v=eMlx5fFNoYc" }],
      books: [{ title: "Speech and Language Processing — Jurafsky & Martin", url: "https://web.stanford.edu/~jurafsky/slp3/" }],
    },
    simulators: ["attention", "transformer"],
    companies: ["OpenAI", "Google", "Anthropic"],
  },
  {
    slug: "positional-encoding",
    title: "Positional Encoding",
    category: "Transformers",
    level: "Advanced",
    minutes: 25,
    tagline: "Attention is permutation-invariant — position must be injected.",
    intro:
      "Self-attention treats a sequence as a set, so order information has to be supplied explicitly. Sinusoidal encodings add fixed waves of different frequencies; learned embeddings train a vector per position; RoPE rotates query and key vectors by a position-dependent angle so that the dot product depends only on relative distance; ALiBi adds a linear distance penalty to the logits.",
    visual: "Stacked sine waves of geometrically increasing wavelength — each dimension encodes position at a different resolution.",
    pipeline: ["Token embedding", "Position signal", "Sum or rotate", "Attention"],
    math: [
      { label: "Sinusoidal", formula: "PE(pos,2i) = sin(pos/10000^{2i/d}) ; PE(pos,2i+1) = cos(...)", note: "Fixed, extrapolates somewhat." },
      { label: "RoPE", formula: "⟨R_θm q, R_θn k⟩ depends only on (m − n)", note: "Relative position for free; the default in modern LLMs." },
    ],
    applications: ["All Transformer LLMs", "Long-context extension (NTK/YaRN scaling)", "Vision Transformer patch ordering"],
    advantages: ["Cheap to compute", "RoPE gives relative position with no extra parameters", "ALiBi extrapolates to longer contexts"],
    disadvantages: ["Learned absolute encodings do not extrapolate", "Sinusoidal degrades far beyond training length", "Context extension needs careful rescaling"],
    mistakes: ["Adding positional encodings after normalisation instead of to the embeddings", "Extending context length without rescaling RoPE base"],
    cheatsheet: [
      "Absolute: sinusoidal, learned. Relative: RoPE, ALiBi, T5 bias",
      "RoPE is applied to Q and K only — never to V",
      "Context extension: increase RoPE base θ (NTK) or use YaRN",
    ],
    interview: [
      {
        q: "Why does RoPE extrapolate better than learned absolute embeddings?",
        a: "RoPE encodes position as a rotation, so attention scores depend on the difference of positions rather than their absolute values. Unseen absolute positions still produce in-distribution relative offsets, and the base frequency can be rescaled to stretch context.",
      },
    ],
    projects: ["Plot sinusoidal encodings and their dot-product similarity matrix", "Compare RoPE vs ALiBi on a long-context toy task"],
    tips: ["Mention that positional encoding is why attention isn't a bag of words."],
    resources: {
      papers: [
        { title: "RoFormer: Rotary Position Embedding", url: "https://arxiv.org/abs/2104.09864" },
        { title: "Train Short, Test Long (ALiBi)", url: "https://arxiv.org/abs/2108.12409" },
      ],
      repos: [{ title: "lucidrains/rotary-embedding-torch", url: "https://github.com/lucidrains/rotary-embedding-torch" }],
      videos: [{ title: "Rotary embeddings explained", url: "https://www.youtube.com/watch?v=o29P0Kpobz0" }],
      books: [{ title: "The Annotated Transformer", url: "https://nlp.seas.harvard.edu/annotated-transformer/" }],
    },
    simulators: ["transformer"],
    companies: ["Meta", "OpenAI"],
  },
  {
    slug: "bert",
    title: "BERT & Encoder Models",
    category: "LLMs",
    level: "Intermediate",
    minutes: 30,
    tagline: "Bidirectional pretraining for understanding, not generation.",
    intro:
      "BERT is a Transformer encoder pretrained with masked language modelling: 15% of tokens are corrupted and the model must reconstruct them using context from both directions. That bidirectionality makes it excellent for classification, NER and retrieval encoders, and useless for autoregressive generation.",
    visual: "Every token attends in both directions; the [CLS] vector is pooled as a sentence representation.",
    pipeline: ["WordPiece tokens", "Mask 15%", "Bidirectional encoder", "MLM head", "Fine-tune head"],
    math: [{ label: "MLM objective", formula: "L = −Σ_{i∈M} log P(x_i | x_{\\M})", note: "Only masked positions contribute." }],
    applications: ["Text classification and NER", "Sentence embeddings for search", "Reranking in RAG pipelines"],
    advantages: ["Strong understanding with modest compute", "Small and cheap to fine-tune", "Great embedding backbone"],
    disadvantages: ["Cannot generate text", "Pretrain/finetune mismatch from [MASK] tokens", "Limited to 512 tokens in the base variant"],
    mistakes: ["Using raw [CLS] without fine-tuning for similarity (use Sentence-BERT)", "Ignoring the 512-token limit"],
    cheatsheet: ["BERT-base: 12 layers, 768 dim, 110M params", "RoBERTa: no NSP, more data, dynamic masking", "For similarity use Sentence-BERT with mean pooling"],
    interview: [
      {
        q: "Why can't BERT generate text?",
        a: "It is trained with bidirectional context on masked positions, not next-token prediction. There is no causal factorisation of the sequence probability to sample from.",
      },
    ],
    projects: ["Fine-tune a BERT classifier and compare it to a frozen-embedding baseline", "Build a semantic search index with Sentence-BERT"],
    tips: ["Know when an encoder beats an LLM: high volume, low latency, fixed label set."],
    resources: {
      papers: [{ title: "BERT: Pre-training of Deep Bidirectional Transformers", url: "https://arxiv.org/abs/1810.04805" }],
      repos: [{ title: "UKPLab/sentence-transformers", url: "https://github.com/UKPLab/sentence-transformers" }],
      videos: [{ title: "BERT explained", url: "https://www.youtube.com/watch?v=xI0HHN5XKDo" }],
      books: [{ title: "NLP with Transformers", url: "https://transformersbook.com/" }],
    },
    simulators: ["attention", "embedding"],
    companies: ["Google", "Amazon"],
  },
  {
    slug: "gpt-llms",
    title: "GPT & Large Language Models",
    category: "LLMs",
    level: "Advanced",
    minutes: 55,
    tagline: "Next-token prediction, scaled until it becomes reasoning.",
    intro:
      "A decoder-only LLM factorises the probability of a sequence as a product of next-token conditionals and is trained to maximise that likelihood over trillions of tokens. Everything users experience — instruction following, code, reasoning — emerges from that single objective plus alignment post-training. Serving one is a systems problem: KV cache, batching, quantisation and context management.",
    visual: "A sliding context window feeding a stack of decoder blocks; each step appends one token and one KV cache entry.",
    pipeline: ["Prompt", "Tokenize", "Decoder stack", "Logits", "Sampling", "Token", "Append & repeat"],
    math: [
      { label: "Autoregressive likelihood", formula: "P(x) = Π_t P(x_t | x_{<t})", note: "Loss is cross-entropy per token." },
      { label: "Chinchilla scaling", formula: "N_tokens ≈ 20 × N_params", note: "Compute-optimal training ratio." },
      { label: "Temperature sampling", formula: "p_i ∝ exp(z_i / T)", note: "T→0 greedy, T→∞ uniform." },
    ],
    applications: ["Assistants and copilots", "Code generation", "Structured extraction from documents", "Synthetic data generation"],
    advantages: ["General purpose with zero task-specific data", "Strong few-shot learning", "Composable with tools and retrieval"],
    disadvantages: ["Hallucinates confidently", "Expensive inference", "Knowledge cutoff and stale facts", "Context window limits"],
    mistakes: [
      "Fine-tuning to add knowledge that should have been retrieved",
      "Setting temperature 0.9 for extraction tasks",
      "Ignoring KV cache growth when estimating serving cost",
    ],
    cheatsheet: [
      "Deterministic tasks → temperature 0, top_p 1",
      "Creative tasks → temperature 0.7–1.0, top_p 0.9",
      "Memory ≈ params × bytes/param (fp16 = 2, int8 = 1, int4 = 0.5)",
      "Latency = prefill (compute-bound) + decode (memory-bandwidth-bound)",
    ],
    interview: [
      {
        q: "RAG or fine-tuning — how do you decide?",
        a: "RAG for knowledge that changes, must be cited, or is too large to memorise. Fine-tuning for behaviour: format, tone, task-specific reasoning patterns, or latency/cost reduction by distilling a big model. They compose — fine-tune the style, retrieve the facts.",
      },
      {
        q: "Why do LLMs hallucinate?",
        a: "The objective rewards plausible continuations, not truth, and there is no calibrated abstention signal. Mitigations: retrieval grounding with citations, constrained decoding, self-consistency, and explicit 'answer only from context' instructions with refusal examples.",
      },
      {
        q: "Estimate the memory to serve a 7B model in fp16 with 4k context.",
        a: "Weights ≈ 14 GB. KV cache = 2 (K,V) × layers(32) × heads(32) × d_head(128) × seq(4096) × 2 bytes ≈ 2.1 GB per sequence, so batch size drives the real requirement. GQA or int8 KV shrinks that substantially.",
      },
    ],
    mcqs: [
      {
        q: "Top-p (nucleus) sampling selects from…",
        options: ["The k highest-probability tokens", "The smallest set whose cumulative probability ≥ p", "All tokens above probability p", "A uniform random subset"],
        answer: 1,
        explanation: "The nucleus adapts its size to the shape of the distribution, unlike fixed top-k.",
      },
    ],
    coding: [
      {
        title: "Implement top-p sampling",
        language: "python",
        prompt: "Given logits, sample a token using nucleus sampling with temperature.",
        solution: `def sample_top_p(logits, temperature=0.8, p=0.9):\n    probs = torch.softmax(logits / temperature, dim=-1)\n    sorted_probs, idx = probs.sort(descending=True)\n    cum = sorted_probs.cumsum(-1)\n    keep = cum - sorted_probs < p\n    sorted_probs[~keep] = 0.0\n    sorted_probs /= sorted_probs.sum()\n    return idx[torch.multinomial(sorted_probs, 1)]`,
      },
    ],
    projects: ["LLM parameter playground that shows the token distribution live", "Cost/latency calculator for self-hosted inference"],
    tips: ["Always mention evaluation: golden set, LLM-as-judge caveats, regression tests on prompts."],
    resources: {
      papers: [
        { title: "Language Models are Few-Shot Learners (GPT-3)", url: "https://arxiv.org/abs/2005.14165" },
        { title: "Training Compute-Optimal LLMs (Chinchilla)", url: "https://arxiv.org/abs/2203.15556" },
      ],
      repos: [
        { title: "vllm-project/vllm", url: "https://github.com/vllm-project/vllm" },
        { title: "ggml-org/llama.cpp", url: "https://github.com/ggml-org/llama.cpp" },
      ],
      videos: [{ title: "Intro to Large Language Models — Karpathy", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g" }],
      books: [{ title: "Build a Large Language Model (From Scratch)", url: "https://github.com/rasbt/LLMs-from-scratch" }],
    },
    simulators: ["llm", "transformer"],
    companies: ["OpenAI", "Anthropic", "Microsoft", "Meta"],
  },
  {
    slug: "prompt-engineering",
    title: "Prompt Engineering",
    category: "LLMs",
    level: "Foundation",
    minutes: 30,
    tagline: "Specification writing for a probabilistic interpreter.",
    intro:
      "A prompt is a program written in natural language for a stochastic interpreter. The reliable techniques are structural: give the model a role and constraints, show few-shot examples in the exact output format, force intermediate reasoning before the answer, and specify what to do when the answer is unknown.",
    visual: "System instruction → context → examples → task → output schema. Each block reduces the space of plausible continuations.",
    pipeline: ["Role", "Context", "Examples", "Task", "Constraints", "Output schema"],
    applications: ["Structured extraction", "Classification without training data", "Agent tool selection", "Evaluation rubrics"],
    advantages: ["No training required", "Instant iteration", "Model-agnostic techniques transfer"],
    disadvantages: ["Brittle across model versions", "Long prompts cost tokens and latency", "Hard to version and test without discipline"],
    mistakes: ["Vague instructions ('be helpful')", "Examples that contradict the instruction", "No explicit failure/refusal path"],
    cheatsheet: [
      "Chain-of-thought: 'think step by step' before the final answer",
      "Self-consistency: sample n reasoning paths, majority vote",
      "Few-shot beats zero-shot when the format matters",
      "Ask for JSON and validate with a schema — never trust free text",
    ],
    interview: [
      {
        q: "How do you make prompt outputs testable?",
        a: "Treat prompts as code: version them, keep a golden dataset with expected outputs, score with deterministic checks (schema validity, exact fields) plus a rubric judge for open text, and gate deploys on regression results.",
      },
    ],
    mcqs: [
      {
        q: "Self-consistency improves accuracy by…",
        options: ["Lowering temperature to 0", "Sampling multiple reasoning paths and voting", "Increasing max tokens", "Adding more system prompts"],
        answer: 1,
        explanation: "Independent errors cancel; the modal answer across samples is usually correct.",
      },
    ],
    projects: ["Prompt regression test harness with a golden set", "A/B prompt playground with side-by-side diffing"],
    tips: ["Show measurement, not intuition — interviewers want an eval story."],
    resources: {
      papers: [{ title: "Chain-of-Thought Prompting Elicits Reasoning", url: "https://arxiv.org/abs/2201.11903" }],
      repos: [{ title: "dair-ai/Prompt-Engineering-Guide", url: "https://github.com/dair-ai/Prompt-Engineering-Guide" }],
      videos: [{ title: "Prompt Engineering for Developers", url: "https://www.youtube.com/watch?v=_ZvnD73m40o" }],
      books: [{ title: "OpenAI Prompt Engineering Guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" }],
    },
    simulators: ["llm"],
    companies: ["OpenAI", "Anthropic"],
  },
  {
    slug: "fine-tuning",
    title: "Fine-Tuning, LoRA & PEFT",
    category: "LLMs",
    level: "Advanced",
    minutes: 45,
    tagline: "Adapt a foundation model without paying for a full retrain.",
    intro:
      "Full fine-tuning updates every weight and needs optimiser state several times the model size. Parameter-efficient methods freeze the base model and train a tiny set of new parameters: LoRA injects low-rank matrices into the attention projections, QLoRA quantises the frozen base to 4-bit, and adapters/prefix-tuning add small trainable modules. You get 95% of the quality for ~1% of the trainable parameters.",
    visual: "The frozen weight matrix W stays untouched while a thin B·A pair (rank r) learns the delta, then merges back at inference.",
    pipeline: ["Base model", "Freeze weights", "Inject LoRA A/B", "Train on task data", "Merge or serve adapters"],
    math: [
      { label: "LoRA", formula: "W' = W + (α/r)·B·A,  A∈ℝ^{r×d}, B∈ℝ^{d×r}", note: "Only A and B receive gradients." },
      { label: "Trainable ratio", formula: "2·r·d / d² = 2r/d", note: "r=8, d=4096 → 0.4% of the layer." },
    ],
    applications: ["Domain adaptation (legal, medical, finance)", "Style and format control", "Distilling a large model into a small one", "Multi-tenant adapters per customer"],
    advantages: ["Tiny checkpoints (MBs, not GBs)", "Trains on a single consumer GPU with QLoRA", "Swap adapters at runtime"],
    disadvantages: ["Cannot easily add large volumes of new knowledge", "Rank and target-module choice matter", "Risk of catastrophic forgetting on general ability"],
    mistakes: [
      "Fine-tuning when retrieval was the right answer",
      "Training on unmasked prompt tokens instead of completions only",
      "Using an inconsistent chat template between training and inference",
    ],
    cheatsheet: [
      "Typical LoRA: r=8–64, α=2r, dropout 0.05",
      "Target q_proj, k_proj, v_proj, o_proj (+ MLP for harder tasks)",
      "QLoRA = 4-bit NF4 base + LoRA adapters + paged optimiser",
      "1k–10k high-quality examples usually beats 100k noisy ones",
    ],
    interview: [
      {
        q: "Why does LoRA work at all?",
        a: "The weight update needed to adapt a pretrained model has low intrinsic rank — the task lives in a small subspace of the full parameter space. A rank-r factorisation captures that delta with a fraction of the parameters.",
      },
      {
        q: "How do you avoid catastrophic forgetting?",
        a: "Keep the base frozen (PEFT does this by construction), mix a replay set of general instruction data, use a low learning rate with warmup, and evaluate on a general benchmark alongside the task metric.",
      },
    ],
    coding: [
      {
        title: "Configure LoRA with PEFT",
        language: "python",
        prompt: "Attach LoRA adapters to a causal LM's attention projections.",
        solution: `from peft import LoraConfig, get_peft_model\n\ncfg = LoraConfig(\n    r=16, lora_alpha=32, lora_dropout=0.05,\n    target_modules=["q_proj","k_proj","v_proj","o_proj"],\n    task_type="CAUSAL_LM",\n)\nmodel = get_peft_model(base_model, cfg)\nmodel.print_trainable_parameters()  # ~0.3% of total`,
      },
    ],
    projects: ["Fine-tune a 7B model with QLoRA on your own domain data", "Adapter router that serves per-customer LoRAs"],
    tips: ["Always state the decision rule: knowledge → RAG, behaviour → fine-tune."],
    resources: {
      papers: [
        { title: "LoRA: Low-Rank Adaptation of LLMs", url: "https://arxiv.org/abs/2106.09685" },
        { title: "QLoRA: Efficient Finetuning of Quantized LLMs", url: "https://arxiv.org/abs/2305.14314" },
      ],
      repos: [{ title: "huggingface/peft", url: "https://github.com/huggingface/peft" }, { title: "unslothai/unsloth", url: "https://github.com/unslothai/unsloth" }],
      videos: [{ title: "LoRA explained", url: "https://www.youtube.com/watch?v=DhRoTONcyZE" }],
      books: [{ title: "HuggingFace PEFT docs", url: "https://huggingface.co/docs/peft" }],
    },
    simulators: ["llm"],
    companies: ["Meta", "NVIDIA", "Microsoft"],
  },
  {
    slug: "rlhf",
    title: "RLHF & Alignment",
    category: "LLMs",
    level: "Advanced",
    minutes: 40,
    tagline: "Turning a next-token predictor into a helpful assistant.",
    intro:
      "RLHF converts human preferences into a training signal. Collect pairwise comparisons, fit a reward model on them, then optimise the policy against that reward with PPO while a KL penalty keeps it near the supervised model. DPO skips the reward model entirely and optimises the preference likelihood directly, which is simpler and now more common.",
    visual: "SFT model → reward model trained on chosen/rejected pairs → policy optimisation tethered by a KL leash.",
    pipeline: ["Pretrain", "SFT", "Preference data", "Reward model", "PPO / DPO", "Aligned policy"],
    math: [
      { label: "Bradley-Terry reward", formula: "P(y_w ≻ y_l) = σ(r(x,y_w) − r(x,y_l))", note: "Reward model loss." },
      { label: "RLHF objective", formula: "max E[r(x,y)] − β·KL(π ‖ π_ref)", note: "β controls drift from the SFT model." },
      { label: "DPO loss", formula: "−log σ(β[log π(y_w)/π_ref(y_w) − log π(y_l)/π_ref(y_l)])", note: "No separate reward model." },
    ],
    applications: ["Assistant helpfulness and safety", "Reducing toxic or unsafe outputs", "Style and formatting preferences"],
    advantages: ["Optimises what humans actually want", "Large perceived quality jump over SFT alone", "DPO is stable and cheap"],
    disadvantages: ["Preference data is expensive and noisy", "Reward hacking / sycophancy", "Can reduce diversity and calibration"],
    mistakes: ["Dropping the KL penalty and watching the policy collapse", "Annotator guidelines that are not specific enough", "Evaluating only on the reward model you optimised against"],
    cheatsheet: ["Order: pretrain → SFT → preference optimisation", "β too low → reward hacking; β too high → no learning", "DPO ≈ PPO quality with far less infrastructure", "Constitutional AI replaces some human labels with model critiques"],
    interview: [
      {
        q: "Why is the KL penalty essential in RLHF?",
        a: "The reward model is only accurate near the distribution it was trained on. Without a KL leash the policy drifts into off-distribution text that scores high under a mis-specified reward — classic reward hacking, often producing degenerate output.",
      },
      {
        q: "DPO vs PPO?",
        a: "PPO needs a reward model, a value head, rollouts and careful tuning. DPO reparameterises the optimal RLHF policy so preferences can be optimised with a simple classification-style loss on the policy itself — far less machinery, comparable results at typical scales.",
      },
    ],
    projects: ["Train a small reward model on preference pairs and inspect its failure modes", "Run DPO on a 1B model and evaluate helpfulness vs safety"],
    tips: ["Mention reward hacking and evaluation independence — it signals real experience."],
    resources: {
      papers: [
        { title: "Training language models to follow instructions (InstructGPT)", url: "https://arxiv.org/abs/2203.02155" },
        { title: "Direct Preference Optimization", url: "https://arxiv.org/abs/2305.18290" },
        { title: "Constitutional AI", url: "https://arxiv.org/abs/2212.08073" },
      ],
      repos: [{ title: "huggingface/trl", url: "https://github.com/huggingface/trl" }],
      videos: [{ title: "RLHF explained", url: "https://www.youtube.com/watch?v=2MBJOuVq380" }],
      books: [{ title: "RLHF Book — Nathan Lambert", url: "https://rlhfbook.com/" }],
    },
    simulators: ["llm"],
    companies: ["OpenAI", "Anthropic", "Google"],
  },
  {
    slug: "embeddings",
    title: "Embeddings",
    category: "Retrieval",
    level: "Intermediate",
    minutes: 30,
    tagline: "Meaning as geometry — similarity becomes distance.",
    intro:
      "An embedding maps discrete objects into a continuous vector space where semantic similarity corresponds to geometric proximity. Modern text embeddings come from contrastively trained encoders: positives are pulled together, in-batch negatives pushed apart. Everything downstream — search, clustering, recommendation, RAG — is nearest-neighbour geometry.",
    visual: "A 2D projection where 'king − man + woman' lands near 'queen', and topical clusters form visible islands.",
    pipeline: ["Text", "Encoder", "Pooling", "L2 normalise", "Vector", "ANN index"],
    math: [
      { label: "Cosine similarity", formula: "cos(u,v) = u·v / (‖u‖‖v‖)", note: "On normalised vectors this equals the dot product." },
      { label: "InfoNCE", formula: "L = −log exp(s⁺/τ) / Σ exp(s_i/τ)", note: "Contrastive objective with temperature τ." },
    ],
    applications: ["Semantic search", "Deduplication and clustering", "Recommendation candidate generation", "RAG retrieval"],
    advantages: ["Captures meaning beyond keywords", "Language and modality agnostic", "Cheap to index and query"],
    disadvantages: ["Loses exact-match precision (IDs, codes)", "Model-specific — vectors are not comparable across models", "Dimension and storage costs at scale"],
    mistakes: ["Mixing vectors from two different embedding models in one index", "Forgetting to normalise before cosine search", "Embedding whole documents instead of focused chunks"],
    cheatsheet: [
      "Normalise → cosine == dot product (faster)",
      "Hybrid search: BM25 + dense, fuse with RRF",
      "Re-embed the whole corpus when you change models",
      "Matryoshka embeddings let you truncate dimensions safely",
    ],
    interview: [
      {
        q: "When does keyword search beat embeddings?",
        a: "Exact identifiers, rare tokens, product codes, legal citations and negation-sensitive queries. Dense vectors smooth over precisely the details those queries hinge on — which is why production systems run hybrid retrieval with reciprocal rank fusion.",
      },
    ],
    mcqs: [
      {
        q: "You switch embedding models but keep the old index. What happens?",
        options: ["Slightly worse recall", "Meaningless results", "Faster queries", "Nothing changes"],
        answer: 1,
        explanation: "Vector spaces from different models are unrelated; distances become noise. Always re-embed.",
      },
    ],
    projects: ["Embedding atlas with UMAP projection and cluster labels", "Hybrid search engine over your own documents"],
    tips: ["Always propose hybrid retrieval — pure dense is a junior answer."],
    resources: {
      papers: [{ title: "Sentence-BERT", url: "https://arxiv.org/abs/1908.10084" }, { title: "Matryoshka Representation Learning", url: "https://arxiv.org/abs/2205.13147" }],
      repos: [{ title: "UKPLab/sentence-transformers", url: "https://github.com/UKPLab/sentence-transformers" }],
      videos: [{ title: "Embeddings explained", url: "https://www.youtube.com/watch?v=gQddtTdmG_8" }],
      books: [{ title: "MTEB leaderboard", url: "https://huggingface.co/spaces/mteb/leaderboard" }],
    },
    simulators: ["embedding", "rag"],
    companies: ["Google", "OpenAI", "Amazon"],
  },
  {
    slug: "vector-databases",
    title: "Vector Databases",
    category: "Retrieval",
    level: "Intermediate",
    minutes: 30,
    tagline: "Approximate nearest neighbour search at production scale.",
    intro:
      "A vector database stores embeddings with metadata and answers approximate nearest-neighbour queries in sublinear time. HNSW builds a navigable small-world graph, IVF partitions the space into clusters and probes a few, and PQ compresses vectors so billions fit in RAM. The engineering trade-off is always recall vs latency vs memory.",
    visual: "A layered proximity graph: the top layer takes long hops, lower layers refine locally until the nearest neighbours are found.",
    pipeline: ["Embed", "Index (HNSW/IVF/PQ)", "Filter by metadata", "ANN search", "Rerank", "Return top-k"],
    math: [{ label: "Recall@k", formula: "|ANN_k ∩ Exact_k| / k", note: "The metric that matters; tune ef/nprobe to hit a target." }],
    applications: ["RAG retrieval", "Image and audio similarity search", "Recommendation candidate retrieval", "Deduplication at scale"],
    advantages: ["Sublinear search over billions of vectors", "Metadata filtering combined with similarity", "Horizontal scaling"],
    disadvantages: ["Approximate — recall is a tuning knob, not a guarantee", "Index build cost and memory footprint", "Filtered search can degrade recall badly"],
    mistakes: ["Post-filtering after ANN and getting fewer results than k", "Ignoring recall measurement entirely", "Storing full documents in payloads and blowing up memory"],
    cheatsheet: [
      "HNSW: M=16–32, ef_construction=128–200, ef_search tunes recall/latency",
      "IVF: nlist ≈ √N, nprobe trades recall for speed",
      "PQ shrinks memory ~8–32× at some recall cost",
      "Always measure recall@k against a brute-force ground truth sample",
    ],
    interview: [
      {
        q: "HNSW vs IVF-PQ — which do you choose?",
        a: "HNSW for low latency and high recall when RAM allows; IVF-PQ when the corpus is huge and memory constrained. Many systems combine IVF for coarse partitioning with PQ compression, and rerank the top candidates with exact distances.",
      },
    ],
    projects: ["Benchmark HNSW vs IVF recall/latency curves on 1M vectors", "Build a filtered vector search with pre-filter and measure recall drop"],
    tips: ["Bring up pgvector for teams already on Postgres — pragmatism scores points."],
    resources: {
      papers: [{ title: "Efficient and robust ANN search using HNSW", url: "https://arxiv.org/abs/1603.09320" }],
      repos: [{ title: "facebookresearch/faiss", url: "https://github.com/facebookresearch/faiss" }, { title: "pgvector/pgvector", url: "https://github.com/pgvector/pgvector" }],
      videos: [{ title: "Vector databases explained", url: "https://www.youtube.com/watch?v=klTvEwg3oJ4" }],
      books: [{ title: "Chroma documentation", url: "https://docs.trychroma.com/" }],
    },
    simulators: ["rag", "embedding"],
    companies: ["Microsoft", "Amazon"],
  },
  {
    slug: "rag",
    title: "Retrieval-Augmented Generation",
    category: "Retrieval",
    level: "Advanced",
    minutes: 50,
    tagline: "Ground the model in your data — with citations.",
    intro:
      "RAG splits knowledge from reasoning: a retriever finds relevant passages from your corpus and the LLM synthesises an answer strictly from them. It is the standard answer to hallucination, stale knowledge and citation requirements. In interviews, RAG questions are really retrieval-quality questions — the generator is rarely the bottleneck.",
    visual: "Documents chunked and embedded into a vector index; the query retrieves top-k passages that are reranked and stuffed into the prompt with citations.",
    pipeline: ["Document", "Chunking", "Embedding", "Vector DB", "Retriever", "Reranker", "LLM", "Cited answer"],
    math: [
      { label: "Hybrid fusion (RRF)", formula: "score(d) = Σ_r 1 / (k + rank_r(d))", note: "k≈60; combines BM25 and dense ranks robustly." },
    ],
    applications: ["Enterprise document Q&A", "Customer support over knowledge bases", "Legal and medical research assistants", "Code assistants over private repos"],
    advantages: ["Fresh knowledge without retraining", "Citations make answers auditable", "Cheaper than fine-tuning for facts", "Access control at the document level"],
    disadvantages: ["Retrieval failures cap answer quality", "Chunking destroys structure if done naively", "Extra latency per query", "Context stuffing costs tokens"],
    mistakes: [
      "Fixed 512-token chunks that cut tables and code in half",
      "No reranker, so a weak top-k drowns the right passage",
      "Not evaluating retrieval separately from generation",
      "Allowing the model to answer outside the retrieved context",
    ],
    cheatsheet: [
      "Chunk 300–800 tokens with 10–20% overlap; respect headings",
      "Retrieve 20–50 → rerank with a cross-encoder → keep 3–5",
      "Measure retrieval (recall@k, MRR) and generation (faithfulness) separately",
      "Advanced: HyDE, query rewriting, parent-document retrieval, GraphRAG",
    ],
    interview: [
      {
        q: "Your RAG system returns wrong answers. Walk me through debugging.",
        a: "Isolate the stage. First check retrieval in isolation: is the gold passage in the top-k? If no, fix chunking, embeddings, hybrid search or query rewriting. If yes, the generator is at fault: tighten the prompt to answer only from context, add a reranker to reorder, reduce context noise, and check for the lost-in-the-middle effect by repositioning key passages.",
      },
      {
        q: "How do you evaluate a RAG pipeline?",
        a: "Two layers. Retrieval: recall@k, MRR, nDCG against a labelled query-passage set. Generation: faithfulness (is every claim supported by context), answer relevance, and citation precision — RAGAS-style metrics plus a human-reviewed golden set for regressions.",
      },
      {
        q: "How would you handle a 500-page PDF with tables?",
        a: "Layout-aware parsing rather than raw text extraction, table-specific chunks kept intact with their captions, hierarchical chunking with parent-document retrieval so a small chunk retrieves but the larger section is passed to the model, and metadata (section, page) for filtering and citation.",
      },
    ],
    mcqs: [
      {
        q: "The 'lost in the middle' effect means…",
        options: [
          "Chunks overlap incorrectly",
          "LLMs attend less to information in the middle of a long context",
          "Embeddings drift over time",
          "The reranker drops mid-ranked documents",
        ],
        answer: 1,
        explanation: "Accuracy is highest for content at the start and end of the context window, so ordering matters.",
      },
    ],
    coding: [
      {
        title: "Chunk text with overlap",
        language: "python",
        prompt: "Write a chunker with configurable size and overlap that never splits mid-word.",
        solution: `def chunk(text, size=600, overlap=100):\n    words, out, i = text.split(), [], 0\n    step = max(1, size - overlap)\n    while i < len(words):\n        out.append(" ".join(words[i:i+size]))\n        i += step\n    return out`,
      },
    ],
    projects: ["Full RAG pipeline with hybrid search, reranking and citation UI", "RAG evaluation harness measuring recall@k and faithfulness"],
    tips: ["Separate retrieval from generation in every answer — that framing alone reads as senior."],
    resources: {
      papers: [
        { title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP", url: "https://arxiv.org/abs/2005.11401" },
        { title: "Lost in the Middle", url: "https://arxiv.org/abs/2307.03172" },
      ],
      repos: [{ title: "run-llama/llama_index", url: "https://github.com/run-llama/llama_index" }, { title: "explodinggradients/ragas", url: "https://github.com/explodinggradients/ragas" }],
      videos: [{ title: "Advanced RAG techniques", url: "https://www.youtube.com/watch?v=sVcwVQRHIc8" }],
      books: [{ title: "LlamaIndex documentation", url: "https://docs.llamaindex.ai/" }],
    },
    simulators: ["rag", "embedding"],
    companies: ["Microsoft", "Google", "Amazon", "Anthropic"],
  },
  {
    slug: "ai-agents",
    title: "AI Agents & Agentic AI",
    category: "Agents",
    level: "Advanced",
    minutes: 50,
    tagline: "Plan, act, observe, repeat — LLMs with hands.",
    intro:
      "An agent is an LLM in a control loop with tools, memory and a termination condition. The model proposes an action, the runtime executes it, the observation is appended to the context, and the loop repeats until the goal is met or a budget is exhausted. The hard problems are not prompting — they are error recovery, loop detection, cost control and safe tool permissions.",
    visual: "A cycle: user goal → planner → tool selection → execution → observation → reflection → final answer, with memory read/written at every step.",
    pipeline: ["Goal", "Planner", "Memory", "Tool selection", "Execution", "Observation", "Reflection", "Response"],
    applications: ["Automated research and report writing", "Coding agents and CI triage", "Customer workflows across multiple systems", "Data analysis pipelines"],
    advantages: ["Handles multi-step tasks with no fixed script", "Uses real tools for facts and side effects", "Recovers from errors by re-planning"],
    disadvantages: ["Compounding error over long horizons", "Unbounded cost and latency", "Hard to test deterministically", "Security surface via tool access"],
    mistakes: [
      "No step budget or loop detection",
      "Giving the agent 40 tools and expecting reliable selection",
      "Unrestricted write access to production systems",
      "Stuffing the whole trajectory into context until it overflows",
    ],
    cheatsheet: [
      "ReAct = Reason + Act interleaved with observations",
      "Cap steps, cap tokens, cap wall-clock — always",
      "Fewer than ~10 well-described tools per agent",
      "Human-in-the-loop approval for irreversible actions",
      "Multi-agent: supervisor routes to specialists with typed handoffs",
    ],
    interview: [
      {
        q: "How do you stop an agent from looping forever?",
        a: "Hard budgets (max steps, tokens, time), state hashing to detect repeated action-observation pairs, a reflection step that must justify continuing, and a fallback that returns partial results with an explanation instead of spinning.",
      },
      {
        q: "When is a multi-agent system worth the complexity?",
        a: "When subtasks need genuinely different tools, prompts or models, and can run in parallel — e.g. a researcher, a coder and a reviewer. Otherwise a single agent with good tools is cheaper, faster and easier to debug.",
      },
      {
        q: "How do you secure tool access?",
        a: "Least privilege per tool, typed and validated arguments, allowlists for destructive operations, sandboxed execution, per-user credentials rather than a shared admin token, and full audit logging of every tool call.",
      },
    ],
    mcqs: [
      {
        q: "In ReAct, an 'observation' is…",
        options: ["The model's internal reasoning", "The result returned by a tool", "The user's follow-up", "The final answer"],
        answer: 1,
        explanation: "Tool output is fed back into the context as the observation that grounds the next thought.",
      },
    ],
    projects: ["Build a research agent with search + calculator + memory and a step budget", "Supervisor multi-agent system with typed handoffs and audit log"],
    tips: ["Lead with reliability engineering, not with the prompt — that is what separates seniors here."],
    resources: {
      papers: [
        { title: "ReAct: Synergizing Reasoning and Acting", url: "https://arxiv.org/abs/2210.03629" },
        { title: "Reflexion", url: "https://arxiv.org/abs/2303.11366" },
      ],
      repos: [{ title: "langchain-ai/langgraph", url: "https://github.com/langchain-ai/langgraph" }, { title: "microsoft/autogen", url: "https://github.com/microsoft/autogen" }],
      videos: [{ title: "Building effective agents", url: "https://www.youtube.com/watch?v=D7_ipDqhtwk" }],
      books: [{ title: "Anthropic — Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents" }],
    },
    simulators: ["agent"],
    companies: ["Anthropic", "OpenAI", "Microsoft"],
  },
  {
    slug: "mcp",
    title: "Model Context Protocol (MCP)",
    category: "Agents",
    level: "Advanced",
    minutes: 25,
    tagline: "A universal port for connecting models to tools and data.",
    intro:
      "MCP standardises how an LLM application discovers and calls external capabilities. A host runs clients that connect to servers exposing three primitives: tools (callable functions), resources (readable context) and prompts (reusable templates). Instead of N×M bespoke integrations, every model speaks one protocol over stdio or HTTP.",
    visual: "Host application ↔ MCP client ↔ MCP server, with capability negotiation on connect and JSON-RPC messages after.",
    pipeline: ["Host", "Client", "Transport", "Server", "Tools / Resources / Prompts", "Model call"],
    applications: ["IDE assistants reading a codebase", "Enterprise data connectors", "Reusable tool servers shared across agents"],
    advantages: ["One integration works across models and hosts", "Clear capability boundaries and permissions", "Servers are independently deployable and testable"],
    disadvantages: ["Young ecosystem", "Transport and auth setup overhead", "Tool sprawl still hurts model selection accuracy"],
    mistakes: ["Exposing destructive tools without confirmation", "Vague tool descriptions the model cannot disambiguate", "Returning huge unpaginated resources"],
    cheatsheet: ["Primitives: tools, resources, prompts", "Transports: stdio (local), streamable HTTP (remote)", "JSON-RPC 2.0 messages with capability negotiation"],
    interview: [
      {
        q: "Why does MCP matter architecturally?",
        a: "It turns the N×M integration problem into N+M. Tool servers are written once and reused by any compliant host, which makes permissions, versioning and testing of capabilities a platform concern rather than per-app glue code.",
      },
    ],
    projects: ["Write an MCP server exposing your own API as typed tools", "Build an agent host that connects to multiple MCP servers"],
    tips: ["Compare it to LSP for editors — the analogy makes it instantly clear."],
    resources: {
      repos: [{ title: "modelcontextprotocol/servers", url: "https://github.com/modelcontextprotocol/servers" }],
      docs: [{ title: "MCP specification", url: "https://modelcontextprotocol.io/" }],
      videos: [{ title: "MCP explained", url: "https://www.youtube.com/watch?v=7j_NE6Pjv-E" }],
      books: [{ title: "MCP concepts guide", url: "https://modelcontextprotocol.io/docs/concepts/architecture" }],
    },
    simulators: ["agent"],
    companies: ["Anthropic", "OpenAI"],
  },
  {
    slug: "agent-frameworks",
    title: "LangChain, LangGraph, CrewAI & AutoGen",
    category: "Agents",
    level: "Intermediate",
    minutes: 30,
    tagline: "Chains, graphs, crews and conversations — pick the right abstraction.",
    intro:
      "LangChain gives you composable components and integrations. LangGraph models the agent as an explicit state machine with checkpointing, which is what you want in production. CrewAI organises role-playing agents into a crew with tasks. AutoGen frames everything as multi-agent conversation. The framework is a scheduling and state question, not an intelligence question.",
    visual: "A directed graph of nodes (LLM calls, tools, conditions) with persistent state flowing along edges and checkpoints on each node.",
    pipeline: ["Define state", "Add nodes", "Add conditional edges", "Checkpoint", "Stream", "Human-in-the-loop"],
    applications: ["Production agent workflows with resumability", "Multi-role content and research pipelines", "Conversational multi-agent problem solving"],
    advantages: ["Explicit control flow and observability", "Checkpointing enables pause/resume and approvals", "Rich integration ecosystem"],
    disadvantages: ["Abstraction overhead and version churn", "Debugging hidden prompts is painful", "Easy to over-engineer a simple loop"],
    mistakes: ["Reaching for a framework before the loop works with plain API calls", "Cyclic graphs with no recursion limit", "Ignoring tracing until something breaks"],
    cheatsheet: [
      "LangGraph: StateGraph + reducers + checkpointer",
      "Set recursion_limit and stream events for UX",
      "Trace everything (LangSmith / OpenTelemetry)",
      "CrewAI for role-play pipelines, AutoGen for conversation-first designs",
    ],
    interview: [
      {
        q: "Why choose LangGraph over a plain while-loop?",
        a: "Persistence and control. You get typed state, checkpointing for resume and human approval, deterministic branching, streaming of intermediate events, and time-travel debugging — the operational features a hand-rolled loop eventually reimplements badly.",
      },
    ],
    projects: ["Rebuild a ReAct loop in raw Python, then port it to LangGraph and compare", "Human-in-the-loop approval workflow with checkpoint resume"],
    tips: ["Say explicitly that frameworks are optional — seniors justify the dependency."],
    resources: {
      repos: [
        { title: "langchain-ai/langchain", url: "https://github.com/langchain-ai/langchain" },
        { title: "crewAIInc/crewAI", url: "https://github.com/crewAIInc/crewAI" },
      ],
      docs: [{ title: "LangGraph docs", url: "https://langchain-ai.github.io/langgraph/" }],
      videos: [{ title: "LangGraph crash course", url: "https://www.youtube.com/watch?v=nmDFSVRnr4Q" }],
      books: [{ title: "AutoGen documentation", url: "https://microsoft.github.io/autogen/" }],
    },
    simulators: ["agent"],
    companies: ["Microsoft", "Amazon"],
  },
  {
    slug: "diffusion-models",
    title: "Diffusion Models",
    category: "Generative",
    level: "Advanced",
    minutes: 40,
    tagline: "Learn to reverse noise and you can create anything.",
    intro:
      "Diffusion models define a fixed forward process that gradually destroys data with Gaussian noise, then train a network to predict that noise so sampling can walk the process backwards. Latent diffusion runs the whole thing in a compressed VAE space, which is why Stable Diffusion fits on a consumer GPU.",
    visual: "Pure static resolving step by step into a coherent image as the model subtracts its predicted noise.",
    pipeline: ["Image", "Forward noising", "U-Net / DiT denoiser", "Reverse sampling", "Decode latent", "Output"],
    math: [
      { label: "Forward process", formula: "x_t = √ᾱ_t·x₀ + √(1−ᾱ_t)·ε", note: "Closed form — jump to any timestep." },
      { label: "Training loss", formula: "L = E‖ε − ε_θ(x_t, t, c)‖²", note: "Simple noise-prediction regression." },
      { label: "Classifier-free guidance", formula: "ε̂ = ε_∅ + w(ε_c − ε_∅)", note: "w trades diversity for prompt fidelity." },
    ],
    applications: ["Text-to-image and video generation", "Inpainting and super-resolution", "Molecule and protein design", "Synthetic training data"],
    advantages: ["State-of-the-art sample quality", "Stable training compared to GANs", "Flexible conditioning (text, depth, pose)"],
    disadvantages: ["Slow multi-step sampling", "Heavy compute for training", "Prompt sensitivity and bias in outputs"],
    mistakes: ["Guidance scale too high causing saturated artefacts", "Mismatched scheduler between training and inference", "Ignoring the VAE decode cost in latency budgets"],
    cheatsheet: ["Typical CFG 5–8 for images", "DDIM/DPM-Solver: 20–50 steps instead of 1000", "ControlNet adds spatial conditioning", "LoRA works for diffusion too"],
    interview: [
      {
        q: "Diffusion vs GAN — why did diffusion win?",
        a: "Diffusion has a stable regression objective with no adversarial min-max, covers modes better (GANs collapse), and scales conditioning cleanly. The cost is slow iterative sampling, which distillation and better solvers have largely closed.",
      },
    ],
    projects: ["Implement DDPM on MNIST from scratch", "Build a guidance-scale explorer with side-by-side samples"],
    tips: ["Know the closed-form forward process — it is the most common derivation asked."],
    resources: {
      papers: [
        { title: "Denoising Diffusion Probabilistic Models", url: "https://arxiv.org/abs/2006.11239" },
        { title: "High-Resolution Image Synthesis with Latent Diffusion", url: "https://arxiv.org/abs/2112.10752" },
      ],
      repos: [{ title: "huggingface/diffusers", url: "https://github.com/huggingface/diffusers" }],
      videos: [{ title: "Diffusion models explained", url: "https://www.youtube.com/watch?v=HoKDTa5jHvg" }],
      books: [{ title: "Lilian Weng — What are Diffusion Models?", url: "https://lilianweng.github.io/posts/2021-07-11-diffusion-models/" }],
    },
    simulators: ["gradient"],
    companies: ["NVIDIA", "OpenAI", "Meta"],
  },
  {
    slug: "gans",
    title: "GANs",
    category: "Generative",
    level: "Advanced",
    minutes: 30,
    tagline: "Two networks in an arms race.",
    intro:
      "A generator maps noise to samples while a discriminator tries to separate real from fake. Training is a two-player min-max game whose equilibrium is the data distribution. GANs give one-step generation — still unbeatable for latency — at the cost of notoriously unstable training.",
    visual: "Generator and discriminator pulling against each other; when the discriminator can no longer tell the difference, the generator has won.",
    pipeline: ["Noise z", "Generator", "Fake sample", "Discriminator", "Adversarial loss", "Alternating updates"],
    math: [
      { label: "Min-max objective", formula: "min_G max_D E[log D(x)] + E[log(1 − D(G(z)))]", note: "In practice G maximises log D(G(z))." },
      { label: "WGAN-GP", formula: "L = E[D(x̃)] − E[D(x)] + λ·E[(‖∇D‖₂ − 1)²]", note: "Gradient penalty stabilises training." },
    ],
    applications: ["Super-resolution", "Image-to-image translation", "Data augmentation", "Real-time avatar generation"],
    advantages: ["Single forward pass generation (very fast)", "Sharp, high-frequency detail", "Compact models"],
    disadvantages: ["Mode collapse", "Training instability", "No tractable likelihood for evaluation"],
    mistakes: ["Unbalanced generator/discriminator capacity", "Using BatchNorm in the discriminator with WGAN-GP", "Judging quality by loss curves instead of FID"],
    cheatsheet: ["Mode collapse → WGAN-GP, minibatch discrimination, spectral norm", "Evaluate with FID / IS, never the loss", "Two-timescale update rule (different LRs) helps"],
    interview: [
      {
        q: "What is mode collapse and how do you fix it?",
        a: "The generator maps many inputs to a few outputs that reliably fool the discriminator, so diversity dies. Fixes: Wasserstein loss with gradient penalty, spectral normalisation, minibatch discrimination, unrolled updates, and a discriminator that sees batch statistics.",
      },
    ],
    projects: ["DCGAN on CelebA with FID tracking", "Latent-space interpolation explorer"],
    tips: ["Mention FID and diversity metrics — loss curves prove nothing here."],
    resources: {
      papers: [{ title: "Generative Adversarial Networks", url: "https://arxiv.org/abs/1406.2661" }, { title: "StyleGAN2", url: "https://arxiv.org/abs/1912.04958" }],
      repos: [{ title: "NVlabs/stylegan3", url: "https://github.com/NVlabs/stylegan3" }],
      videos: [{ title: "GANs explained", url: "https://www.youtube.com/watch?v=8L11aMN5KY8" }],
      books: [{ title: "Deep Learning Book — Generative Models", url: "https://www.deeplearningbook.org/contents/generative_models.html" }],
    },
    simulators: ["gradient"],
    companies: ["NVIDIA", "Apple"],
  },
  {
    slug: "computer-vision",
    title: "Computer Vision",
    category: "Applied AI",
    level: "Intermediate",
    minutes: 40,
    tagline: "Classification, detection, segmentation and everything in between.",
    intro:
      "Computer vision spans image-level classification, box-level detection, pixel-level segmentation and video understanding. Today the backbone may be a CNN or a Vision Transformer, but the task heads, loss design and evaluation metrics (mAP, IoU, Dice) are what interviews probe.",
    visual: "The same image annotated three ways: one label, several boxes, then a per-pixel mask.",
    pipeline: ["Image", "Backbone", "Neck (FPN)", "Task head", "NMS / postprocess", "Metric"],
    math: [
      { label: "IoU", formula: "IoU = |A ∩ B| / |A ∪ B|", note: "Threshold for a true positive in detection." },
      { label: "mAP", formula: "mean over classes of AP = ∫ precision d(recall)", note: "COCO averages over IoU 0.5:0.95." },
    ],
    applications: ["Autonomous driving perception", "Medical imaging diagnosis", "Industrial defect inspection", "Retail checkout and inventory"],
    advantages: ["Mature tooling and pretrained backbones", "Transfer learning works extremely well", "Real-time inference is achievable on edge devices"],
    disadvantages: ["Annotation cost is high, especially for masks", "Sensitive to domain shift (lighting, camera, geography)", "Edge cases dominate safety-critical failure"],
    mistakes: ["Applying augmentations that break label semantics (flipping text/medical laterality)", "Evaluating detection with accuracy instead of mAP", "Leaking near-duplicate frames across train/val splits"],
    cheatsheet: ["Detection: YOLO/DETR; Segmentation: U-Net/Mask2Former/SAM", "Always split by scene or patient, never by frame", "Mixed precision + channels_last for throughput"],
    interview: [
      {
        q: "Two-stage vs one-stage detectors?",
        a: "Two-stage (Faster R-CNN) proposes regions then classifies — higher accuracy on small objects, slower. One-stage (YOLO, RetinaNet) predicts directly on a dense grid — much faster and now competitive thanks to focal loss and better assignment strategies. DETR removes NMS entirely with set prediction.",
      },
    ],
    projects: ["Defect detection pipeline with active learning on hard examples", "Grad-CAM based error analysis dashboard"],
    tips: ["Always ask about the deployment target — edge vs server changes every choice."],
    resources: {
      papers: [{ title: "You Only Look Once (YOLO)", url: "https://arxiv.org/abs/1506.02640" }, { title: "Segment Anything", url: "https://arxiv.org/abs/2304.02643" }],
      repos: [{ title: "ultralytics/ultralytics", url: "https://github.com/ultralytics/ultralytics" }],
      videos: [{ title: "CS231n detection & segmentation", url: "https://www.youtube.com/watch?v=nDPWywWRIRo" }],
      books: [{ title: "Computer Vision: Algorithms and Applications", url: "https://szeliski.org/Book/" }],
    },
    simulators: ["cnn"],
    companies: ["Apple", "NVIDIA", "Meta"],
  },
  {
    slug: "nlp",
    title: "Natural Language Processing",
    category: "Applied AI",
    level: "Intermediate",
    minutes: 35,
    tagline: "From tokenisation to semantics — the plumbing behind LLMs.",
    intro:
      "NLP covers everything between raw text and meaning: tokenisation, normalisation, tagging, parsing, classification, extraction and generation. Even in an LLM-first world, the classic pieces still decide production quality — subword tokenisation, evaluation metrics and text preprocessing bugs cause most real failures.",
    visual: "Text flowing through a pipeline: raw string → subword tokens → ids → contextual vectors → task output.",
    pipeline: ["Raw text", "Normalise", "Tokenize (BPE)", "Encode", "Model", "Decode", "Evaluate"],
    math: [{ label: "Perplexity", formula: "PPL = exp(−(1/N) Σ log P(x_i))", note: "Lower is better; tokenizer-dependent." }],
    applications: ["Search and query understanding", "Named entity extraction from documents", "Sentiment and intent classification", "Machine translation"],
    advantages: ["Huge pretrained ecosystem", "Small models still win on narrow high-volume tasks", "Well-defined benchmarks"],
    disadvantages: ["Language and domain bias", "Tokenisation quirks break numerics and code", "Evaluation of generation remains unsolved"],
    mistakes: ["Comparing perplexity across different tokenizers", "Lowercasing text for a cased model", "Ignoring max sequence truncation silently dropping content"],
    cheatsheet: ["BPE / WordPiece / SentencePiece — subword handles OOV", "BLEU/ROUGE for overlap, BERTScore for semantics", "~4 characters ≈ 1 token in English"],
    interview: [
      {
        q: "Why subword tokenisation instead of words or characters?",
        a: "Word-level vocabularies explode and still hit OOV; character-level sequences are too long to model efficiently. Subwords give a fixed vocabulary, no OOV, and sequence lengths short enough for attention — with frequent words kept as single tokens.",
      },
    ],
    projects: ["Train a BPE tokenizer and analyse its vocabulary", "Build an entity extraction service with confidence thresholds"],
    tips: ["Bring up tokenisation when discussing numeric or code failures — it is often the root cause."],
    resources: {
      papers: [{ title: "Neural Machine Translation of Rare Words with Subword Units", url: "https://arxiv.org/abs/1508.07909" }],
      repos: [{ title: "huggingface/tokenizers", url: "https://github.com/huggingface/tokenizers" }],
      videos: [{ title: "Let's build the GPT tokenizer", url: "https://www.youtube.com/watch?v=zduSFxRajkE" }],
      books: [{ title: "Speech and Language Processing", url: "https://web.stanford.edu/~jurafsky/slp3/" }],
    },
    simulators: ["transformer", "embedding"],
    companies: ["Google", "Amazon", "Meta"],
  },
  {
    slug: "speech-ai",
    title: "Speech AI",
    category: "Applied AI",
    level: "Intermediate",
    minutes: 30,
    tagline: "Recognition, synthesis and real-time voice agents.",
    intro:
      "Speech systems convert waveforms to text (ASR) and text back to audio (TTS). Modern ASR uses encoder-decoder Transformers over log-mel spectrograms; TTS pairs an acoustic model with a neural vocoder or generates audio tokens directly. Voice agents chain them with an LLM, where every millisecond of latency is visible to the user.",
    visual: "Waveform → spectrogram → encoder → text; and back again through an acoustic model and vocoder.",
    pipeline: ["Audio", "Feature extraction", "Encoder", "Decoder / CTC", "Text", "LLM", "TTS", "Audio out"],
    math: [{ label: "CTC loss", formula: "P(y|x) = Σ_{π ∈ B⁻¹(y)} Π P(π_t|x)", note: "Sums over all alignments — no frame labels needed." }],
    applications: ["Meeting transcription and captions", "Voice assistants and IVR", "Dubbing and audiobook generation", "Accessibility tooling"],
    advantages: ["Hands-free natural interface", "Multilingual models out of the box", "Streaming-capable architectures"],
    disadvantages: ["Accent, noise and domain vocabulary errors", "Latency budget is brutal for conversation", "Privacy sensitivity of voice data"],
    mistakes: ["Ignoring VAD and sending silence to the model", "Measuring WER without text normalisation", "Buffering full utterances when streaming was required"],
    cheatsheet: ["Target < 800 ms end-to-end for natural turn-taking", "WER = (S + D + I) / N", "Use VAD + partial hypotheses for streaming UX"],
    interview: [
      {
        q: "How do you keep a voice agent's latency conversational?",
        a: "Stream at every stage: partial ASR hypotheses trigger early LLM prefill, the LLM streams tokens, TTS synthesises sentence by sentence, and playback starts on the first chunk. Add barge-in with VAD so the user can interrupt.",
      },
    ],
    projects: ["Real-time transcription app with streaming partial results", "Voice agent with barge-in and latency instrumentation"],
    tips: ["Quantify latency budgets per stage — it shows production experience."],
    resources: {
      papers: [{ title: "Robust Speech Recognition via Large-Scale Weak Supervision (Whisper)", url: "https://arxiv.org/abs/2212.04356" }],
      repos: [{ title: "openai/whisper", url: "https://github.com/openai/whisper" }],
      videos: [{ title: "How Whisper works", url: "https://www.youtube.com/watch?v=OCBZtgQGt1I" }],
      books: [{ title: "Speech and Language Processing — ASR chapters", url: "https://web.stanford.edu/~jurafsky/slp3/" }],
    },
    simulators: ["transformer"],
    companies: ["Apple", "Amazon", "Google"],
  },
  {
    slug: "mlops",
    title: "MLOps & Model Deployment",
    category: "MLOps",
    level: "Advanced",
    minutes: 45,
    tagline: "The 90% of ML work that happens after the notebook.",
    intro:
      "MLOps is the discipline of shipping and operating models: reproducible training, versioned data and artefacts, automated evaluation gates, safe rollout, monitoring for drift, and a rollback path. For LLM systems it extends to prompt versioning, eval suites, cost tracking and guardrails.",
    visual: "A CI/CD loop where data, code and model are all versioned inputs, and production telemetry feeds back into the next training run.",
    pipeline: ["Data versioning", "Training pipeline", "Registry", "Eval gate", "Canary deploy", "Monitoring", "Retrain"],
    math: [{ label: "PSI drift", formula: "PSI = Σ (p_i − q_i)·ln(p_i/q_i)", note: "> 0.2 usually means significant shift." }],
    applications: ["Batch scoring pipelines", "Real-time inference services", "Feature stores for train/serve consistency", "LLM gateways with cost controls"],
    advantages: ["Reproducibility and auditability", "Faster, safer iteration", "Early detection of silent degradation"],
    disadvantages: ["Substantial platform investment", "Tooling fragmentation", "Cultural change required across teams"],
    mistakes: [
      "Training/serving skew from duplicated feature code",
      "No shadow or canary stage before full rollout",
      "Monitoring only latency and errors, never prediction distributions",
      "Untracked prompt changes in an LLM app",
    ],
    cheatsheet: [
      "Version: data + code + model + prompt",
      "Rollout: shadow → canary → progressive → full, with auto-rollback",
      "Monitor: input drift, prediction drift, delayed label accuracy, cost",
      "Serve LLMs with batching + KV cache (vLLM); quantise to fit the GPU",
    ],
    interview: [
      {
        q: "How do you detect that a deployed model is degrading before labels arrive?",
        a: "Watch proxy signals: input feature drift (PSI/KL per feature), prediction distribution shift, confidence calibration changes, and business-metric deltas in a holdout. Labels arrive later and confirm; proxies alert first.",
      },
      {
        q: "Design a deployment pipeline for a model that must never regress.",
        a: "Automated eval gate against a frozen benchmark plus slice metrics, shadow traffic to compare against the incumbent on live data, canary at 1–5% with guardrail metrics and auto-rollback, then progressive rollout. Every artefact versioned so rollback is a pointer change.",
      },
    ],
    projects: ["Full MLOps pipeline with drift monitoring and auto-rollback", "LLM gateway with per-tenant cost limits and prompt versioning"],
    tips: ["Talk about rollback before rollout — reliability first reads as senior."],
    resources: {
      papers: [{ title: "Hidden Technical Debt in Machine Learning Systems", url: "https://papers.nips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html" }],
      repos: [{ title: "mlflow/mlflow", url: "https://github.com/mlflow/mlflow" }, { title: "bentoml/BentoML", url: "https://github.com/bentoml/BentoML" }],
      videos: [{ title: "MLOps principles", url: "https://www.youtube.com/watch?v=06-AZXmwHjo" }],
      books: [{ title: "Designing Machine Learning Systems — Chip Huyen", url: "https://huyenchip.com/books/" }],
    },
    simulators: ["gradient"],
    companies: ["Amazon", "Microsoft", "Google"],
  },
  {
    slug: "mathematics-for-ai",
    title: "Mathematics for AI",
    category: "Mathematics",
    level: "Foundation",
    minutes: 40,
    tagline: "Calculus, optimisation and the language of gradients.",
    intro:
      "The mathematics you actually need is narrow and deep: multivariate calculus for gradients, linear algebra for transformations, probability for uncertainty and convex optimisation intuition for training dynamics. Interviewers test whether you can differentiate a loss by hand and reason about curvature.",
    visual: "A loss surface with contour lines; the gradient points uphill, so the optimiser steps against it, curving through valleys.",
    pipeline: ["Function", "Gradient", "Step", "Curvature", "Convergence"],
    math: [
      { label: "Gradient descent", formula: "θ ← θ − η ∇J(θ)", note: "η too large diverges, too small crawls." },
      { label: "Jacobian & Hessian", formula: "J = ∂f/∂x , H = ∂²J/∂θ²", note: "Hessian eigenvalues describe curvature and conditioning." },
      { label: "Taylor expansion", formula: "J(θ+Δ) ≈ J(θ) + ∇Jᵀ Δ + ½ΔᵀHΔ", note: "The basis of second-order methods." },
    ],
    applications: ["Deriving custom loss gradients", "Diagnosing ill-conditioned optimisation", "Designing learning-rate schedules"],
    advantages: ["Explains why training works or fails", "Transfers across every model family", "Required for research roles"],
    disadvantages: ["Steep learning curve", "Rarely needed explicitly in day-to-day product work"],
    mistakes: ["Confusing the gradient with the derivative direction of steepest descent sign", "Forgetting the chain rule through normalisation layers"],
    cheatsheet: ["∇(xᵀAx) = (A + Aᵀ)x", "∂/∂x ‖x‖² = 2x", "Condition number κ = λ_max/λ_min drives convergence speed", "Momentum ≈ heavy ball damping oscillation in narrow valleys"],
    interview: [
      {
        q: "Why does momentum help optimisation?",
        a: "In ill-conditioned valleys plain SGD oscillates across the steep direction and crawls along the shallow one. Momentum accumulates a velocity that cancels oscillation and accelerates the consistent direction, effectively improving the condition number.",
      },
    ],
    projects: ["Interactive gradient descent visualiser over configurable loss surfaces", "Compare SGD, momentum and Adam trajectories"],
    tips: ["Practise differentiating softmax + cross-entropy by hand until it is automatic."],
    resources: {
      papers: [{ title: "Adam: A Method for Stochastic Optimization", url: "https://arxiv.org/abs/1412.6980" }],
      repos: [{ title: "mml-book/mml-book.github.io", url: "https://github.com/mml-book/mml-book.github.io" }],
      videos: [{ title: "3Blue1Brown — Essence of Calculus", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr" }],
      books: [{ title: "Mathematics for Machine Learning", url: "https://mml-book.github.io/" }],
    },
    simulators: ["gradient"],
    companies: ["Google", "OpenAI", "NVIDIA"],
  },
  {
    slug: "linear-algebra",
    title: "Linear Algebra",
    category: "Mathematics",
    level: "Foundation",
    minutes: 35,
    tagline: "Every layer is a matrix multiply.",
    intro:
      "Linear algebra is the substrate of deep learning: data are tensors, layers are linear maps, attention is a product of three matrices. Eigen and singular value decompositions explain conditioning, PCA, and why low-rank adaptation like LoRA works at all.",
    visual: "A matrix as a transformation stretching and rotating a grid; singular values are the stretch factors along principal axes.",
    pipeline: ["Vector", "Matrix transform", "Decomposition", "Rank / subspace", "Reconstruction"],
    math: [
      { label: "SVD", formula: "A = UΣVᵀ", note: "Best rank-r approximation = keep the top r singular values." },
      { label: "Eigen", formula: "Av = λv", note: "Directions preserved by the transformation." },
      { label: "Matmul cost", formula: "(m×k)·(k×n) → O(mkn)", note: "Dominates transformer FLOPs." },
    ],
    applications: ["PCA and dimensionality reduction", "Low-rank adapters (LoRA)", "Graph spectral methods", "Efficient batched compute on GPUs"],
    advantages: ["Explains model capacity and compression", "Directly maps to GPU performance reasoning"],
    disadvantages: ["Abstract without geometric intuition", "Numerical stability pitfalls"],
    mistakes: ["Mismatched dimensions from silent broadcasting", "Assuming eigendecomposition exists for non-square matrices (use SVD)"],
    cheatsheet: ["rank(A) = number of non-zero singular values", "Orthogonal matrices preserve norms", "PCA = SVD of the centred data matrix", "Frobenius norm ‖A‖_F² = Σσ_i²"],
    interview: [
      {
        q: "Why is SVD relevant to LoRA?",
        a: "The Eckart–Young theorem says the best rank-r approximation of a matrix comes from its top r singular values. Fine-tuning deltas are empirically low-rank, so representing ΔW as B·A with small r captures most of the useful update at a fraction of the parameters.",
      },
    ],
    projects: ["Image compression with truncated SVD and a rank slider", "PCA visualiser over high-dimensional embeddings"],
    tips: ["Explain matrices as transformations, not as tables of numbers."],
    resources: {
      papers: [{ title: "The Eckart–Young theorem (overview)", url: "https://en.wikipedia.org/wiki/Low-rank_approximation" }],
      repos: [{ title: "numpy/numpy", url: "https://github.com/numpy/numpy" }],
      videos: [{ title: "3Blue1Brown — Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" }],
      books: [{ title: "Introduction to Linear Algebra — Strang", url: "https://math.mit.edu/~gs/linearalgebra/" }],
    },
    simulators: ["embedding"],
    companies: ["NVIDIA", "Google"],
  },
  {
    slug: "probability-statistics",
    title: "Probability & Statistics",
    category: "Mathematics",
    level: "Foundation",
    minutes: 40,
    tagline: "Reasoning under uncertainty — and not fooling yourself.",
    intro:
      "Probability gives models a language for uncertainty; statistics tells you whether an observed improvement is real. Expect Bayes rule derivations, distribution properties, maximum likelihood, and experiment-design questions about A/B tests and p-values in almost every AI interview.",
    visual: "A prior distribution reshaped by evidence into a posterior — the whole of Bayesian inference in one picture.",
    pipeline: ["Prior", "Likelihood", "Evidence", "Posterior", "Decision"],
    math: [
      { label: "Bayes", formula: "P(A|B) = P(B|A)P(A) / P(B)", note: "The single most-asked formula." },
      { label: "MLE", formula: "θ̂ = argmax_θ Σ log p(x_i | θ)", note: "Cross-entropy loss is negative log-likelihood." },
      { label: "CLT", formula: "x̄ ≈ N(μ, σ²/n)", note: "Why sample means are normal and errors shrink as 1/√n." },
    ],
    applications: ["A/B testing and experiment design", "Calibration of classifier probabilities", "Bayesian hyperparameter search", "Anomaly detection thresholds"],
    advantages: ["Quantifies confidence, not just point predictions", "Foundation for principled decisions"],
    disadvantages: ["Easy to misuse (p-hacking, multiple comparisons)", "Bayesian methods can be computationally heavy"],
    mistakes: ["Interpreting a p-value as the probability the hypothesis is true", "Peeking at A/B tests and stopping early", "Ignoring base rates in medical-test style questions"],
    cheatsheet: [
      "Type I = false positive (α), Type II = false negative (β)",
      "Power = 1 − β; sample size scales with 1/effect²",
      "Bonferroni or FDR when running many comparisons",
      "Calibration: Brier score and reliability diagrams",
    ],
    interview: [
      {
        q: "A test is 99% accurate for a disease with 0.1% prevalence. Patient tests positive — probability they are sick?",
        a: "P = (0.99·0.001) / (0.99·0.001 + 0.01·0.999) ≈ 9%. Base rates dominate: with rare conditions, most positives are false positives.",
      },
      {
        q: "Why is cross-entropy the natural loss for classification?",
        a: "Minimising cross-entropy is exactly maximising the log-likelihood of the data under a categorical model, and its gradient with softmax simplifies to (p − y), giving well-behaved updates.",
      },
    ],
    mcqs: [
      {
        q: "Stopping an A/B test as soon as p < 0.05 inflates…",
        options: ["Statistical power", "Type I error rate", "Effect size", "Sample variance"],
        answer: 1,
        explanation: "Repeated peeking multiplies the chance of a false positive; use sequential tests or fixed horizons.",
      },
    ],
    projects: ["A/B test calculator with power analysis", "Model calibration dashboard with reliability curves"],
    tips: ["Practise the base-rate question out loud — it is asked constantly."],
    resources: {
      papers: [{ title: "The ASA Statement on p-Values", url: "https://www.tandfonline.com/doi/full/10.1080/00031305.2016.1154108" }],
      repos: [{ title: "scipy/scipy", url: "https://github.com/scipy/scipy" }],
      videos: [{ title: "StatQuest — Statistics Fundamentals", url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9" }],
      books: [{ title: "Think Stats", url: "https://greenteapress.com/wp/think-stats-2e/" }],
    },
    simulators: ["gradient"],
    companies: ["Meta", "Amazon", "Microsoft"],
  },
  {
    slug: "python-for-ai",
    title: "Python for AI",
    category: "Programming",
    level: "Foundation",
    minutes: 35,
    tagline: "NumPy, PyTorch and the performance habits that matter.",
    intro:
      "Productive AI engineering in Python is mostly about vectorisation, memory layout and avoiding accidental Python-level loops. Add typing, dataclasses and clean data-pipeline abstractions, and you have the toolkit that separates a research script from a maintainable system.",
    visual: "A Python loop crawling element by element versus a single vectorised NumPy call handing the work to optimised C/CUDA kernels.",
    pipeline: ["Load", "Vectorise", "Batch", "Profile", "Optimise"],
    applications: ["Data preprocessing pipelines", "Model training scripts", "Inference services", "Research prototyping"],
    advantages: ["Enormous ecosystem", "Fast iteration", "C/CUDA speed through NumPy and PyTorch"],
    disadvantages: ["Slow interpreter for tight loops", "GIL limits CPU-bound threading", "Dependency management pain"],
    mistakes: ["Python loops over arrays instead of vectorised ops", "Mutable default arguments", "Copying tensors between CPU and GPU inside the training loop"],
    cheatsheet: [
      "Broadcasting: align trailing dimensions, size 1 stretches",
      "Use generators for large data; avoid materialising lists",
      "torch.no_grad() for inference; pin_memory + num_workers for loaders",
      "Profile before optimising: cProfile, torch.profiler",
    ],
    interview: [
      {
        q: "How does NumPy broadcasting work?",
        a: "Shapes are compared from the trailing dimension: they must be equal or one of them must be 1, which is then stretched without copying. It lets you write (n,1) + (1,m) → (n,m) with no explicit loops or memory blow-up.",
      },
    ],
    coding: [
      {
        title: "Vectorise a pairwise distance computation",
        language: "python",
        prompt: "Replace the double loop with a broadcasting one-liner.",
        solution: `# slow\n# D = [[np.linalg.norm(a-b) for b in B] for a in A]\n\n# fast\nD = np.sqrt(((A[:, None, :] - B[None, :, :]) ** 2).sum(-1))`,
      },
    ],
    projects: ["Benchmark loop vs vectorised vs numba implementations", "Build a typed, testable data pipeline package"],
    tips: ["Mention profiling before optimisation — guessing is a junior habit."],
    resources: {
      repos: [{ title: "numpy/numpy", url: "https://github.com/numpy/numpy" }, { title: "pytorch/pytorch", url: "https://github.com/pytorch/pytorch" }],
      videos: [{ title: "NumPy fundamentals", url: "https://www.youtube.com/watch?v=GB9ByFAIAH4" }],
      books: [{ title: "Python Data Science Handbook", url: "https://jakevdp.github.io/PythonDataScienceHandbook/" }],
      docs: [{ title: "NumPy documentation", url: "https://numpy.org/doc/stable/" }],
    },
    simulators: ["ann"],
    companies: ["Amazon", "Microsoft"],
  },
  {
    slug: "data-structures-algorithms",
    title: "Data Structures & Algorithms",
    category: "Programming",
    level: "Foundation",
    minutes: 50,
    tagline: "The coding round is still a coding round.",
    intro:
      "AI roles at big tech still include a standard algorithms interview. The high-yield set is narrow: hash maps, two pointers, sliding window, heaps, binary search on the answer, graphs (BFS/DFS/topological sort), and dynamic programming. Complexity analysis must be automatic.",
    visual: "A graph traversal frontier expanding level by level (BFS) versus diving deep along one branch (DFS).",
    pipeline: ["Clarify", "Examples", "Brute force", "Optimise", "Code", "Test", "Complexity"],
    math: [{ label: "Master theorem", formula: "T(n) = aT(n/b) + f(n)", note: "Gives the complexity of divide-and-conquer recurrences." }],
    applications: ["Efficient data pipelines", "Nearest-neighbour and graph algorithms in ML systems", "Interview coding rounds"],
    advantages: ["Transferable across every engineering role", "Directly improves system performance"],
    disadvantages: ["Time-consuming to prepare", "Sometimes disconnected from day-to-day AI work"],
    mistakes: ["Coding before clarifying constraints", "Off-by-one errors in binary search", "Ignoring the recursion stack in space complexity"],
    cheatsheet: [
      "Sorted array or monotone predicate → binary search",
      "Top-k → heap of size k, O(n log k)",
      "Shortest path unweighted → BFS; weighted non-negative → Dijkstra",
      "Overlapping subproblems + optimal substructure → DP",
    ],
    interview: [
      {
        q: "How do you recognise a dynamic programming problem?",
        a: "The problem asks for an optimum or a count, the naive recursion recomputes the same states, and the state space is small enough to memoise. Define the state, the transition and the base case before writing code.",
      },
    ],
    coding: [
      {
        title: "Top-K frequent elements",
        language: "python",
        prompt: "Return the k most frequent elements in O(n log k).",
        solution: `import heapq\nfrom collections import Counter\n\ndef top_k(nums, k):\n    counts = Counter(nums)\n    return [v for v, _ in heapq.nlargest(k, counts.items(), key=lambda kv: kv[1])]`,
      },
      {
        title: "Course schedule (topological sort)",
        language: "python",
        prompt: "Detect whether a course dependency graph has a valid ordering.",
        solution: `from collections import defaultdict, deque\n\ndef can_finish(n, prereqs):\n    g, indeg = defaultdict(list), [0]*n\n    for a, b in prereqs:\n        g[b].append(a); indeg[a] += 1\n    q = deque(i for i in range(n) if indeg[i] == 0)\n    seen = 0\n    while q:\n        u = q.popleft(); seen += 1\n        for v in g[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    return seen == n`,
      },
    ],
    projects: ["Algorithm visualiser for sorting and graph traversal", "Spaced-repetition tracker for DSA patterns"],
    tips: ["Narrate your approach before typing; interviewers score communication.", "State time and space complexity unprompted."],
    resources: {
      repos: [{ title: "TheAlgorithms/Python", url: "https://github.com/TheAlgorithms/Python" }],
      videos: [{ title: "NeetCode roadmap", url: "https://www.youtube.com/c/NeetCode" }],
      books: [{ title: "Introduction to Algorithms (CLRS)", url: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/" }],
      docs: [{ title: "NeetCode 150", url: "https://neetcode.io/practice" }],
    },
    simulators: ["graph"],
    companies: ["Google", "Meta", "Amazon", "Microsoft"],
  },
];

export const TOPIC_MAP = new Map(TOPICS.map((t) => [t.slug, t]));

export function topicsByCategory(category: Category) {
  return TOPICS.filter((t) => t.category === category);
}

export function relatedTopics(topic: Topic, count = 3) {
  return TOPICS.filter((t) => t.slug !== topic.slug && t.category === topic.category)
    .concat(TOPICS.filter((t) => t.slug !== topic.slug && t.category !== topic.category))
    .slice(0, count);
}