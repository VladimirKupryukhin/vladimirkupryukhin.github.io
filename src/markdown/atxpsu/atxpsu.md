
<script setup>
import AsciiBorder from "../../components/AsciiBorder.vue"
</script>

## What is the project about?

Over the years of living with my prebuilt HP desktop computer, I ended up ripping out its stock power supply and replacing it with a more powerful one. While I have long stopped using this old HP computer, its power supply continued to live in my room rent free.

<br/><br/>

Coincidentally, my electronics home lab needed a second power supply since my current one only has a single output, which limits the circuits I can build.

<br/><br/>

Show image of old psu.

Luckily, this old PSU has the following voltages to be utilized:
* 3.3V -> Very useful for powering a lot of 3.3V electronics
* 5.0V -> Very useful for powering a lot of 5.0V electronics
* 12V -> There are two 12V rails, one of which I will repurpose as a variable voltage rail.

How hard could redirecting some wires be? Apparently much more painful than one would think.

---

## Some technical details
This section explores some of the technical details that are required in order to get this project off the ground and running.

### Color Coding

Before we can start cutting wires and soldering, we first have to Google what colored wires correlate to what function. Some wires are used to enable the device, others are the actual voltage output. Wikipedia and a few different blogs reveal the following connections (after testing the wires to confirm):

<br/><br/>

<div class="sdebug-div-border master-center">
    <table >
        <caption>
            Note: There seems to be a slight variation between colors and functionality, so make sure you confirm them yourself
        </caption>
        <thead>
            <tr>
                <th scope="col">Wire Color</th>
                <th scope="col">Votlage</th>
                <th scope="col">Function</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td style="color: #ff9100">Orange</td>
                <td>+3.3V</td>
                <td>+3.3V @ 12A max</td>
            </tr>
            <tr>
                <td style="color: #ff9100">Orange</td>
                <td>N/A</td>
                <td>Feedback for +3.3V</td>
            </tr>
            <tr>
                <td style="color: #ff0000">Red</td>
                <td>+5.08V</td>
                <td>+5V @ 13A max</td>
            </tr>
            <tr>
                <td style="color: #ffe600">Yellow</td>
                <td>+12V</td>
                <td>Va = 12V @ 12A</td>
            </tr>
            <tr>
                <td style="color: #a36200">Brown</td>
                <td>+12V</td>
                <td>Vb = 12V @ 16A</td>
            </tr>
            <tr>
                <td style="color: #77008f">Purple</td>
                <td>+5V</td>
                <td>Standby voltage, always on</td>
            </tr>
            <tr>
                <td style="color: #707070">Grey</td>
                <td>+5V if good, 0V if bad</td>
                <td>Power-good signal</td>
            </tr>
            <tr>
                <td style="color: #12b800">Green</td>
                <td>+5V when off, 0V when on</td>
                <td>Enable wire. Short to ground to turn on</td>
            </tr>
        </tbody>
    </table>
</div>

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general" src="/images/atxpsu_voltages.png" />
    </AsciiBorder>
</div>

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general" src="/images/atxpsu_colorwires.png"/>
    </AsciiBorder>
</div>

### Front End

For this bench power supply, I want to output each of the voltages mentioned before through two banana connectors. Why two? It just seems to be the right call in case I want to have multiple instances of that voltage. 

<br/><br/>

I also want to have a couple of USB outputs to power devices via 5V. Of course, each of the voltage rails is defended by fuses of 10A.

### Schematic

Below is a schematic made in KiCad; overall it looks super simple. It is just "connect voltage x to the output correlating to it".

<br/><br/>

To each voltage output, there is a cheap voltmeter/ammeter combo. I found that it is critical that for the ammeter to work correctly, the [ V_load_- ] has to be connected to the ground, even though ammeters should be able to work at any point of the circuit. 

<br/><br/>

The circuit also has a buck converter to take in 12V Vb and adjust it to the target voltage based on a potentiometer. The potentiometer that came with the buck I had unsoldered and resoldered a different one so that the user could adjust it on the front panel.

<br/><br/>

There are also a few simple LED with transistors connected to indicate if the device is enabled or is in a faulty state as determined by the power-good signal

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general" src="/images/atxpsu_schematic.png"/>
    </AsciiBorder>
</div>

---

## CADing and 3D-printing the case

I knew coming into the project that space would be tight, but it was really tight. It also did not help that my 3D printer, an old Ender 3, does not have the biggest printing bed thus limiting the maximum height/length/width of the case.

<br/><br/>

The main idea was this:
* Print the front cover in one piece
* Print the top and bottom in one piece
* Put fuses to the side for easy access
* To hide the huge bundle of wires coming out of the ATX PSU, create this side pocket
* Make sure not to limit the fan air flow inside the ATX PSU

