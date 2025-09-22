import Button from '@UI/Button';


const ActionButtons = () => {

  return (
    <div className="flex flex-row gap-x-3 justify-center">
      <Button label="CANCEL" icon="cancel" />
      <Button label="RESTART" icon="restart" />
    </div>
  )
}

export default ActionButtons;