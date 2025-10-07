import { useContext } from 'react';
import StatusContext from '@store/StatusContext';
import { StatusValues } from '@interfaces/Status';


const TextBox = () => {

  const { status, setStatus } = useContext(StatusContext);

  const start = () => {
    if (status !== StatusValues.RUNNING)
      setStatus(StatusValues.RUNNING);
  }

  return (
    <div className="mt-10 box-container">
      <textarea className="block w-[90%] mx-auto bg-white h-60 border-primary border-[1px]" onKeyDown={start}></textarea>
    </div>
  )
}

export default TextBox;