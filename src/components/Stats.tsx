import { useState, useEffect, useContext, useRef } from "react";
import { StatusValues } from "@interfaces/Status";
import StatusContext from "@store/StatusContext";
import timeToClock from "@util/timeToClock";

const Stats = () => {

  const { status, setStatus } = useContext(StatusContext);
  const [watch, setWatch] = useState<number>(0);
  const intervalRef = useRef(null);
  

  useEffect(() => {
    if (status === StatusValues.RUNNING) {
      intervalRef.current = setInterval(() => {
          // console.debug('** setInterval');
          setWatch((lastValue: number) => (lastValue + 1));
        }, 10);
    }

    // console.log('Effect status', status);

    return () => {
      clearInterval(intervalRef.current);
    }
  }, [status]);

  // console.debug('Stats render');


  return (
    <div className="my-8 bg-white border-primary/50 border-[1px] rounded-lg w-40 py-3 mx-auto text-lg text-center">
      <span id="watch">{timeToClock(watch)}</span>
    </div>
  )
}

export default Stats;