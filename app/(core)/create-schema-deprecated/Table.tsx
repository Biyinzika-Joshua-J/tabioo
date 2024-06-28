import { Group, Rect, Line, Text } from "react-konva";

const Table = ({table, x, y}:{table:any, x:number, y:number}) => {

    const cellWidth = 100;
    const cellHeight = 30;
    const headerHeight = 40;

    return (
      <Group x={x} y={y} draggable>
        <Group>
          <Rect
            x={0}
            y={0}
            width={cellWidth * 2}
            height={headerHeight}
            fill="#ddd"
          />
          <Text
            x={0}
            y={0}
            width={cellWidth * 2}
            height={headerHeight}
            align="center"
            verticalAlign="middle"
            text={table.name.toUpperCase()}
            fontSize={16}
            fontStyle="bold"
            padding={5}
          />
        </Group>
        <Group y={headerHeight}>
          <Rect
            x={0}
            y={0}
            width={cellWidth}
            height={cellHeight}
            fill="#ccc"
          />
          <Text
            x={0}
            y={0}
            width={cellWidth}
            height={cellHeight}
            align="center"
            verticalAlign="middle"
            text="Field"
            fontSize={14}
            fontStyle="bold"
          />
          <Rect
            x={cellWidth}
            y={0}
            width={cellWidth}
            height={cellHeight}
            fill="#ccc"
          />
          <Text
            x={cellWidth}
            y={0}
            width={cellWidth}
            height={cellHeight}
            align="center"
            verticalAlign="middle"
            text="Type"
            fontSize={14}
            fontStyle="bold"
          />
          {table.data.map((item:any, index:any) => (
            <Group key={index}>
              <Rect
                x={0}
                y={(index + 1) * cellHeight}
                width={cellWidth}
                height={cellHeight}
                stroke="#ddd"
                fill="#fff"
              />
              <Rect
                x={cellWidth}
                y={(index + 1) * cellHeight}
                width={cellWidth}
                height={cellHeight}
                stroke="#ddd"
                fill="#fff"
              />
              <Text
                x={0}
                y={(index + 1) * cellHeight}
                width={cellWidth}
                height={cellHeight}
                align="left"
                verticalAlign="middle"
                text={item.field}
                fontSize={14}
                padding={10}
              />
              <Text
                x={cellWidth}
                y={(index + 1) * cellHeight}
                width={cellWidth}
                height={cellHeight}
                align="left"
                verticalAlign="middle"
                text={item.type}
                fontSize={14}
                padding={10}
              />
            </Group>
          ))}
        </Group>
        {/* Border Lines */}
        <Line points={[0, 0, cellWidth * 2, 0]} stroke="#000" />
        <Line points={[0, 0, 0, headerHeight + cellHeight * (table.data.length + 1)]} stroke="#000" />
        <Line points={[cellWidth, headerHeight, cellWidth, headerHeight + cellHeight * (table.data.length + 1)]} stroke="#000" />
        <Line points={[cellWidth * 2, 0, cellWidth * 2, headerHeight + cellHeight * (table.data.length + 1)]} stroke="#000" />
        <Line points={[0, headerHeight, cellWidth * 2, headerHeight]} stroke="#000" />
        <Line points={[0, headerHeight + cellHeight * (table.data.length + 1), cellWidth * 2, headerHeight + cellHeight * (table.data.length + 1)]} stroke="#000" />
      </Group>
    );
}

export default Table