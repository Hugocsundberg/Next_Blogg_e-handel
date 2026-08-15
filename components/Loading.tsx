import { SquareLoader } from "react-spinners";
import { FlexCenterCenter } from "./GlobalElements";

const Loading = () => {
  return (
    <FlexCenterCenter $height="100vh">
      <SquareLoader />
    </FlexCenterCenter>
  );
};

export default Loading;
