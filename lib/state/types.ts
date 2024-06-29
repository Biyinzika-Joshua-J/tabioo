export type TableT = {
  id: number;
  position: { x: number; y: number };
  data: {
    name: string;
    rows: { field: string; type: string }[];
  };
  type: string;
};

export type EdgeT = {
  id: string;
  source: string;
  target: string;
};

export type ProviderState = {
  user: {
    id: number;
    email: string;
    name: string;
  };
  tables: TableT[];
  edges: EdgeT[];
};
