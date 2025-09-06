import { useRive, useStateMachineInput } from '@rive-app/react-canvas'
import animatedButton from '../Assets/button.riv'


const RiveButton =()=>{

    // Set up Rive animation with state machine
    const STATE_MACHINE = "Button_Machine"; // <--your state machine name
    const { RiveComponent, rive } = useRive({
       src: animatedButton,
       stateMachines: STATE_MACHINE,
       autoplay: true,
    });

    // Get Rive inputs (check spelling in Rive inputs panel)
  const hoverInput = useStateMachineInput(rive, STATE_MACHINE, "isHover");
  const clickInput = useStateMachineInput(rive, STATE_MACHINE, "isMouseDown");

  // Event handlers
  const handleMouseEnter = () => hoverInput && (hoverInput.value = true);
  const handleMouseLeave = () => hoverInput && (hoverInput.value = false);
  const handleClick = () => clickInput && clickInput.fire();
    
    return <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <RiveComponent
        style={{ width: 250, height: 80, cursor: "pointer" }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      />
    </div>
}

export default RiveButton