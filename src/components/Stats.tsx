import { useContext } from "react";
import StatusContext from "@store/StatusContext";

const Stats = () => {

  const statusContext = useContext(StatusContext);

  return (
    <div className="my-8 bg-white border-primary/50 border-[1px] rounded-lg w-40 py-3 mx-auto text-lg text-center">
      00:00:00
    </div>
  )
}

export default Stats;