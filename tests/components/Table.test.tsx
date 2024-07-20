import { render, screen } from '@testing-library/react';
import Table from '@/app/(core)/schema/Table';

const table = {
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
        targetId: 'target-iIIYyFn1',
        hasSourceHandle: false,
        hasTargetHandle: false
      },
      {
        field: 'user_id',
        type: 'bigint',
        rowId: 'EYX3LcXJ',
        sourceId: 'source-iFIiVaUv',
        targetId: 'target-IHAa4c88',
        hasSourceHandle: false,
        hasTargetHandle: false
      },
      {
        field: 'plan',
        type: 'varchar(50)',
        rowId: 'meKYo0bU',
        sourceId: 'source-FK1vqpwN',
        targetId: 'target-AS1pUtAu',
        hasSourceHandle: false,
        hasTargetHandle: false
      },
      {
        field: 'status',
        type: 'varchar(50)',
        rowId: 'koJ8lBvr',
        sourceId: 'source-6xX5OmRl',
        targetId: 'target-wX6VA1H6-un',
        hasSourceHandle: false,
        hasTargetHandle: false
      },
      {
        field: 'created_at',
        type: 'datetime',
        rowId: 'ENXPcp9v',
        sourceId: 'source-8UPSTJIF',
        targetId: 'target-N5IO2SwV',
        hasSourceHandle: false,
        hasTargetHandle: false
      }
    ]
  },
  type: 'table'
};

describe('Table', () => {
  function setUp() {
    render(
      <Table
        data={table.data}
        type={''}
        id={''}
        selected={false}
        zIndex={0}
        isConnectable={false}
        xPos={0}
        yPos={0}
        dragging={false}
      />
    );

    return {};
  }

  it('should render table name', () => {});
});
