"use client"
import React, {useState, useRef, useEffect, useCallback} from 'react'
import Konva from 'konva';
import { KonvaEventObject } from 'konva/lib/Node';
import { Stage, Star, Text, Layer,Group, Rect, Circle, RegularPolygon, Shape, Line } from 'react-konva';

import Image from 'next/image';

import { tablesData } from '@/data/tables';
import Table from './Table';
import Toolbar from './Toolbar';



import 'reactflow/dist/style.css';

const WIDTH = 50;
const HEIGHT = 50;

const grid = [["#fff", "#fff"], ["#fff", "#fff"]];



const CreateSchemaPage = () => {

  const [stageScale, setStageScale] = useState(1);
  const [stageX, setStageX] = useState(0);
  const [stageY, setStageY] = useState(0);
  const [gridComponents, setGridComponents] = useState([]);
  const [stagePos, setStagePos] = useState({ x: 0, y: 0 });

 

  const handleWheel = (e:any) => {
    e.evt.preventDefault();

    const scaleBy = 1.02;
    const newScale = e.evt.deltaY > 0 ? stageScale / scaleBy : stageScale * scaleBy;

    setStageScale(newScale);

    // Adjust stage position to zoom towards the mouse pointer
    const stage = e.target.getStage();
    const pointerPos = stage.getPointerPosition();
    const mousePointTo = {
      x: pointerPos.x / stageScale - stageX / stageScale,
      y: pointerPos.y / stageScale - stageY / stageScale
    };

    const newX = -(mousePointTo.x - pointerPos.x / newScale) * newScale;
    const newY = -(mousePointTo.y - pointerPos.y / newScale) * newScale;

    setStageX(newX);
    setStageY(newY);
    // setStagePos({x:newX, y:newY})
  };


  useEffect(() => {
    const startX = Math.floor((-stagePos.x - window.innerWidth) / WIDTH) * WIDTH;
    const endX = Math.floor((-stagePos.x + window.innerWidth * 2) / WIDTH) * WIDTH;
    const startY = Math.floor((-stagePos.y - window.innerHeight) / HEIGHT) * HEIGHT;
    const endY = Math.floor((-stagePos.y + window.innerHeight * 2) / HEIGHT) * HEIGHT;

    const components = [];
    let i = 0;
    for (let x = startX; x < endX; x += WIDTH) {
      for (let y = startY; y < endY; y += HEIGHT) {
        if (i === 4) {
          i = 0;
        }

        const indexX = Math.abs(x / WIDTH) % grid.length;
        const indexY = Math.abs(y / HEIGHT) % grid[0].length;

        components.push(
          <Rect
            x={x}
            y={y}
            width={WIDTH}
            height={HEIGHT}
            fill={grid[indexX][indexY]}
            stroke="#ddd"
            strokeWidth={1}
            key={`${i}-${x}-${y}`}
          />
        );

        i++;
      }
    }
    // @ts-ignore
    setGridComponents(components);

    console.log(components.length)

    console.log(window.innerWidth, `Stage Pos x: ${stagePos.x}, Stage Pos y: ${stagePos.y}`)
  }, [stagePos.x, stagePos.y]);



  return (
    <div className='relative'>
      <Toolbar/>

      <Stage 
         x={stagePos.x}
         y={stagePos.y}
         
         onWheel={handleWheel}
         scaleX={stageScale}
         scaleY={stageScale}
         width={window.innerWidth}
         height={window.innerHeight}
         draggable
         onDragEnd={e => {
           setStagePos(e.currentTarget.position());
         }}
      >
         <Layer>{gridComponents}</Layer>

         <Layer>
         
          {tablesData.map((table, index) => (
            <div key={index} id={`${table.id}`}><Table  table={table} x={250 * index} y={50 * index} /></div>
          ))}

         </Layer>

         <Layer>
        
         </Layer>
      </Stage>
     
    </div>
  )
}

export default CreateSchemaPage