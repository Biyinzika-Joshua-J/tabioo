import React from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { docco, atomOneDarkReasonable } from 'react-syntax-highlighter/dist/esm/styles/hljs';

const SQLCodePane = () => {
  const codeString = `CREATE TABLE Posts (
  posts_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  plan VARCHAR(50),
  status VARCHAR(50),
  created_at DATETIME,
  PRIMARY KEY (posts_id)
);

CREATE TABLE Comments (
  comments_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  plan VARCHAR(50),
  status VARCHAR(50),
  created_at DATETIME,
  PRIMARY KEY (comments_id)
);

CREATE TABLE Users (
  id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  plan VARCHAR(50),
  status VARCHAR(50),
  created_at DATETIME,
  PRIMARY KEY (id)
);
`;
  return (
    <div className="w-full h-[100%]  overflow-y-auto  px-2 vertical-scrollbar">
      <SyntaxHighlighter
        language="sql"
        style={atomOneDarkReasonable}
        showLineNumbers
        customStyle={{ maxHeight: '100%', overflow: 'auto' }}
      >
        {codeString}
      </SyntaxHighlighter>
    </div>
  );
};

export default SQLCodePane;
