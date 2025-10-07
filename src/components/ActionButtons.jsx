import { useContext } from 'react';
import { StatusValues } from '@interfaces/Status';
import StatusContext from '@store/StatusContext';
import Button from '@UI/Button';


const ActionButtons = () => {

  const { status, setStatus } = useContext(StatusContext);

  const stop = () => {
    if (status !== StatusValues.STOPPED)
      setStatus(StatusValues.STOPPED);
  }

  return (
    <div className="flex flex-row gap-x-3 justify-center">
      <Button label="CANCEL" icon="cancel" onClick={stop} />
      <Button label="RESTART" icon="restart" />
    </div>
  )
}

export default ActionButtons;