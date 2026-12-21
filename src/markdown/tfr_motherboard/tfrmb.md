<script setup>
import AsciiBorder from "../../components/AsciiBorder.vue"
</script>

## What is the project about?
TrickFire Robotics at the University of Washington Bothell (UWB) is a robotics team that builds real rovers to compete in university-level robotics competitions. During development of Viator, a Mars-like rover for the Utah desert, we found the need to have a lot of small motors precisely controlling a bunch of small-scale assemblies. 

<br/>

The team landed on two types of motors; small stepper motors commonly found in 3D-printers and servos commonly found in model airplanes.

<div class="mobile-vertical">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/stepper_motor.png"/>
    </AsciiBorder>
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/servo_motor.png"/>
    </AsciiBorder>
</div>

<br/>

The issue, however, is that they do not have nice little USB connectors for the main rover computer to talk over. Thus, the project mission is to create a PCB that hosts their motor controllers and a microcontroller to communicate with the USB. 

---

## Some technical details

In the end, the team decided to have the following features on the board:
* 6 stepper MP6500 motor controllers
* 6 PWM signal outputs to control the servo motor positions
* 3 on/off lights switch to control an RGB strip
* An on-buck converter to translate the 12V board input into 5V
* A Raspberry Pi-Pico microcontrollers

### Not enough pins!

It is obvious to anyone that the number of pins needed to control all of these motor controllers exceeds the number of pins available on the Pi-Pico. Luckily, there are a bunch of different I/O expanders that allow us to expand what we can control. The TCA9555 I/O expander was chosen as it runs on I2C, allowing for multiple of the ICs to be installed on the board to fulfill the huge lack of pins. Each of the expanders would have its own unique address that the Pi-Pico could communicate to change its state.

### Power

Most of the steppers motors out there, especially those small 3D-printer sized ones, run on 12V. The board would expect an input of 12V from somewhere on the rover. However, 12V would fry the microcontroller and damage most servo motors. To manage two voltage levels, an on-board buck converter was put onto the board. This design comes from TI, and the team simply copied their implementation notes. Below is an image of the buck prototype without any components.

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general " src="/images/buck_emtpy.jpg"/>
    </AsciiBorder>
</div>

### Embedded Code

The microcontroller has to deal with a lot: controlling the step signals, PWM, reading/writing USB values, and writing to the I/O expanders. It was decided to use a real time operating system to make sure that all these actions were being fulfilled, especially since real time feedback and change is mission critical to motors. FreeRTOS was chosen since the Pi-Pico supported it and that it is an industry standard RTOS.

<br/>

The code was organized into the following tasks:
* USB communication
* Writing to stepper motor motor controllers
* Writing to servo motors (PWM)
* Writing to light controls

Between all four tasks sits a large piece of shared memory - the state of each device. The USB task can write and change the target position, or the speed, or any other motor-related parameter. It is important to make sure that the values that the motor tasks read are atomic, else very strange behavior can happen.

<br/>

Since simple is better, each of the tasks that write to the pins have a superloop inside of them. Each loop iterates through each of their motors. For example, the stepper motor task goes through each of its stepper motors sequentially, one through six, and reads the motor's parameters before writing to the pins.

<br/>

But remember, the USB can also write to these parameters. Thus, a mutex is added to the stepper motor memory to sustain defined behavior. The same is also done for the other two tasks - a mutex for each.

<br/>

Luckily, the whole consumption system is also simple: three consumers and one writer. This makes it easy to prevent any deadlocks or starving. 

<br/>

The USB task communicates over ASCII, which makes debugging and development easier. A custom "protocol" allows the host to send commands and request data from the motherboard. 

---

## Results

The motherboard motors work! But tragedy struck as the LED mosfets were wired wrong by yours truly😬. The board also had few other smaller issues, like the I2C resistors chosen being way too small, which failed to pull the bus up. 

<br/>

Unfortunately, all members who were working on the project also graduated (me included), which meant that we left a product that no one really understood how to use or how to continue development. It really is a shame as it could have been a very useful piece of hardware to the team.

<div class="mobile-vertical">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/motherboard.gif"/>
    </AsciiBorder>
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/motherboard_motor_spin.gif"/>
    </AsciiBorder>
</div>

<style scoped>


.mobile-vertical{
    display: flex;
    justify-content: center;
  }

@media (max-width: 600px){
  .mobile-vertical{
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
  }

}

</style>

