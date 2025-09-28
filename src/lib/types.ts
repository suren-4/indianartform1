export type Artifact = {
  id: string;
  name: string;
  period: string;
  origin: string;
  imageUrl: string;
  imageHint: string;
  description: string;
  historicalContext: string;
  additionalDetails?: string;
};

export type Period = {
  name: string;
  year: string;
};
