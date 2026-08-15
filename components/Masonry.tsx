import styled from "styled-components";
import { motion } from "framer-motion";
import { useState, useEffect, ReactNode } from "react";
import { BreakPoints } from "../generalTypes";
import { updateColCount } from "../functions";
import { margin } from "../styles/globalStyleVariables";

const Cols = styled(motion.div)`
  display: flex;
  gap: ${margin}rem;
  margin-left: ${margin}rem;
  margin-right: ${margin}rem;
`;

const Col = styled(motion.div)`
  width: 100%;
`;

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const item = {
  hidden: {
    y: 300,
  },
  show: {
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 50,
      mass: 1,
    },
  },
};

const Masonry = ({
  children,
  breakPoints,
}: {
  children: Array<ReactNode>;
  breakPoints: BreakPoints;
}) => {
  const [colCount, setColCount] = useState(1);

  useEffect(() => {
    const onResize = () => {
      updateColCount(setColCount, breakPoints);
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, [breakPoints]);

  const cols: Array<Array<ReactNode>> = Array.from(
    { length: colCount },
    () => []
  );
  children.forEach((child, i) => {
    cols[i % colCount].push(child);
  });

  return (
    <Cols>
      {cols.map((col, i) => (
        <Col key={i} variants={container} initial="hidden" animate="show">
          {col.map((child, childIndex) => (
            <motion.div variants={item} key={childIndex}>
              {child}
            </motion.div>
          ))}
        </Col>
      ))}
    </Cols>
  );
};

export default Masonry;