<div class="mobile-vertical">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/atxpsu1_left.png"/>
    </AsciiBorder>
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/atxpsu1_right.png"/>
    </AsciiBorder>
</div>

<br/><br/>

But then catostrophe struct. Nothing would fit!

<br/><br/>

Imagine, a single wire going to and from is simple and easy - and if there is a little bit of wire spaghetti, it is alright. 

<br/>

But now multiply that by four! It becomes unmanageable. 

<br/>

It also did not help that I failed to create a prototype before assembling everything. This mistake led me in thinking that I needed some power resistors to stabilize the output - all while the power supply already does that.

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general" src="/images/atxpsu_chaos1.png"/>
    </AsciiBorder>
</div>

If I tried hard enough, I could push everything together. But I would definitely short something out with my soldering job.

<br/><br/>

But it did not take shoddy soldering jobs to knock the project to its knees. Turn on the enable switch did not do anything. No life. No power. Nothing. The power-good signal screamed that something was wrong, and I was not going to find the culprit in the mess above... 

---

## Attempt 2

The project took a months-long hiatus on my shelf. When I returned, I had effectively restarted the project by ripping everything out. New wires. New case. New approach.

<br/><br/>

The first thing I did was build a test circuit before building any case. Notice the heavy use of WAGO lever nuts - I love these things. It removes the need to solder and allows for quick circuit debugging and testing.

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general" src="/images/atxpsu_testbench.png"/>
    </AsciiBorder>
</div>

Once my prototype had proved that my theory of operation was correct, I felt confident that I could start to model a new case. 

<br/>

This time however, I would make sure to to take the lessons from the previous attempt. Below are the changes I did:
* Move fuses to the back and connect the ATX PSU output wires and not the wires in the banana port to the fuse. This would save space and simplify wiring
* Make the case a bit wider. The 3D-printer is able to handle a slightly larger print, and it would give some much-needed breathing room for the wires
* Keep the number of plates to print as little as possible. The less parts the less issues
* Use WAGO lever nuts everywhere instead of soldering.

<div class="mobile-vertical">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/atxpsu2_left.png"/>
    </AsciiBorder>
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general-small" src="/images/atxpsu2_right.png"/>
    </AsciiBorder>
</div>

<br/>

But do not be deceived. Spaghetti was still on the table. However, it was a bit more manageable, or at least not a show stopped, from the design reconsiderations from the first attempt. I still ended up pushing everything together and hoping nothing would short in the end :)

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general" src="/images/atxpsu_chaos2.png"/>
    </AsciiBorder>
</div>

One thing I really want to share is during my ammeter tests. I grabbed a 100ohm resistor and stuffed it into the +5V output. For some reason which only life itself knows, the current shot up to 15.2A???? You can even see the resistor leads glow!

<div class="master-center">
    <AsciiBorder borderOnlyContent="true">
        <img class="img-general" src="/images/atxpsu_highcurrent.png"/>
    </AsciiBorder>
</div>

---

## Wrapping up

The power supply works, but if given a third attempt I would change so many different things. 

<br/>

If you notice, I did not install the indicator LEDs because the wire spaghetti was approaching a critical mass. Technically, I know if it is enabled because the voltmeter will show nonzero values; and I know power-good is good by the ATX PSU's own LED on its side.

<br/>

There is no "off" switch to cut off power to all the electronics, meaning that the voltmeter/ammeter will continue to glow forever. Their high intensity disrupts my sleep, so I turn "off" the power supply by physical yanking out the power cord from the socket. The switch I used has three positions, so I could use it in the following: off, disabled, enabled. Perhaps a relay would have been good enough to implement this feature?

<br/>

But sometimes you must take the bullet from your own ignorance in order to make it to the finish line. The device works for my electrical circuit purposes, and that is good enough for me! Thanks for reading.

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
    
table {
  border-collapse: collapse;
  border: 2px solid rgb(140 140 140);

  font-size: 0.8rem;
  letter-spacing: 1px;
}

caption {
  caption-side: bottom;
  padding: 10px;
  font-weight: bold;
  font-size: 15px
}

thead,
tfoot {
  background-color: rgb(0 0 0, 0);
}

th,
td {
  border: 1px solid rgb(160 160 160);
  padding: 8px 10px;
}

td:last-of-type {
  text-align: center;
}

tbody > tr:nth-of-type(even) {
  background-color: rgb(0 0 0, 0);
}

tfoot th {
  text-align: right;
}

tfoot td {
  font-weight: bold;
}
</style>

