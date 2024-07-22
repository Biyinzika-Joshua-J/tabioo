'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Input } from '../ui/input';

interface Props {
  text: string;
  type: string;
  placeholder: string;
  children: any;
  props?: any;
  textStyles: string;
  childRef: any;
  saveFunc: any;
}

const InlineEditableInput = ({
  text,
  type,
  placeholder,
  children,
  childRef,
  saveFunc,
  textStyles,
  ...props
}: Props) => {
  const [isEditing, setEditing] = useState(false);

  useEffect(() => {
    if (childRef && childRef.current && isEditing === true) {
      childRef.current.focus();
    }
  }, [isEditing, childRef]);

  // @ts-ignore
  const handleKeyDown = (event, type) => {
    const { key } = event;
    if (key === 'Enter') {
      setEditing(false);
      saveFunc(text);
    }
  };

  return (
    <div {...props}>
      {isEditing ? (
        <div
          onBlur={() => {
            setEditing(false);
            saveFunc(text);
          }}
          onKeyDown={(e) => handleKeyDown(e, type)}
        >
          {children}
        </div>
      ) : (
        <div onClick={() => setEditing(true)}>
          <span className={`${textStyles != '' ? textStyles : ''}`}>
            {text || placeholder || 'Editable content'}
          </span>
        </div>
      )}
    </div>
  );
};

const Editable = ({
  initialText,
  saveFunc,
  textStyles,
  inputStyles
}: {
  initialText: string;
  textStyles?: string;
  saveFunc: any;
  inputStyles?: string;
}) => {
  const [text, setText] = useState(initialText);
  const inputRef = useRef(null);
  return (
    <InlineEditableInput
      text={text}
      placeholder="Edit"
      type="input"
      saveFunc={saveFunc}
      childRef={inputRef}
      textStyles={textStyles ? textStyles : ''}
    >
      <Input
        ref={inputRef}
        type="text"
        name="text"
        placeholder="Edit"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ paddingTop: '0px', paddingBottom: '0px' }}
        className={`font-bold w-[100px] h-auto  ${inputStyles} outline-none no-focus px-0 !pt-0 border-[0px] border-transparent transition duration-150 `}
      />
    </InlineEditableInput>
  );
};

export default Editable;
