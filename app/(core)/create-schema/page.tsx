"use client"
import React from 'react'
import { Stage, Star, Text, Layer } from 'react-konva'

const CreateSchemaPage = () => {
  return (
    <div>
      <Stage width={window.innerWidth} height={window.innerHeight}>
        <Layer>
            <Text text='This is a schema maker board!'/>
        </Layer>
      </Stage>
    </div>
  )
}

export default CreateSchemaPage