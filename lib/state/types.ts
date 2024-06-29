export type TableI = {
  id: number;
  position: { x: number; y: number };
  data: {
    name: string;
    rows: { field: string; type: string }[];
  };
  type: string;
};

export type ProviderState = {
  user: {
    id: number;
    email: string;
    name: string;
  };
};
