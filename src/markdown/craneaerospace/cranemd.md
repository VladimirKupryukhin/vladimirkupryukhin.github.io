
<script setup>
import AsciiBorder from "../../components/AsciiBorder.vue"
</script>


## Crane Aerospace Computer Engineering Capstone

This project was completed during the 2024-2025 academic year sponsored by Crane Aerospace in Lynnwood, WA.

<br/>

The premise of the project is quite simple: the company needs to run DC-DC converters at a certain temperature for a certain amount of time to qualify the device for aerospace rated environments.

<br/>

The current method is to stick these DC-DC converters on a larger board and submerge it into a di-electric liquid bath that acts as the method of heat regulation. However, this liquid is incredibly expensive, and worse yet it evaporates. Money is quite literally evaporating into the air.

<br/>

Thus the main question is the following: can we use heated air to conduct the same temperature test?

---

## Our Solution
Our solution was to utilize a larger board with DC-DC converters on them, same as the liquid solution.

<br/>

We put three DC-DC converts with each one paired with a heat sync. As air is a worse medium for heat transfer compared to liquid, adding this heat sync would allow for better heat synchronization with the target temperature and the actual temperature of the DC-DC converters.

<br/>

<div class="master-center">
    <AsciiBorder>
    <img class="img-general" src="/images/craneaero_heatsync.png"/>
    </AsciiBorder>
</div>
<div class="master-center">
    <AsciiBorder>
    <img class="img-general" src="/images/craneaero_allinstalled.jpg"/>
    </AsciiBorder>
</div>

<br/>

The board itself would have some basic electronics. Most importantly an analog-to-digital (ADC) converter in order to send back the temperature data. Additional protection such as diodes and fuses would also be installed. These components are expensive as they need to possess a higher temperature rating than what most integrated circuits are certified at.

<br/>

A custom cable harness would connect to the board to supply the different voltages to power the DC-DC devices and to facilitate communication with the integrated circuits on the board itself.

<br/>

A secondary data external acquisition board powered by a Raspberry Pi Pico microcontroller would communicate with the ADCs and send data over to a computer to record the data. This board would also expose banana cable inputs for the different voltages to be supplied.

<br/>

<div class="mobile-vertical">
    <AsciiBorder>
    <img class="img-general-small" src="/images/craneaero_secondaryboardrender.png"/>
    </AsciiBorder>
    <AsciiBorder>
    <img class="img-general-small" src="/images/craneaero_secondaryboardreal.jpg"/>
    </AsciiBorder>
</div>

### Our Results
Despite some setbacks, which will be explained later, the results the team recorded gave enough material to conclude that an air-burn-in system could potentially replace the old liquid-burn-in systems.

<br/>

However, there are several caveats with this conclusion.
1) The number of DC-DC converters is less per burn-in board compared to the liquid boards (three vs six). 
This is due to the heat syncs requiring a lot of space on the board to allow for proper air flow. Putting
them in a compact fashion would theoretically worsen the temperature stability. 
2) Putting expensive ADCs (quite literally hundreds of dollars) into a hot environment is a suboptimal design choice.
This would prevent mass production of these boards. The actual design should avoid this.
3) The oven used to test is small with heating and cooling systems built in an asymmetrical way. This asymmetry can
potentially create uneven temperature pockets on the burn-in board.
4) External data acquisition boards add complexity and cost. Potentially design an acquisition unit to support multiple
burn-in boards. 




<div class="master-center">
    <AsciiBorder>
    <img class="img-general" src="/images/craneaero_results.png"/>
    </AsciiBorder>
</div>

---

## Lessons Learned
Oh boy... where do I start.

<br/>

The largest lesson that I personally learned is how difficult it can be to be the only subject matter expert in a team. For context, in this team of four, three were mechanical engineers and I was the only electrical/software engineer.

<br/>

This was a huge issue as it prevented a second pair of eyes to review my work which led to several suboptimal design choices and simple errors making it through the project. Fixing errors early in the paper design is cheap, but once these errors propagate to the physical product it becomes much more expensive and time consuming to adjust.

<br/>

The solution that I could have employed to mitigate being alone was to write a better Product Requirements Document to compare my work against. But alas, hindsight is 20/20.

<br/>

Another lesson is about time.

<br/>

Time is your enemy. You have less time than you would think. It will run up against you so fast you will not know what hit you. Keep the scope small and stick to the requirements.

<br/>

The final big lesson is about prototypes. During this capstone I should have built more of them. Perhaps then I would have caught some of the fundamental design errors that bubbled up in the final boards. The idea of "make it work on cheap breadboards" has been ingrained into me from this project. The iteration speed is simply so much faster which allows for better informed decisions for the final product.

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

