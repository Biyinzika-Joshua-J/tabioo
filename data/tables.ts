import { MarkerType } from 'reactflow';

const initialNodes = [
  {
    id: '1',
    position: { x: 10, y: 10 },
    data: {
      id: '1',
      name: 'Posts',
      rows: [
        { field: 'posts_id', type: 'bigint' },
        { field: 'user_id', type: 'bigint' },
        { field: 'plan', type: 'varchar(50)' },
        { field: 'status', type: 'varchar(50)' },
        { field: 'created_at', type: 'datetime' }
      ]
    },
    type: 'table'
  },
  {
    id: '2',
    position: { x: 400, y: 100 },
    data: {
      id: '2',
      name: 'Comments',
      rows: [
        { field: 'comments_id', type: 'bigint' },
        { field: 'user_id', type: 'bigint' },
        { field: 'plan', type: 'varchar(50)' },
        { field: 'status', type: 'varchar(50)' },
        { field: 'created_at', type: 'datetime' }
      ]
    },
    type: 'table'
  },
  {
    id: '3',
    position: { x: 850, y: 200 },
    data: {
      id: '3',
      name: 'Users',
      rows: [
        { field: 'id', type: 'bigint' },
        { field: 'user_id', type: 'bigint' },
        { field: 'plan', type: 'varchar(50)' },
        { field: 'status', type: 'varchar(50)' },
        { field: 'created_at', type: 'datetime' }
      ]
    },
    type: 'table'
  }
];

const initialEdges = [
  {
    id: 'e1-2',
    source: '1',
    sourceHandle: 'posts_id-0-1',
    target: '2',
    targetHandle: 'plan-varchar(50)-2-2',
    type: 'smoothstep'
  },
  {
    id: 'e1-3',
    source: '3',
    target: '1',
    type: 'smoothstep'
  },
  {
    id: 'e1-4',
    source: '3',
    target: '2',
    type: 'smoothstep'
  }
];

export const tablesData = {
  initialNodes,
  initialEdges
};
