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
      hasSourceHandle: boolean;
      hasTargetHandle: boolean;
      rowNumber: number;
    }[];
  };
  type: string;
};

type stringNull = string;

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
  shared: {
    shared: boolean | null;
    canEdit: boolean | null;
  };
};
