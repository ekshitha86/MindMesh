import { TOPICS, type Topic } from "./topics";

export interface SubTopic {
  id: string;
  title: string;
  slug: string; // URL route slug
  badge?: string;
}

export interface LearningCategory {
  id: string;
  name: string;
  iconName: string;
  topics: SubTopic[];
}

// Hierarchical learning tree matching prompt specification precisely
export const LEARNING_CATEGORIES: LearningCategory[] = [
  {
    id: "foundations",
    name: "Foundations",
    iconName: "Brain",
    topics: [
      { id: "ai", title: "Artificial Intelligence", slug: "artificial-intelligence" },
      { id: "ml", title: "Machine Learning", slug: "machine-learning" },
      { id: "dl", title: "Deep Learning", slug: "deep-learning" },
    ],
  },
  {
    id: "neural-networks",
    name: "Neural Networks",
    iconName: "Network",
    topics: [
      { id: "ann", title: "ANN", slug: "neural-networks" },
      { id: "cnn", title: "CNN", slug: "cnn" },
      { id: "rnn", title: "RNN", slug: "rnn-lstm-gru" },
      { id: "lstm", title: "LSTM", slug: "rnn-lstm-gru" },
      { id: "gru", title: "GRU", slug: "rnn-lstm-gru" },
    ],
  },
  {
    id: "transformers",
    name: "Transformers",
    iconName: "Zap",
    topics: [
      { id: "attention", title: "Attention", slug: "attention" },
      { id: "self-attention", title: "Self Attention", slug: "attention" },
      { id: "multi-head-attention", title: "Multi Head Attention", slug: "attention" },
      { id: "positional-encoding", title: "Positional Encoding", slug: "positional-encoding" },
      { id: "encoder", title: "Encoder", slug: "transformers" },
      { id: "decoder", title: "Decoder", slug: "transformers" },
      { id: "bert", title: "BERT", slug: "bert" },
      { id: "gpt", title: "GPT", slug: "gpt-llms" },
    ],
  },
  {
    id: "llm",
    name: "LLM",
    iconName: "MessageSquare",
    topics: [
      { id: "prompt-engineering", title: "Prompt Engineering", slug: "prompt-engineering" },
      { id: "rlhf", title: "RLHF", slug: "rlhf" },
      { id: "lora", title: "LoRA", slug: "fine-tuning" },
      { id: "fine-tuning", title: "Fine Tuning", slug: "fine-tuning" },
      { id: "embeddings", title: "Embeddings", slug: "embeddings" },
    ],
  },
  {
    id: "retrieval",
    name: "Retrieval",
    iconName: "Database",
    topics: [
      { id: "vector-database", title: "Vector Database", slug: "vector-databases" },
      { id: "rag", title: "RAG", slug: "rag" },
      { id: "semantic-search", title: "Semantic Search", slug: "vector-databases" },
    ],
  },
  {
    id: "agents",
    name: "Agents",
    iconName: "Bot",
    topics: [
      { id: "agent-ai", title: "Agent AI", slug: "ai-agents" },
      { id: "crewai", title: "CrewAI", slug: "agent-frameworks" },
      { id: "langgraph", title: "LangGraph", slug: "agent-frameworks" },
      { id: "langchain", title: "LangChain", slug: "agent-frameworks" },
      { id: "mcp", title: "MCP", slug: "mcp" },
    ],
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    iconName: "FlaskConical",
    topics: [
      { id: "gan", title: "GAN", slug: "gans" },
      { id: "diffusion-models", title: "Diffusion Models", slug: "diffusion-models" },
    ],
  },
  {
    id: "computer-vision",
    name: "Computer Vision",
    iconName: "Eye",
    topics: [
      { id: "image-classification", title: "Image Classification", slug: "computer-vision" },
      { id: "object-detection", title: "Object Detection", slug: "computer-vision" },
    ],
  },
  {
    id: "nlp",
    name: "NLP",
    iconName: "MessageCircle",
    topics: [
      { id: "nlp-main", title: "Natural Language Processing", slug: "nlp" },
    ],
  },
  {
    id: "mlops",
    name: "MLOps",
    iconName: "Activity",
    topics: [
      { id: "mlops-main", title: "MLOps", slug: "mlops" },
    ],
  },
  {
    id: "mathematics",
    name: "Mathematics",
    iconName: "Sigma",
    topics: [
      { id: "linear-algebra", title: "Linear Algebra", slug: "linear-algebra" },
      { id: "probability", title: "Probability & Statistics", slug: "probability-statistics" },
    ],
  },
  {
    id: "programming",
    name: "Programming",
    iconName: "Code",
    topics: [
      { id: "python", title: "Python for AI", slug: "python-for-ai" },
      { id: "dsa", title: "Data Structures & Algorithms", slug: "data-structures-algorithms" },
    ],
  },
];

// Helper to calculate total topics count across categories
export const TOTAL_TREE_TOPICS_COUNT = LEARNING_CATEGORIES.reduce(
  (acc, cat) => acc + cat.topics.length,
  0
);

// Map of slug -> topic title for easy lookups
export const TOPIC_SLUG_TITLE_MAP: Record<string, string> = {};
LEARNING_CATEGORIES.forEach((cat) => {
  cat.topics.forEach((t) => {
    TOPIC_SLUG_TITLE_MAP[t.slug] = t.title;
  });
});
// Fill in remaining topics from TOPICS dataset
TOPICS.forEach((t: Topic) => {
  if (!TOPIC_SLUG_TITLE_MAP[t.slug]) {
    TOPIC_SLUG_TITLE_MAP[t.slug] = t.title;
  }
});
