export type TableT = {
  id: string;
  position: { x: number; y: number };
  data: {
    id: string;
    name: string;
    rows: {
      field: string;
      type: string;
      rowId: string;
      sourceId: string;
      targetId: string;
    }[];
  };
  type: string;
};

type stringNull = string | null;

export type EdgeT = {
  id: stringNull;
  source: stringNull;
  target: stringNull;
};

export type EdgeTExtended = {
  id: stringNull;
  source: stringNull;

  sourceHandle: stringNull;

  target: stringNull;
  targetHandle: stringNull;

  type: stringNull;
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
