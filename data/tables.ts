import { MarkerType } from 'reactflow';

const initialNodes = [
  {
    id: '1',
    position: { x: 10, y: 10 },
    data: {
      id: '1',
      name: 'Posts',
      rows: [
        {
          field: 'posts_id',
          type: 'bigint',
          rowId: 'IrYF7sza',
          sourceId: 'source-28vI2kOn',
          targetId: 'target-jJseQWCi'
        },
        {
          field: 'user_id',
          type: 'bigint',
          rowId: 'V1mfKD4j',
          sourceId: 'source-9jUIklYn',
          targetId: 'target-rf0ts2s2'
        },
        {
          field: 'plan',
          type: 'varchar(50)',
          rowId: '9Vp5AaZb',
          sourceId: 'source-y1kNuq07-un',
          targetId: 'target-ZaH3rn3n'
        },
        {
          field: 'status',
          type: 'varchar(50)',
          rowId: 'GYhvrChn',
          sourceId: 'source-MIE5xSU2',
          targetId: 'target-ZRb63zDj'
        },
        {
          field: 'created_at',
          type: 'datetime',
          rowId: 'U1acKZuw',
          sourceId: 'source-zyXCZsuw',
          targetId: 'target-rtHpriaq'
        }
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
        {
          field: 'comments_id',
          type: 'bigint',
          rowId: 'x1OdVWGp',
          sourceId: 'source-7EI3nWLm',
          targetId: 'target-iIIYyFn1'
        },
        {
          field: 'user_id',
          type: 'bigint',
          rowId: 'EYX3LcXJ',
          sourceId: 'source-iFIiVaUv',
          targetId: 'target-IHAa4c88'
        },
        {
          field: 'plan',
          type: 'varchar(50)',
          rowId: 'meKYo0bU',
          sourceId: 'source-FK1vqpwN',
          targetId: 'target-AS1pUtAu'
        },
        {
          field: 'status',
          type: 'varchar(50)',
          rowId: 'koJ8lBvr',
          sourceId: 'source-6xX5OmRl',
          targetId: 'target-wX6VA1H6-un'
        },
        {
          field: 'created_at',
          type: 'datetime',
          rowId: 'ENXPcp9v',
          sourceId: 'source-8UPSTJIF',
          targetId: 'target-N5IO2SwV'
        }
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
        {
          field: 'id',
          type: 'bigint',
          rowId: '4Gvdrmim',
          sourceId: 'source-YxmYFdbP',
          targetId: 'target-5Vub7mAi'
        },
        {
          field: 'user_id',
          type: 'bigint',
          rowId: 'GCWyL7Rv',
          sourceId: 'source-0xH1yEcx',
          targetId: 'target-m1obmrNm'
        },
        {
          field: 'plan',
          type: 'varchar(50)',
          rowId: 'HhwobTme',
          sourceId: 'source-DYjF1eUi',
          targetId: 'target-yCx1Hxap'
        },
        {
          field: 'status',
          type: 'varchar(50)',
          rowId: 'WXlVOdnx',
          sourceId: 'source-4em5Uobp',
          targetId: 'target-BOWOMC1s'
        },
        {
          field: 'created_at',
          type: 'datetime',
          rowId: 'g73Kjzwh',
          sourceId: 'source-OzxgkEkF',
          targetId: 'target-UG3ddZFb'
        }
      ]
    },
    type: 'table'
  }
];

/*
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
*/

const initialEdges: any = [
  {
    id: 'e1-2',
    source: '1',
    sourceHandle: 'source-y1kNuq07-un',
    target: '2',
    targetHandle: 'target-wX6VA1H6-un',
    type: 'smoothstep'
  }
];

export const tablesData = {
  initialNodes,
  initialEdges
};
