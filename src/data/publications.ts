export type PublicationStatus = 'published' | 'accepted';

export type Publication = {
  title: string;
  /** Full conference name */
  venue: string;
  /** Short name shown on the placeholder cover, e.g. "ICIMCIS 2026" */
  shortVenue: string;
  status: PublicationStatus;
  role: string;
  /** Link to the paper (leave out until it's published) */
  url?: string;
  /** Cover image (leave out to show a placeholder cover) */
  image?: string;
  description: string;
};

export const STATUS_LABEL: Record<PublicationStatus, string> = {
  published: 'Published',
  accepted: 'Accepted · To appear',
};

/** Newest first */
export const publications: Publication[] = [
  {
    title:
      'A Comparative Analysis of Domain-Adaptive Pre-Training Across Transformer Architectures for Sentiment Analysis',
    venue:
      '2026 International Conference on Informatics, Multimedia, Cyber and Information System (ICIMCIS)',
    shortVenue: 'ICIMCIS 2026',
    status: 'accepted',
    role: 'First Author & Presenter',
    description:
      'This research compares how domain-adaptive pre-training (continuing to pre-train a model on in-domain text before fine-tuning) affects sentiment analysis performance across different transformer architectures.',
  },
  {
    title: 'Analyzing Key LinkedIn Profile Factors for Securing Employment with Leading Roles',
    venue: '2025 6th International Conference on Artificial Intelligence and Data Sciences (AiDAS)',
    shortVenue: 'AiDAS 2025',
    status: 'published',
    role: 'First Author & Presenter',
    url: 'https://ieeexplore.ieee.org/document/11213607',
    image: '/publication/publication_img.webp',
    description:
      'This research analyzes which LinkedIn profile factors are most associated with securing high-level employment roles. Utilizing machine learning models and SHAP explainability, we found that recommendations, interests, experiences, and connections were more influential than popularity-based metrics such as follower count. The findings provide practical insights for professionals seeking to optimize their LinkedIn profiles and improve their career visibility.',
  },
];