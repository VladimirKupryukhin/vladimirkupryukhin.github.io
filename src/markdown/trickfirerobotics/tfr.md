<script setup>
import AsciiBorder from "../../components/AsciiBorder.vue"
</script>

## My Experience in a Nutshell

TrickFire Robotics is a robotics team and club at the University of Washington Bothell.

<br/>

Here, I found much better opportunities to grow as an engineer as compared to studying only course material.

<br/>

I first joined in fall 2021 during my freshman year to get my feet wet. Joining towards the ending stages the Covid-19 pandemic meant that the team was barely scraping by, but it also meant opportunity of a lifetime to get involved!

<br/>

---

After joining the software team, I spent a year going to the weekly meetings and building my knowledge up. This dedication gave me the position of software lead once the previous one graduated when I became a sophomore.

<br/>

During this year, the team switched competitions from a NASA derived event to a Mars Society derived event. With a whole new competition, a whole new rover had to be designed with a new codebase to follow.

<br/>

As the software lead, it was my responsbility to design and create a new codebase architecture. By constantly consulting the rest of the software team, we created a Robot Operating System (ROS) codebase that is still used to this day. I pushed very hard for good documentation of our code. No one wants to  decipher code made by college students without comments!

<br/>

At the end of my sophomore year, I became the president of the club, sharing some of my presidential responsibilities with Adan Rodriguez to create an informal "co-presidency" system.

<br/>

By the end of my university experience, I gained a great amount of respect for great non-technical leaders as logistic management of an organization is a whole different beast!

<br/>

---

## Some Technical Projects

### The rover arm

The compitition required manipulating a lot of different different objects, and thus an arm was built by the mechanical engineers. This arm required code, and this is where I came in. 

<br/>

This version of the arm used a lot of BLDC motors as they can handle a lot of weight. Each BLDC motor is paired with a Moteus r4.11 BLDC motor controller. One neat feature of these controllers is that their CANFD bus can be daisy chained with other r4.11 controllers, thus simplifiyng some of the wiring.

<br/>

The r4.11 motor controllers use Python's async functionaility, which unfortunatelly is directly incompatible with the ROS scheduling system. At the time there were no libraries to solve this issue, which meant the work fell on my to create an in-house library. 

<br/>

The in-house library worked fine, and after a couple iterations it was quite usable. But those details are small - let me tell you how scary this arm is. At times during development I would incorrectly set a position or my code would send a wrong number to the motor controller and the whole arm would start spinning! If not for the E-stop button right next to my hands, I do believe I would have been smacked a few times by the arm :)

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/moteus1.png"/>
    </AsciiBorder>
</div>


<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
                <img class="img-general" src="/images/tfrarm1.jpg"/>
    </AsciiBorder>
</div>


### Drivebase
Once the implementation of the Moteus r4.11 motor controllers concluded, the fun part could begin. I had the pleasure to work on the drivebase node, where the mission control (which is in a browser) sent command data over the network in the form as ROS publishers for tank control. 

<br/>

There are not any notable technical details here. Simply have the left joystick control the left side, and the right joystick control the right side. Below is

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
                <img class="img-general-small" src="/images/tfrrover1.png"/>
    </AsciiBorder>
</div>

<br/>

### Motherboard

The motherboard is most definitelly the pinicle of my technical projects. Its whole finished working(ish) PCB from start to finish! The core idea was to allow the use of stepper motors without having to directly control the pins from the main computer. Commands would be sent over USB to a Raspberry Pi-Pico microcontroller that would then control the "motherboard". 

<br/>

If you want to read more details on it, go ahead and read the <a style="color: #03fce3" href="/#/projects/tfrmotherboard">motherboard page!</a>

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
                <img class="img-general" src="/images/motherboard.jpg"/>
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
