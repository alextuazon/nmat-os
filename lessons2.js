// Lessons: physics and chemistry. Format in lessons.js.
(N => {
'use strict';
const L = N.lesson, MEC = 'Mechanics', TH = 'Thermodynamics', GC = 'General chemistry', AC = 'Analytical chemistry', OC = 'Organic chemistry';
const dia = (w, h, label, d) => `<svg class="qf dia" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">${d}</svg>`;
const tx = (x, y, s, an = 'start') => `<text x="${x}" y="${y}" text-anchor="${an}" class="tx">${s}</text>`, ln = (d, c = '') => `<path d="${d}" class="ln ${c}"/>`;
const arrow = (x, y, a, n, c = '') => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0H${n - 8}" class="ln th ${c}"/><path d="M${n} 0l-10 -5v10z" class="${c === 'hot' ? 'hotf' : 'so'}"/></g>`;

// ---------- physics ----------
L('phy', MEC, 'Motion', [['phy', '1, 2 and 3']], /final speed|How far does it go|dropped from|highest point|vector|velocity–time|leave a cliff|ledge|plane flying|dimensions|thrown at an angle|thrown straight up at/i,
  ['Size or size and direction', `
    A **scalar** has only a size: distance, speed, mass, time, energy.
    A **vector** has a size and a direction: displacement, velocity, acceleration, force, momentum.
    > You walk 3 m east, then 4 m north. Distance is 7 m. Displacement is the straight line from start to end: √(3² + 4²) = 5 m.
    Every quantity is built from mass (M), length (L) and time (T). Speed is L ÷ T, or LT⁻¹. Force is mass × acceleration, or MLT⁻². If the units of your answer do not fit, the formula was wrong.`,
    'You jog once around a 400-m track and stop where you began. What is your displacement?', 'Zero', ['400 m', '200 m'], 'You ended where you started. The distance was 400 m.'],
  ['Speeding up', `
    **Acceleration** is how fast velocity changes: a = change in velocity ÷ time. Slowing down and turning are accelerations too.
    For steady acceleration, pick the equation that has what you know and what you want:
    || Equation | Use it when there is no
    | v = u + at | distance
    | d = ut + ½at² | final speed
    | v² = u² + 2ad | time
    Here u is the starting speed. "From rest" means u = 0.
    > From rest, a car accelerates at 4 m/s² for 5 s. v = 0 + 4 × 5 = 20 m/s. d = ½ × 4 × 5² = 50 m.`,
    'From rest, 6 m/s² for 2 s. How far?', '12 m', ['24 m', '6 m'], 'd = ½ × 6 × 2² = 12 m. Leaving out the ½ gives 24.'],
  ['Reading motion graphs', `
    ${dia(320, 165, 'Velocity against time. The line rises, then stays flat. The area under it is shaded.', '<path d="M44 130L144 50H264V130Z" class="tint"/>' + ln('M44 10V130H310', 'thin') + ln('M44 130L144 50H264', 'hot') + tx(50, 20, 'velocity') + tx(276, 148, 'time') + tx(100, 40, 'slope = acceleration') + tx(150, 106, 'area = displacement'))}
    On a **velocity–time** graph:
    - The **slope** is the acceleration.
    - The **area** under the line is the displacement.
    - A flat line means constant velocity, not rest. At rest the line sits on zero.
    On a **position–time** graph the slope is the velocity.`,
    'On a velocity–time graph the line is flat at 8 m/s for 5 s. How far did it go?', '40 m', ['0 m', '8 m'], 'The area is a rectangle: 8 × 5 = 40.'],
  ['Falling', `
    Near Earth, everything falls with the same acceleration, **g**, about 10 m/s², if air is ignored. Mass does not matter.
    > A stone falls for 3 s. Speed = 10 × 3 = 30 m/s. Distance = ½ × 10 × 3² = 45 m.
    Learn these: 1 s is 5 m, 2 s is 20 m, 3 s is 45 m, 4 s is 80 m.
    A ball thrown up slows by 10 m/s each second. At the **top** its velocity is zero, but its acceleration is still g, downward. If it were not, the ball would stay there.`,
    'A ball is thrown straight up. At the highest point its acceleration is', '10 m/s² downward', ['zero', '10 m/s² upward'], 'Only the velocity is zero there. Gravity never stops.'],
  ['Projectiles: two motions at once', `
    A thrown object moves sideways and up or down **at the same time**, and the two do not affect each other.
    - Sideways: constant speed. No force acts sideways if air is ignored.
    - Up and down: falls with g, like any dropped object.
    So the **height alone** sets the time in the air.
    > A ball rolls off a 20-m ledge at 7 m/s. Fall time from 20 m is 2 s. It lands 7 × 2 = 14 m away.
    At the top of an arc, the ball still moves sideways. Only the up-and-down part is zero.`,
    'One bullet is dropped and another is fired level from the same height. Which lands first, with no air?', 'They land together', ['The dropped one', 'The fired one'], 'Both fall the same height with the same g. Sideways speed does not change the fall.']);

L('phy', MEC, 'Forces and turning', [['phy', '4, 5, 6, 9 and 10']], /force pulls|friction|reaction force|lurches|elevator|circle|circular orbit|net force|crate|weighs 1 N|seesaw|torque|skater|comet|spring/i,
  ['Newton’s first two laws', `
    **First law**: with no net force, an object keeps its velocity. If it was still, it stays still. If it was moving, it keeps moving. This habit is called **inertia**.
    **Second law**: net force = mass × acceleration, F = ma. "Net" means after you add and subtract all the forces.
    > A 25-N force pulls a 5-kg box against 10 N of friction. Net force = 25 − 10 = 15 N. a = 15 ÷ 5 = 3 m/s².
    > A crate slides at constant velocity. Acceleration is zero, so the push must equal the friction.`,
    'A car moves in a straight line at a steady 60 km/h. The net force on it is', 'zero', ['forward', 'backward'], 'Constant velocity means no acceleration, so the forces balance.'],
  ['Forces come in pairs', `
    **Third law**: if A pushes B, then B pushes A just as hard in the opposite direction.
    The two forces of a pair act on **different objects**, so they never cancel.
    > Earth pulls a book down. The partner force is the book pulling Earth up. It is not the table holding the book.
    ${dia(300, 150, 'A box on a floor. Weight points down, the normal force points up, the pull points right and friction points left.', '<rect x="115" y="55" width="70" height="50" rx="4" class="ln tint"/>' + ln('M20 105H280', 'thin') + arrow(150, 55, -90, 44) + arrow(150, 105, 90, 40) + arrow(185, 80, 0, 60, 'hot') + arrow(115, 92, 180, 40) + tx(158, 20, 'normal force') + tx(160, 143, 'weight') + tx(250, 84, 'pull') + tx(30, 86, 'friction'))}
    The **normal force** is the push of a surface. **Friction** acts along the surface, against sliding.`,
    'You push on a wall. What is the partner of that force?', 'The wall pushing on you', ['Friction on your shoes', 'Your weight'], 'Swap the two objects: you push the wall, the wall pushes you.'],
  ['Weight is not mass', `
    **Mass** is how much matter there is, in kg. It is the same everywhere. **Weight** is the pull of gravity, W = mg, in newtons. It changes with g.
    > A 60-kg person weighs 600 N on Earth. On the Moon g is about 1.6 m/s², so the weight is about 96 N. The mass is still 60 kg.
    A scale reads the normal force, not weight.
    - Elevator accelerating **up**: the scale reads more.
    - Accelerating **down**: less.
    - Constant speed, up or down: normal.`,
    'An elevator moves up at constant speed. A scale under your feet reads', 'your normal weight', ['more than your weight', 'less than your weight'], 'No acceleration means no extra force. Only speeding up or slowing down changes the reading.'],
  ['Circles and orbits', `
    An object moving in a circle at steady speed is still accelerating, because its direction keeps changing. That acceleration points to the **center**. So does the net force.
    - a = v² ÷ r. Twice the speed needs four times the force.
    Gravity supplies this force for a satellite. The speed is v = √(GM ÷ r), where M is the planet. The satellite's **own mass cancels**.
    Gravity between two objects is F = Gm₁m₂ ÷ r². Double the distance and the force falls to a quarter.`,
    'A stone on a string moves in a circle at constant speed. Its acceleration points', 'toward the center', ['along its path', 'away from the center'], 'The string pulls inward, so the acceleration is inward.'],
  ['Turning forces', `
    **Torque** is how strongly a force turns something: force × distance from the pivot. A long wrench turns a bolt more easily.
    Things balance when the torques on the two sides are equal.
    > A 40-kg child sits 1.5 m from the middle of a seesaw. A 30-kg child must sit at d, where 40 × 1.5 = 30 × d. So d = 2 m.
    Turning has its own second law: torque = Iα, where I is the moment of inertia.
    With no outside torque, **angular momentum** (Iω) stays the same. A skater pulls both arms in, I gets smaller, and the spin gets faster.
    A spring obeys F = kx. k is the stiffness.`,
    'A 20-kg child sits 3 m from the pivot. Where must a 30-kg child sit to balance?', '2 m', ['3 m', '4.5 m'], '20 × 3 = 60, and 60 ÷ 30 = 2. The heavier one sits closer.']);

L('phy', MEC, 'Energy and momentum', [['phy', '7 and 8']], /kinetic energy|what power|collision|stick together|bullet|impulse|airbag|work done|dropped from|thrown straight up at|leave a cliff/i,
  ['Work and power', `
    **Work** is force × distance moved **in the direction of the force**. The unit is the joule (J).
    Force at a right angle to the motion does no work. Carrying a bag across a level floor, your upward force does zero work on it.
    **Power** is work ÷ time. The unit is the watt (W), one joule per second.
    > Lift a 50-kg patient 2 m in 5 s. Force = mg = 500 N. Work = 500 × 2 = 1000 J. Power = 1000 ÷ 5 = 200 W.`,
    'You hold a 10-kg box still for a minute. How much work do you do on the box?', 'None', ['6000 J', '100 J'], 'It did not move, so distance is zero. Your muscles get tired, but the box gains no energy.'],
  ['Energy changes form', `
    - **Kinetic energy** (moving): KE = ½mv². Speed is squared, so 2× the speed means 4× the energy.
    - **Potential energy** (height): PE = mgh.
    With no friction, the total stays the same. What is lost in height is gained in speed.
    > A stone falls from 20 m. mgh = ½mv². Mass cancels. v = √(2 × 10 × 20) = √400 = 20 m/s.
    Three balls leave a cliff at the same speed, one up, one down, one level. They all land with the same speed, because each has the same energy at the start.`,
    'A car triples its speed. Its kinetic energy becomes', '9 times as large', ['3 times as large', '6 times as large'], 'KE depends on v², and 3² = 9.'],
  ['Momentum is always kept', `
    **Momentum** is p = mv. In any collision, total momentum before equals total momentum after, if no outside force acts.
    - **Elastic**: they bounce and kinetic energy is kept too.
    - **Inelastic**: some kinetic energy becomes heat, sound or bending. If they stick together, it is perfectly inelastic.
    > A 2-kg cart at 6 m/s hits a 1-kg cart at rest and they stick. Before: 2 × 6 = 12. After: 3 × v = 12. So v = 4 m/s.`,
    'A 3-kg cart at 4 m/s hits a 1-kg cart at rest and they stick. What is their speed?', '3 m/s', ['4 m/s', '12 m/s'], '3 × 4 = 12. Total mass is 4, so 12 ÷ 4 = 3.'],
  ['Impulse: stretch the time', `
    **Impulse** is force × time, and it equals the change in momentum: Ft = change in mv.
    To stop you, a car must take away all your momentum. The change is fixed. If it takes **longer**, the force is **smaller**. That is how airbags, helmets and bent knees protect you.
    > A 0.2-kg ball arrives at 10 m/s and flies back at 15 m/s. The direction flips, so the change is 0.2 × (10 + 15) = 5 kg·m/s.
    To find a stopping **force** when you know the distance, use energy: F × distance = ½mv².`,
    'Why does an airbag reduce injury?', 'It makes the stop take longer', ['It lowers your momentum before the crash', 'It increases the force'], 'Same change in momentum, more time, less force.']);

L('phy', MEC, 'Pressure and fluids', [['phy', '11 and 12']], /pressure|hydraulic|floats|charm|balloons|tank of water|Blood flows/i,
  ['Pressure', `
    **Pressure** is force ÷ area. The unit is the pascal, one newton per square meter. The same push on a smaller area gives more pressure, which is why needles are thin.
    In a liquid, pressure grows with **depth**: P = ρgh. The shape and width of the container do not matter.
    > 5 m under fresh water: 1000 × 10 × 5 = 50,000 Pa = 50 kPa.
    A **gauge** reads only the extra pressure. **Absolute** pressure adds the air above, about 101 kPa.
    When you stand, blood pressure is highest in the feet, because they are the deepest point.`,
    'A gauge under water reads 30 kPa. What is the absolute pressure?', 'About 131 kPa', ['30 kPa', '71 kPa'], 'Add the atmosphere: 30 + 101.'],
  ['Pushing on a trapped fluid', `
    **Pascal's principle**: pressure added to a trapped fluid is passed on equally to every part of it.
    A hydraulic lift uses this. A small force on a small piston makes a pressure. The same pressure on a big piston makes a big force.
    > 10 N on a 1 cm² piston gives 10 N/cm². On a 50 cm² piston that is 500 N.
    You do not get free energy. The small piston must move 50 times as far.`,
    'In a hydraulic lift, what is the same at both pistons?', 'Pressure', ['Force', 'Distance moved'], 'Same pressure, different areas, so different forces.'],
  ['Why things float', `
    **Archimedes**: a fluid pushes up with a force equal to the **weight of the fluid pushed aside**.
    - Denser than the fluid: sinks.
    - Less dense: floats. The part under water equals the ratio of the densities.
    > Wood of density 600 kg/m³ in water (1000): 60% is under water.
    You can find density by weighing in water. The weight lost is the weight of water pushed aside.
    > A charm weighs 6 N in air and 4 N in water. It lost 2 N. It is 6 ÷ 2 = 3 times as dense as water, or 3000 kg/m³.`,
    'A block of density 800 kg/m³ floats in water. How much is above the surface?', '20%', ['80%', '50%'], '800 ÷ 1000 = 80% under, so 20% above.'],
  ['Moving fluids', `
    When a pipe narrows, the fluid **speeds up**, because the same amount must pass each second. Area × speed stays constant.
    **Bernoulli**: at the same height, where a fluid moves **faster**, its pressure is **lower**.
    > Blow between two hanging balloons. The fast air between them has low pressure, so the balloons move together.
    Water leaves a hole at depth h with speed √(2gh), so the lowest hole gives the fastest stream.`,
    'Blood enters a narrowed part of an artery. In the narrow part the blood', 'moves faster and has lower pressure', ['moves slower and has higher pressure', 'moves faster and has higher pressure'], 'Less area means more speed. More speed means less pressure.']);

L('phy', TH, 'Heat', [['phy', '13 and 14']], /heat raises|is mixed with|Fahrenheit|bar warms|heater|metal block|Rods X|Ice at|Sea breezes|spoon|Sun reaches|Sweating|wool|Drops form|metal ball|steel sections/i,
  ['Heat is not temperature', `
    **Temperature** measures how fast particles move on average. **Heat** is energy that moves from something hot to something cold. It stops when both reach the same temperature.
    - °F = (9/5)°C + 32
    - K = °C + 273
    > Body temperature, 37 °C: 37 × 9/5 = 66.6, plus 32 = 98.6 °F.
    A swimming pool at 30 °C holds far more thermal energy than a cup of coffee at 80 °C, because there is so much more water.`,
    'What is 20 °C in kelvin?', '293 K', ['253 K', '68 K'], 'Add 273. 68 is the value in °F.'],
  ['Warming things up', `
    The heat needed to change temperature is **Q = mcΔT**: mass × specific heat × change in temperature.
    **Specific heat** (c) is how stubborn a material is. Water has a high c: 1 cal/g·°C, or about 4200 J/kg·°C. Metals have a low c, so they warm and cool fast. This is also why land warms faster than the sea, which makes sea breezes by day.
    > 200 g of water from 20 °C to 50 °C: 200 × 1 × 30 = 6000 cal.
    When hot and cold are mixed, heat lost = heat gained.`,
    'Equal masses of iron and water get the same heat. Which warms more?', 'Iron', ['Water', 'They warm equally'], 'Iron has the lower specific heat.'],
  ['Changing state', `
    While ice melts or water boils, the temperature **does not change**. The heat goes into pulling the particles apart. This is latent heat: **Q = mL**.
    - Melting and evaporation take in heat.
    - Freezing and condensation give off heat.
    Sweat cools you because evaporating water takes heat from your skin.
    > Water drops on the outside of a cold glass come from the air. Water vapor touches the glass, cools and condenses.`,
    'Ice at 0 °C is melting. You add heat. What happens to its temperature until it has all melted?', 'It stays at 0 °C', ['It rises slowly', 'It falls'], 'The energy breaks the attractions between molecules.'],
  ['Three ways heat travels', `
    - **Conduction**: through touch. Metals conduct well. A metal spoon feels colder than a wooden one at the same temperature because it takes heat from your hand faster.
    - **Convection**: by moving liquid or gas. Warm air rises.
    - **Radiation**: by electromagnetic waves. It needs no matter. This is how the Sun's heat reaches us.
    An **insulator** such as wool slows heat both ways. It keeps you warm and keeps ice cold.
    Conduction through a rod gets faster with a better conductor (k), a bigger area (A) and a bigger temperature difference. It gets slower with length.`,
    'Heat reaches Earth from the Sun by', 'radiation', ['conduction', 'convection'], 'Space is empty. Only radiation crosses it.'],
  ['Getting bigger when hot', `
    Most things expand when heated: ΔL = αLΔT. The longer the bar and the bigger the change, the more it grows.
    > A 50-m steel bridge section (α = 1.2 × 10⁻⁵ per °C) warms by 20 °C. Growth = 1.2 × 10⁻⁵ × 50 × 20 = 0.012 m = 12 mm.
    That is why bridges have gaps.
    The mass does not change when something expands, so its **density falls**.`,
    'A metal ball is heated and does not melt. Its density', 'decreases', ['increases', 'stays the same'], 'Same mass in a larger volume.']);

L('phy', TH, 'Gases and the laws of thermodynamics', [['phy', '13 and 15']], /engine|rigid tank|does \d+ J of work|ideal gas|compressed|law|refrigerator|entropy|thermometer|A lift is/i,
  ['Gases', `
    An ideal gas obeys **PV = nRT**. Always use **kelvin**.
    - Same temperature: squeeze it to half the volume and the pressure doubles.
    - Same pressure: heat it and it expands.
    - Same volume (a rigid tank): heat it and the pressure rises.
    > A sealed tank is at 2 atm and 300 K. At 450 K the temperature is 1.5 times as high, so the pressure is 3 atm.`,
    'A rigid tank of gas is heated from 200 K to 400 K. The pressure', 'doubles', ['stays the same', 'becomes four times as large'], 'At fixed volume, pressure follows kelvin temperature.'],
  ['First law: count the energy', `
    Energy is not made or destroyed. For a gas: **ΔU = Q − W**.
    - Q is heat put **in**.
    - W is work done **by** the gas as it expands.
    - ΔU is the change in internal energy. For an ideal gas it depends only on temperature.
    > A gas takes in 500 J of heat and does 200 J of work. ΔU = 500 − 200 = 300 J.
    If the gas is compressed, work is done on it, so W is negative and ΔU goes up.`,
    'A gas absorbs 300 J and does 300 J of work. Its internal energy', 'does not change', ['rises by 600 J', 'falls by 300 J'], '300 − 300 = 0.'],
  ['Four special processes', `
    || Name | What stays the same | So
    | Isothermal | Temperature | ΔU = 0 for an ideal gas
    | Isobaric | Pressure | W = PΔV
    | Isochoric | Volume | W = 0
    | Adiabatic | No heat moves | Q = 0
    An adiabatic change happens fast, or in good insulation, so heat has no time to move. Compress a gas this way and it gets hot, as in a bicycle pump.`,
    'A gas is squeezed so fast that no heat can leave. This is', 'adiabatic', ['isothermal', 'isobaric'], 'No heat moves. The work you do goes into its internal energy, so it warms.'],
  ['Second law: there is always waste', `
    Heat flows by itself only from **hot to cold**. To move it the other way, as a refrigerator does, you must put in work.
    **No engine is 100% efficient.** Efficiency = useful work ÷ heat put in.
    > An engine takes in 800 J and is 25% efficient. Work = 200 J. Waste heat = 600 J.
    **Entropy** measures how spread out energy is. In an isolated system it never goes down. It rises when ice melts and when water boils.`,
    'An engine takes in 1000 J and gives off 700 J as waste. Its efficiency is', '30%', ['70%', '43%'], 'Useful work is 300 J. 300 ÷ 1000 = 30%.'],
  ['The other two laws', `
    - **Zeroth**: if A and C are each in balance with B, then A and C are at the same temperature. This is why a thermometer works.
    - **First**: energy is kept.
    - **Second**: heat goes hot to cold, entropy rises.
    - **Third**: absolute zero, 0 K, can never quite be reached.
    A short way to remember them: you must play fair (0), you can't win (1), you can't break even (2), and you can't quit the game (3).`,
    'Which law explains why a thermometer shows the patient’s temperature?', 'Zeroth', ['First', 'Third'], 'It is about two things in contact reaching the same temperature.']);

L('phy', 'Vibrations, waves and optics', 'Waves, sound and light', [['phy', '16, 17, 24, 25 and 26']], null,
  ['The parts of a wave', `
    A wave carries energy, not matter.
    ${dia(340, 150, 'A wave with its wavelength marked from crest to crest and its amplitude marked from the middle to a crest.', ln('M10 80H330', 'thin fade') + ln('M10 80C30 30 50 30 70 80S110 130 130 80S170 30 190 80S230 130 250 80S290 30 310 80', 'hot') + ln('M40 28H160', 'thin') + ln('M40 23v10M160 23v10', 'thin') + tx(100, 20, 'wavelength λ', 'middle') + ln('M280 43V80', 'thin') + tx(280, 34, 'amplitude', 'middle'))}
    - **Wavelength** (λ): crest to crest.
    - **Frequency** (f): waves per second, in hertz.
    - **Period** (T): seconds per wave. f = 1 ÷ T.
    - **Speed**: **v = fλ**.
    > 50 Hz with a wavelength of 4 m: v = 50 × 4 = 200 m/s.
    When a wave enters a new material, its speed and wavelength change. Its **frequency stays the same**.`,
    'A wave takes 0.2 s to pass. What is its frequency?', '5 Hz', ['0.2 Hz', '2 Hz'], 'f = 1 ÷ 0.2 = 5.'],
  ['Sound', `
    Sound is a **longitudinal** wave: particles move back and forth along its direction. It needs matter, so there is no sound in a vacuum. It usually travels fastest in solids and slowest in gases.
    - **Pitch** is frequency. **Loudness** is amplitude.
    - **Doppler effect**: a siren sounds higher as it comes toward you, because the waves reach you more often.
    - **Interference**: two equal waves exactly out of step cancel.
    > An echo returns after 2 s. Sound (340 m/s) went there and back, so the wall is 340 × 1 = 340 m away.`,
    'A guitar note gets louder but keeps its pitch. What increased?', 'Amplitude', ['Frequency', 'Wavelength'], 'Louder is a bigger wave. Same pitch is the same frequency.'],
  ['Light and its family', `
    Light is an electromagnetic wave. It is **transverse** and can cross empty space at 3 × 10⁸ m/s. Only transverse waves can be polarized.
    From longest wavelength to shortest: **radio, microwave, infrared, visible, ultraviolet, X-ray, gamma**.
    In visible light, red has the longest wavelength. Violet has the shortest, and so the highest frequency and the most energy.
    When light **reflects**, the angle in equals the angle out. Both are measured from the **normal**, a line at 90° to the surface.
    > A ray makes 30° with the mirror's surface. Its angle from the normal is 60°, so it reflects at 60°.`,
    'Which has more energy per photon, red light or blue light?', 'Blue', ['Red', 'They are equal'], 'Shorter wavelength, higher frequency, more energy.'],
  ['Refraction', `
    Light slows down in glass and water. If it enters at an angle, it bends. Refractive index: n = c ÷ v. A higher n means slower light.
    ${dia(320, 190, 'A ray goes from air into glass and bends toward the normal.', '<rect x="10" y="95" width="300" height="85" class="tint"/>' + ln('M10 95H310', 'thin') + ln('M160 10V180', 'dash thin') + ln('M70 15L160 95L206 178', 'hot th') + tx(18, 88, 'air') + tx(18, 114, 'glass') + tx(166, 22, 'normal') + tx(208, 146, 'slower, so it bends') + tx(208, 164, 'closer to normal'))}
    - Into a slower material (air to glass): bends **toward** the normal.
    - Into a faster one (glass to air): bends **away**.
    **Total internal reflection** happens only when light goes from a slower material to a faster one at a large angle. Optical fibers use it.`,
    'Light travels in a medium with n = 1.5. Its speed there is', '2 × 10⁸ m/s', ['4.5 × 10⁸ m/s', '3 × 10⁸ m/s'], '3 ÷ 1.5 = 2. Light always slows down in matter.'],
  ['Lenses, mirrors and eyes', `
    ${dia(340, 160, 'A converging lens bends parallel rays so they meet at the focal point.', ln('M10 80H330', 'thin fade') + '<path d="M150 20C168 50 168 110 150 140C132 110 132 50 150 20Z" class="ln tint"/>' + ln('M10 45H150L290 120M10 115H150L290 40', 'hot') + '<circle cx="216" cy="80" r="4" class="so"/>' + tx(216, 104, 'focal point', 'middle'))}
    Use **1/f = 1/dₒ + 1/dᵢ**, where dₒ is the object distance and dᵢ the image distance.
    > Object 30 cm from a lens with f = 20 cm. 1/dᵢ = 1/20 − 1/30 = 1/60. The image is at 60 cm.
    || Lens or mirror | Image of a real object
    | Converging lens, concave mirror | Real and upside down if the object is beyond f. Virtual, upright and larger if inside f.
    | Diverging lens, convex mirror | Always virtual, upright and smaller
    **Nearsighted** eyes need a **diverging** lens. **Farsighted** eyes need a **converging** lens.`,
    'A dentist holds a concave mirror very close to a tooth and sees it larger and upright. The tooth is', 'inside the focal point', ['beyond the focal point', 'exactly at the focal point'], 'Inside f, the image is virtual, upright and larger.']);

L('phy', 'Electricity and magnetism', 'Charge, circuits and magnets', [['phy', '18 to 24']], null,
  ['Charge', `
    Like charges push apart. Unlike charges attract. Charge comes in whole multiples of the electron's charge.
    Rubbing moves **electrons**, never protons. A balloon rubbed on hair gains electrons and turns negative.
    **Coulomb's law**: F = kq₁q₂ ÷ r².
    - Double one charge: force doubles.
    - Double the distance: force falls to a **quarter**.
    Extra charge on a metal sits on its **outside surface**, and the field inside is zero. A car's metal body protects you from lightning this way.`,
    'Two charges are moved to 3 times the distance. The force becomes', '1/9 as large', ['1/3 as large', '9 times as large'], 'The distance is squared: 3² = 9.'],
  ['Current, voltage, resistance', `
    Think of water in a pipe. **Voltage** (V) is the push. **Current** (I) is the flow. **Resistance** (R) is how narrow the pipe is.
    - **V = IR**
    - Power: **P = IV** = I²R = V² ÷ R
    A thicker wire has less resistance. Twice the area gives half the resistance. Twice the length gives double.
    > 3 A flows through 40 Ω. V = 3 × 40 = 120 V. P = 3 × 120 = 360 W.
    > A 1000-W heater runs 5 hours. Energy = 1 kW × 5 h = 5 kWh.`,
    'A 12-V battery drives current through a 4-Ω bulb. What is the current?', '3 A', ['48 A', '0.33 A'], 'I = V ÷ R = 12 ÷ 4.'],
  ['Series and parallel', `
    ${dia(340, 140, 'Left: two resistors in one loop, in series. Right: two resistors on separate branches, in parallel.', ln('M20 110V40H45M75 40H95M125 40H145V110H98M72 110H20') + '<rect x="45" y="32" width="30" height="16" class="ln op"/><rect x="95" y="32" width="30" height="16" class="ln op"/>' + ln('M72 100v20M80 104v12M90 100v20M98 104v12', 'th') + ln('M80 110h10') + ln('M190 110V30H240M270 30H320V110H268M242 110H190M190 68H240M270 68H320') + '<rect x="240" y="22" width="30" height="16" class="ln op"/><rect x="240" y="60" width="30" height="16" class="ln op"/>' + ln('M242 100v20M250 104v12M260 100v20M268 104v12', 'th') + ln('M250 110h10') + tx(82, 134, 'series', 'middle') + tx(255, 134, 'parallel', 'middle'))}
    || | Series | Parallel
    | Same for all | Current | Voltage
    | Total resistance | R₁ + R₂ | Less than the smallest one
    | One bulb fails | All go out | The others stay lit
    For two in parallel: R = R₁R₂ ÷ (R₁ + R₂).
    > 3 Ω and 6 Ω in parallel: 18 ÷ 9 = 2 Ω. Add a 4-Ω resistor in series: 6 Ω total.`,
    'What is 6 Ω in parallel with 6 Ω?', '3 Ω', ['12 Ω', '6 Ω'], '36 ÷ 12 = 3. Two equal resistors in parallel give half.'],
  ['Capacitors', `
    A **capacitor** stores charge on two plates: C = Q ÷ V, in farads. Putting an insulator (a **dielectric**) between the plates raises C.
    Capacitors combine the **opposite way** from resistors:
    - Parallel: add. C = C₁ + C₂.
    - Series: 1/C = 1/C₁ + 1/C₂. Both hold the **same charge**.
    > 3 μF and 6 μF in series: C = 2 μF. Across 9 V the charge on each is Q = CV = 18 μC.`,
    'Two 4-μF capacitors are in parallel. The total is', '8 μF', ['2 μF', '4 μF'], 'Capacitors add in parallel. In series they would give 2 μF.'],
  ['Magnets and moving charge', `
    A magnetic field pushes on a **moving** charge: F = qvB sin θ. No push if the charge is still or moves **parallel** to the field. The push is strongest at 90°.
    **Induction**: when the magnetic field through a coil **changes**, a voltage appears. Move the magnet and you get current. Hold it still and you get none.
    **Lenz's law**: the induced current fights the change that made it. This keeps energy conserved.
    A **transformer** uses induction to change AC voltage: V₂ ÷ V₁ = N₂ ÷ N₁.
    > 100 turns in, 500 turns out, 220 V in. Voltage out = 220 × 5 = 1100 V.
    A **rectifier** turns AC into DC.`,
    'A magnet rests inside a coil and does not move. The current in the coil is', 'zero', ['steady', 'growing'], 'The field must change. A still magnet changes nothing.']);

L('phy', 'Modern physics', 'Photons, atoms and nuclei', [['phy', '28 to 32']], null,
  ['Light comes in packets', `
    Hot objects give off energy in small fixed packets, **quanta**. A packet of light is a **photon**, with energy **E = hf**.
    - Higher frequency: more energy in each photon.
    - Brighter light: **more** photons, not stronger ones.
    In the **photoelectric effect**, light knocks electrons off a metal. One photon frees one electron, and only if its energy is at least the **work function** of the metal.
    > 5-eV photons hit a metal with a work function of 3 eV. The fastest electrons leave with 5 − 3 = 2 eV.
    This is why bright red light can fail where dim blue light works.`,
    'Red light frees no electrons from a metal. You make it brighter. Now', 'still no electrons leave', ['electrons leave slowly', 'electrons leave quickly'], 'Each red photon is still too weak. More of them does not help.'],
  ['Matter has waves too', `
    De Broglie said that anything moving has a wavelength: **λ = h ÷ mv**.
    - More momentum means a **shorter** wavelength.
    - At equal speed, the **lightest** particle has the longest wavelength. An electron beats a proton.
    A walking person has a wavelength too, but it is far too small to notice. Electrons are light enough that their waves matter. Electron microscopes use this.`,
    'An electron’s momentum doubles. Its wavelength', 'becomes half as long', ['doubles', 'stays the same'], 'λ = h ÷ p. They move in opposite directions.'],
  ['Atoms and lasers', `
    An electron in an atom can have only certain energies, like the steps of a ladder.
    - Drop to a **lower** level: the atom gives off a photon. Its energy equals the gap.
    - Absorb the right photon: jump to a **higher** level.
    So each element has its own set of colors, its spectrum.
    In **stimulated emission**, a passing photon makes an excited atom give off a second photon with the same energy, phase and **direction**. Repeat this many times and you have a **laser**.`,
    'An electron falls from a high level to a low one. The atom', 'gives off a photon', ['absorbs a photon', 'loses a proton'], 'The lost energy leaves as light.'],
  ['Three kinds of radiation', `
    || Type | What it is | Mass number | Atomic number | Stopped by
    | Alpha | 2 protons + 2 neutrons | −4 | −2 | Paper
    | Beta minus | Fast electron | 0 | +1 | Thin metal
    | Gamma | High-energy light | 0 | 0 | Thick lead or concrete
    In beta-minus decay a neutron turns into a proton, so the atomic number goes **up** by one.
    > Uranium-238 (atomic number 92) gives off an alpha particle. 238 − 4 = 234 and 92 − 2 = 90. The new nucleus is thorium-234.`,
    'Carbon-14 (atomic number 6) gives off a beta-minus particle. The new nucleus has atomic number', '7', ['5', '4'], 'A neutron became a proton. The mass number stays 14, and the element is nitrogen.'],
  ['Half-life', `
    The **half-life** is the time for half of a radioactive sample to decay. Count how many half-lives pass, then halve that many times.
    > 160 mg with a half-life of 6 hours. After 18 hours, three half-lives have passed: 160, 80, 40, 20 mg.
    Heat, pressure and chemical reactions do **not** change a half-life. It belongs to the nucleus.`,
    'A sample has a half-life of 5 days. What part is left after 15 days?', '1/8', ['1/3', '1/6'], 'Three half-lives: 1/2 × 1/2 × 1/2.'],
  ['Splitting, joining and speed', `
    - **Fission**: a heavy nucleus such as uranium splits. Reactors use it. Control rods absorb neutrons and slow it down.
    - **Fusion**: light nuclei join. The Sun turns hydrogen into helium.
    In both, the products weigh slightly **less**. The missing mass became energy: **E = mc²**.
    > One neutron hits ²³⁵U. It splits into ¹⁴¹Ba and ⁹²Kr. 236 − 141 − 92 = 3 neutrons come out.
    **Relativity**: the speed of light in vacuum is the same for every observer. A clock moving very fast past you runs slow by your measure.`,
    'Where does the energy of a nuclear reaction come from?', 'A small loss of mass', ['Burning electrons', 'Heat stored in the atom'], 'E = mc². A tiny mass makes a lot of energy.']);

// ---------- chemistry ----------
L('che', GC, 'Atoms and the periodic table', [['che', '2 and 6']], /electrons are in|oxide forms|atomic radius|highest electronegativity|neutrons|isoelectronic|configuration|Rutherford|quantum|increasing size|Group 2|mass number|sublevel|unpaired|2p electrons/i,
  ['Inside the atom', `
    - **Protons** (+) and **neutrons** (0) sit in the nucleus. **Electrons** (−) are outside.
    - **Atomic number** = protons. It decides the element.
    - **Mass number** = protons + neutrons.
    **Isotopes** are atoms of one element with different numbers of neutrons, like carbon-12 and carbon-14.
    An **ion** has gained or lost electrons.
    > Ca²⁺ has atomic number 20. It lost 2 electrons, so it has 18. Cl⁻ (17) gained one, so it also has 18. Particles with equal electron counts are **isoelectronic**.
    Rutherford fired alpha particles at gold foil. A few bounced back, so an atom must have a tiny, dense, positive center.`,
    'How many electrons does Al³⁺ have? (atomic number 13)', '10', ['13', '16'], 'A 3+ charge means it lost 3 electrons.'],
  ['Shells and sublevels', `
    Electrons fill shells, numbered n = 1, 2, 3 and so on. A shell can hold **2n²** electrons: 2, 8, 18, 32.
    Each shell has sublevels:
    || Sublevel | s | p | d | f
    | Orbitals | 1 | 3 | 5 | 7
    | Electrons it holds | 2 | 6 | 10 | 14
    Fill from the lowest energy: 1s 2s 2p 3s 3p 4s 3d.
    > Chlorine has 17 electrons: 1s² 2s² 2p⁶ 3s² 3p⁵. The highest shell, n = 3, has 7. Those are its **valence electrons**.`,
    'An atom has the configuration 1s² 2s² 2p⁶ 3s¹. Which element is it?', 'Sodium (11)', ['Neon (10)', 'Magnesium (12)'], 'Add the small numbers: 2 + 2 + 6 + 1 = 11.'],
  ['Three filling rules', `
    - **Aufbau**: fill the lowest energy first.
    - **Hund**: in a set of equal orbitals, put one electron in each before you pair any.
    - **Pauli**: no two electrons in an atom have the same four quantum numbers. So one orbital holds at most two, with opposite spins.
    > Nitrogen has three 2p electrons. Hund says one in each orbital, so it has 3 unpaired electrons. Oxygen has four 2p electrons. One orbital gets a pair, and 2 are left unpaired.`,
    'How many unpaired electrons does carbon have? (1s² 2s² 2p²)', '2', ['0', '4'], 'The two 2p electrons sit in separate orbitals.'],
  ['Trends in the table', `
    One idea explains them all: how hard the nucleus pulls on the outer electrons.
    || | Left to right | Top to bottom
    | Atomic radius | Smaller | **Bigger**
    | Ionization energy | Higher | Lower
    | Electronegativity | Higher | Lower
    - Left to right, protons are added in the same shell, so the pull gets stronger.
    - Going down, there are more shells, so the outer electrons are farther away.
    **Fluorine** has the highest electronegativity. Ionization energy is the energy needed to remove an electron.`,
    'Which atom is largest?', 'Potassium', ['Sodium', 'Lithium'], 'All three are in Group 1. Potassium is lowest, so it has the most shells.'],
  ['Families and their habits', `
    || Group | Name | Habit
    | 1 | Alkali metals | Lose 1 electron, very reactive
    | 2 | Alkaline earth metals | Lose 2 electrons
    | 17 | Halogens | Gain 1 electron, very reactive
    | 18 | Noble gases | Full shell, hardly react
    Metals react faster as you go **down** a group, because the outer electron is easier to lose. For halogens it is the reverse.
    **Metal oxides** dissolve to make bases. **Nonmetal oxides** make acids. SO₂ and NOₓ from fuel make acid rain.`,
    'Which oxide makes an acid in water?', 'SO₃', ['Na₂O', 'CaO'], 'Sulfur is a nonmetal. The other two are metal oxides, so they make bases.']);

L('che', GC, 'Bonds, shapes and attractions', [['che', '1, 7, 8 and 10']], /bond between|shape of|polar bonds|Water boils|forces between|Ice floats|Density is|chemical change|Dry ice|differ in electronegativity/i,
  ['How atoms join', `
    - **Ionic**: a metal gives electrons to a nonmetal. The ions attract. Example: NaCl.
    - **Covalent**: two nonmetals share electrons. Example: H₂O.
    - **Metallic**: metal atoms share a sea of loose electrons. This is why metals conduct.
    Look at the difference in electronegativity:
    || Difference | Bond
    | Near 0 | Nonpolar covalent
    | Medium | Polar covalent
    | Large (about 1.8 or more) | Mostly ionic`,
    'What kind of bond joins potassium and bromine?', 'Ionic', ['Nonpolar covalent', 'Metallic'], 'A metal and a nonmetal with a big difference in electronegativity.'],
  ['Shapes of molecules', `
    Electron groups around the central atom push as far apart as they can. Count bonds and lone pairs. A double bond counts as one group.
    || Groups | Lone pairs | Shape | Example
    | 2 | 0 | Linear | CO₂
    | 3 | 0 | Trigonal planar | BF₃
    | 4 | 0 | Tetrahedral | CH₄
    | 4 | 1 | Trigonal pyramidal | NH₃
    | 4 | 2 | Bent | H₂O`,
    'NH₃ has three bonds and one lone pair on nitrogen. Its shape is', 'trigonal pyramidal', ['trigonal planar', 'tetrahedral'], 'Four groups, but one is a lone pair that you do not see in the shape.'],
  ['Polar bonds and polar molecules', `
    In a **polar bond**, one atom pulls the shared electrons harder. That end is slightly negative.
    A **molecule** is polar only if its polar bonds do not cancel.
    > CO₂ is linear. The two C=O bonds pull in opposite directions and cancel, so CO₂ is nonpolar.
    > H₂O is bent. The pulls do not cancel, so water is polar.
    Like dissolves like. Polar and ionic things dissolve in water. Oils do not.`,
    'CCl₄ is a perfect tetrahedron with four polar bonds. The molecule is', 'nonpolar', ['polar', 'ionic'], 'Four equal pulls in balanced directions cancel.'],
  ['Attractions between molecules', `
    These forces hold molecules **next to each other**. They set the boiling point. From weakest to strongest, for molecules of similar size:
    - **Dispersion**: in all molecules. Grows with size.
    - **Dipole–dipole**: between polar molecules.
    - **Hydrogen bond**: when H is bonded to **N, O or F** and is attracted to N, O or F nearby.
    > Water (18 g/mol) boils at 100 °C. H₂S is heavier but is a gas at room temperature. Water has hydrogen bonds. H₂S does not.
    Boiling breaks these attractions. It does not break the bonds inside the molecule.`,
    'Which has the highest boiling point?', 'CH₃OH', ['CH₄', 'CH₃F'], 'CH₃OH has an O–H, so it forms hydrogen bonds. In CH₃F the H is on carbon, not on fluorine.'],
  ['Matter and its changes', `
    - **Physical change**: same substance, new form. Melting, dissolving, cutting. Solid straight to gas, like dry ice, is **sublimation**.
    - **Chemical change**: a new substance forms. Rusting, burning, cooking.
    - **Intensive** property: does not depend on how much you have. Density, boiling point, color.
    - **Extensive** property: depends on the amount. Mass, volume.
    Ice floats because hydrogen bonds hold its molecules in an open pattern, so ice is **less dense** than water.`,
    'Which is a chemical change?', 'Iron rusting', ['Ice melting', 'Sugar dissolving'], 'Rust is a new substance. Melted ice is still water.']);

L('che', GC, 'Moles and reactions', [['che', '3, 4 and 17']], /How many moles|molecular formula|empirical|coefficient|left over|oxidation number|oxidized|Zinc blocks|per 100 mL|equal volumes/i,
  ['The mole', `
    A **mole** is a count, like a dozen: 6.022 × 10²³ things. The **molar mass** is the mass of one mole, in grams. Add it up from the periodic table.
    > H₂O: 2(1) + 16 = 18 g/mol.
    Three roads lead to moles:
    - From grams: **moles = mass ÷ molar mass**.
    - From gas at 0 °C and 1 atm: moles = liters ÷ 22.4.
    - From particles: moles = number ÷ 6.022 × 10²³.
    > 90 g of water ÷ 18 = 5 mol.
    Almost every calculation starts here: turn what you have into moles.`,
    'How many moles are in 88 g of CO₂? (44 g/mol)', '2', ['0.5', '3872'], '88 ÷ 44 = 2.'],
  ['Finding a formula', `
    The **empirical formula** is the simplest ratio of atoms. The **molecular formula** is the real count.
    > A compound is 40.0% C, 6.7% H, 53.3% O. Pretend you have 100 g.
    > C: 40.0 ÷ 12 = 3.33. H: 6.7 ÷ 1 = 6.7. O: 53.3 ÷ 16 = 3.33.
    > Divide by the smallest: 1 : 2 : 1. Empirical formula CH₂O.
    > If the molar mass is 180: CH₂O weighs 30, and 180 ÷ 30 = 6. The molecular formula is C₆H₁₂O₆.`,
    'Empirical formula CH₂, molar mass 42 g/mol. What is the molecular formula?', 'C₃H₆', ['C₂H₄', 'C₄H₈'], 'CH₂ weighs 14, and 42 ÷ 14 = 3.'],
  ['Balancing', `
    Atoms are never lost. Change only the **big numbers in front**, never the small ones inside a formula.
    Good order: metals and carbon first, then hydrogen, then **oxygen last**.
    > C₃H₈ + O₂ → CO₂ + H₂O
    > 3 carbons, so 3CO₂. 8 hydrogens, so 4H₂O. Oxygen on the right: 6 + 4 = 10, so 5O₂.
    > C₃H₈ + 5O₂ → 3CO₂ + 4H₂O
    The big numbers are a recipe in moles: 1 mol of propane needs 5 mol of O₂.`,
    'CH₄ + ? O₂ → CO₂ + 2H₂O. What is the number for O₂?', '2', ['1', '4'], 'The right side has 2 + 2 = 4 oxygen atoms, which is 2 O₂.'],
  ['Which one runs out first', `
    The **limiting reactant** is used up first and stops the reaction. Divide each amount in moles by its big number. The **smallest** result is limiting.
    > 2H₂ + O₂ → 2H₂O with 6 mol H₂ and 2 mol O₂.
    > H₂: 6 ÷ 2 = 3. O₂: 2 ÷ 1 = 2. O₂ is smaller, so O₂ is limiting.
    > Water made: 2 × 2 = 4 mol. H₂ used: 4 mol. H₂ left: 2 mol.
    It is like sandwiches. With 10 slices of bread and 3 eggs, the eggs decide.`,
    'N₂ + 3H₂ → 2NH₃ with 2 mol N₂ and 3 mol H₂. Which is limiting?', 'H₂', ['N₂', 'Neither'], 'N₂: 2 ÷ 1 = 2. H₂: 3 ÷ 3 = 1. The smaller one is limiting.'],
  ['Electrons on the move', `
    **OIL RIG**: oxidation is loss of electrons, reduction is gain. They always happen together.
    > Zn + Cu²⁺ → Zn²⁺ + Cu. Zinc lost 2 electrons, so it was **oxidized**. Copper gained them, so it was **reduced**.
    **Oxidation numbers** track this. Rules, in order:
    - Free element: 0. Simple ion: its charge.
    - O is −2 (but −1 in peroxides such as H₂O₂). H is +1 with nonmetals.
    - The numbers add up to the total charge.
    > KMnO₄: K +1, four O −8, so Mn is +7.
    Zinc on a ship's hull gives up electrons more easily than iron, so it corrodes in place of the steel.`,
    'What is the oxidation number of S in H₂SO₄?', '+6', ['+4', '−2'], '2(+1) + S + 4(−2) = 0, so S = +6.']);

L('che', GC, 'Gases, energy and balance', [['che', '5, 9, 12, 13 and 16']], /atm\b|balloon holds|gas acts|gas behaves|diffuse|ΔH|order in A|catalyst|catalysis|speeds up|entropy|spontaneous|more ammonia|escapes/i,
  ['Gas laws', `
    Use **kelvin** (°C + 273) every time.
    - **Boyle**: same temperature, P₁V₁ = P₂V₂. Squeeze and pressure rises.
    - **Charles**: same pressure, V₁/T₁ = V₂/T₂. Heat and it expands.
    - **Combined**: P₁V₁/T₁ = P₂V₂/T₂.
    - **Avogadro**: equal volumes at the same temperature and pressure hold equal numbers of molecules.
    > 6 L at 27 °C is heated to 127 °C at constant pressure. In kelvin: 300 to 400. V = 6 × 400/300 = 8 L.
    Forgetting to change °C to kelvin gives a wrong answer that may still be among the choices.`,
    'A gas fills 12 L at 1 atm. At 3 atm and the same temperature it fills', '4 L', ['36 L', '9 L'], '1 × 12 = 3 × V, so V = 4.'],
  ['How gases behave', `
    An ideal gas has tiny particles that do not attract each other. Real gases come close at **high temperature and low pressure**, when particles are far apart and fast. They stray most at low temperature and high pressure.
    **Graham's law**: lighter gases move and escape faster. The rate goes as 1 ÷ √(molar mass).
    > H₂ (2) and O₂ (32). √(32 ÷ 2) = √16 = 4. Hydrogen escapes 4 times as fast.`,
    'He is 4 g/mol and CH₄ is 16 g/mol. Helium escapes', 'twice as fast', ['4 times as fast', 'half as fast'], '√(16 ÷ 4) = 2.'],
  ['Heat of reaction', `
    **ΔH** is the heat taken in. **Exothermic** reactions give off heat, so ΔH is negative. **Endothermic** reactions take in heat, so ΔH is positive.
    **Hess's law**: add up steps to get the total.
    - Reverse a step: flip the sign.
    - Double a step: double ΔH.
    > A → C is −200 kJ. B → C is −50 kJ. Want A → B.
    > Keep the first. Reverse the second: C → B is +50 kJ. Add: −200 + 50 = −150 kJ.`,
    'A → B has ΔH = +30 kJ. What is ΔH for B → A?', '−30 kJ', ['+30 kJ', '0 kJ'], 'Going backward flips the sign.'],
  ['Will it happen by itself?', `
    **Entropy** (S) is disorder, or how spread out things are. Solid is low, liquid is higher, gas is highest.
    **ΔG = ΔH − TΔS**. If ΔG is negative, the reaction is **spontaneous**.
    || ΔH | ΔS | Spontaneous
    | − | + | Always
    | + | − | Never
    | + | + | Only at high temperature
    | − | − | Only at low temperature
    > Ice melting has ΔH + and ΔS +. It happens only when it is warm enough.
    Spontaneous does not mean fast. Rusting is spontaneous and slow.`,
    'ΔH is positive and ΔS is negative. The reaction is', 'never spontaneous', ['always spontaneous', 'spontaneous only when hot'], 'Both terms push ΔG up.'],
  ['Speed', `
    Reactions go faster with more concentration, higher temperature, more surface and a **catalyst**. A catalyst gives a path with **lower activation energy**. It is not used up, and it does not change ΔH or where the balance ends.
    - **Homogeneous** catalyst: same phase as the reactants.
    - **Heterogeneous**: different phase, such as solid platinum with gases.
    **Order** tells how rate depends on concentration: rate = k[A]ⁿ.
    > Second order in A. Triple [A] and the rate is 3² = 9 times as fast.`,
    'A reaction is first order in A. You double [A]. The rate', 'doubles', ['is four times as fast', 'does not change'], '2¹ = 2.'],
  ['Equilibrium pushes back', `
    At **equilibrium** the forward and backward reactions run at the same speed. Both sides are present, and amounts stop changing.
    **Le Chatelier**: disturb it and it shifts to undo part of the change.
    || You do this | It shifts
    | Add a reactant | Toward products
    | Remove a product | Toward products
    | Raise the pressure | Toward the side with fewer gas molecules
    | Heat it | In the endothermic direction
    | Add a catalyst | No shift
    > N₂ + 3H₂ ⇌ 2NH₃ + heat. Left has 4 gas molecules, right has 2. More pressure gives more NH₃. More heat gives less.`,
    'In N₂O₄ (colorless) ⇌ 2NO₂ (brown), the forward reaction takes in heat. Heating makes it', 'browner', ['lighter', 'no different'], 'Heat pushes it in the endothermic direction, toward NO₂.']);

L('che', AC, 'Solutions, acids and bases', [['che', '3, 11, 14 and 15']], /M solution|stock acid|pH|buffer|neutralize|ppm|Molality|normality|titrat|litmus|Phenolphthalein|acts as|amphoteric|Lewis|Water gives/i,
  ['Ways to say how strong', `
    || Unit | Meaning
    | Molarity (M) | Moles of solute per **liter of solution**
    | Molality (m) | Moles of solute per **kilogram of solvent**
    | Normality (N) | Molarity × number of H⁺ or OH⁻ each unit gives
    | ppm | Milligrams per liter, in dilute water solutions
    > How many grams of NaOH (40 g/mol) make 500 mL of 0.2 M? Moles = 0.2 × 0.5 = 0.1. Mass = 0.1 × 40 = 4 g.
    > 1 M H₂SO₄ gives two H⁺, so it is 2 N.
    Molality does not change with temperature, because mass does not.`,
    'You dissolve 2 mol of NaCl to make 4 L of solution. The molarity is', '0.5 M', ['2 M', '8 M'], '2 ÷ 4 = 0.5.'],
  ['Dilution', `
    Adding water does not change the moles of solute. So **M₁V₁ = M₂V₂**.
    > You need 200 mL of 1 M acid and have a 10 M stock.
    > 10 × V₁ = 1 × 200, so V₁ = 20 mL. Take 20 mL of stock and add water up to 200 mL.
    Always add **acid to water**, slowly. Mixing gives off heat, and water poured into strong acid can boil and spit.`,
    'How much 6 M stock makes 300 mL of 2 M?', '100 mL', ['900 mL', '50 mL'], '2 × 300 ÷ 6 = 100.'],
  ['The pH scale', `
    **pH = −log[H⁺]**. When [H⁺] is 10⁻³ M, pH is 3.
    - Below 7: acidic. 7: neutral. Above 7: basic (at 25 °C).
    - **pH + pOH = 14**.
    - One step in pH is **10 times** in [H⁺]. pH 3 has 100 times the H⁺ of pH 5.
    > 0.01 M NaOH: [OH⁻] = 10⁻², so pOH = 2 and pH = 12.
    Strong acids split completely. Learn them: HCl, HBr, HI, HNO₃, H₂SO₄ (its first H⁺), HClO₄. Vinegar (acetic acid) is weak: only a few molecules split.
    Acids turn blue litmus red. Bases turn red litmus blue.`,
    'What is the pH of 0.001 M HCl?', '3', ['11', '0.001'], '0.001 = 10⁻³ and HCl is strong, so pH = 3.'],
  ['Acids, bases and partners', `
    - **Brønsted**: an acid **gives** H⁺. A base **takes** H⁺.
    - **Lewis**: an acid **takes** an electron pair. A base **gives** one.
    When an acid loses H⁺, what is left is its **conjugate base**. HCl and Cl⁻ are a pair. So are NH₄⁺ and NH₃.
    Water can do both. It is **amphoteric**.
    > HCO₃⁻ + H₂O → H₂CO₃ + OH⁻. Water lost an H⁺, so here water is the acid.
    > Ag⁺ + 2NH₃ → [Ag(NH₃)₂]⁺. NH₃ gives electron pairs, so Ag⁺ is the Lewis acid.`,
    'In NH₃ + H₂O → NH₄⁺ + OH⁻, ammonia is', 'a base', ['an acid', 'a catalyst'], 'It took an H⁺ from water.'],
  ['Buffers', `
    A **buffer** keeps pH nearly steady when you add a little acid or base. It needs two partners in similar amounts:
    - a **weak acid and its conjugate base**, such as acetic acid and sodium acetate, or
    - a **weak base and its conjugate acid**, such as NH₃ and NH₄Cl.
    One partner soaks up added acid. The other soaks up added base. A strong acid such as HCl cannot make a buffer.
    Your blood is buffered mainly by carbonic acid and bicarbonate, near pH 7.4.
    Adding sodium acetate to acetic acid pushes the acid back together, so the pH **rises**.`,
    'Which pair makes a buffer?', 'HF and NaF', ['HCl and NaCl', 'NaOH and NaCl'], 'HF is a weak acid and F⁻ is its partner. HCl is strong.'],
  ['Titration', `
    You add a base of known strength to an acid until they exactly react. That is the **equivalence point**. An indicator shows when to stop. Phenolphthalein turns pink in base.
    > 25 mL of HCl needs 50 mL of 0.1 M NaOH. Moles of base = 0.1 × 50 = 5 mmol. The acid is 5 ÷ 25 = 0.2 M.
    > H₂SO₄ gives two H⁺, so it needs twice as much NaOH.
    || Mixture | pH at the equivalence point
    | Strong acid + strong base | 7
    | Weak acid + strong base | Above 7
    | Strong acid + weak base | Below 7
    The strong one wins.`,
    'Acetic acid is titrated with NaOH. At the equivalence point the solution is', 'basic', ['neutral', 'acidic'], 'The strong partner is the base.']);

L('che', AC, 'Lab work', [['che', '1, 3, 4 and 11']], /weighings|significant|separates|chromatography|glassware|crystal is dropped|soda|separating oil|percent by mass|collected as|weighs it|hardness|KMnO₄ needs|Ag⁺ → Zn|ppm/i,
  ['Accurate or precise', `
    - **Accurate**: close to the true value.
    - **Precise**: the readings are close to each other.
    > A 5.00-g standard reads 4.61, 4.60, 4.61 g. That is precise but not accurate.
    **Significant figures** show how exact a number is:
    - Zeros in front do not count. 0.00450 has three.
    - Zeros between digits count. 1005 has four.
    - Zeros at the end count if there is a decimal point. 2.50 has three.
    When you multiply, keep as many as the least exact number has.`,
    'How many significant figures are in 0.0306?', '3', ['5', '2'], 'The front zeros do not count. The zero between 3 and 6 does.'],
  ['Separating a mixture', `
    || To separate | Use | It works because of
    | Two liquids that mix | Distillation | Different boiling points
    | Oil and water | Separatory funnel | They do not mix
    | Sand and water | Filtration | Particle size
    | Colors in an ink | Chromatography | How well each dissolves in the moving liquid
    In paper chromatography, the spot that travels **farthest** dissolves best in the solvent and sticks least to the paper.`,
    'Ethanol and water mix completely. How do you separate them?', 'Distillation', ['Separatory funnel', 'Filtration'], 'They boil at different temperatures. Ethanol boils first.'],
  ['The right tool', `
    - **Volumetric flask**: makes one exact volume of solution.
    - **Buret**: delivers a changing, measured volume. Used in titration.
    - **Pipet**: moves one exact small volume.
    - **Graduated cylinder**: measures roughly.
    - **Beaker**: mixes and holds. Not for measuring.
    - **Calorimeter**: measures heat.
    - **Separatory funnel**: splits two layers of liquid.`,
    'You need exactly 250 mL of a standard solution. You use a', 'volumetric flask', ['beaker', 'buret'], 'It has one line for one exact volume.'],
  ['How much will dissolve', `
    - **Unsaturated**: can dissolve more.
    - **Saturated**: holds the most it can.
    - **Supersaturated**: holds too much. Drop in one crystal and the extra solid falls out.
    Heat makes most **solids** dissolve better and **gases** dissolve worse. Warm soda goes flat faster.
    Dissolved particles also change the liquid. They **lower the freezing point** and **raise the boiling point**. That is why salt melts ice.`,
    'A warm soft drink loses its fizz faster because', 'gases dissolve less in warm liquid', ['CO₂ reacts with sugar', 'warm water is less acidic'], 'Solids are the ones that like heat.'],
  ['Finding out how much is there', `
    **Percent by mass** = mass of the part ÷ mass of the whole × 100.
    > Calcium in CaCO₃: 40 ÷ 100 = 40%.
    **Gravimetric analysis**: turn what you want into a solid, dry it and weigh it.
    > 2.87 g of dry AgCl (143.5 g/mol) forms. Chloride is 35.5 ÷ 143.5 of that, about 0.71 g.
    Titrations to know:
    - **EDTA** measures water hardness, which is Ca²⁺ and Mg²⁺.
    - **KMnO₄** measures iron(II). It is purple and turns colorless, so it is its own indicator.`,
    'What is the percent of carbon in CO₂? (C = 12, O = 16)', 'About 27%', ['About 43%', '12%'], '12 ÷ 44 = 0.27.']);

L('che', OC, 'Carbon compounds: names and shapes', [['org', '1, 2, 3, 4, 5, 7 and 20']], /functional group|general formula|C₄H₁₀|IUPAC|highest boiling|chiral|four different|hybridization|fruity|–NH₂|rings plus pi|bond is the|primary alcohol|common name|alkanes get longer|boils higher|strongest acid|cis and trans/i,
  ['Carbon’s four bonds', `
    Carbon always makes **four bonds**. Chains get their names from the number of carbons:
    || 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
    | meth | eth | prop | but | pent | hex | hept | oct
    The ending tells the bonds:
    - **-ane**: single bonds only. CₙH₂ₙ₊₂.
    - **-ene**: a double bond. CₙH₂ₙ.
    - **-yne**: a triple bond. CₙH₂ₙ₋₂.
    > CH₃CH₂CH₃ has three carbons and single bonds: propane, C₃H₈.
    To name a branched chain, find the longest chain, then number from the end nearest the branch.
    > CH₃CH(CH₃)CH₃: longest chain is 3, with a methyl on carbon 2. 2-methylpropane.`,
    'What is the formula of the alkane with 5 carbons?', 'C₅H₁₂', ['C₅H₁₀', 'C₅H₈'], '2 × 5 + 2 = 12.'],
  ['Functional groups', `
    A **functional group** decides how a molecule behaves. Learn these by sight.
    || Group | Class | Ending or example
    | –OH | Alcohol | ethan**ol**
    | –O– | Ether | diethyl ether
    | –CHO | Aldehyde | ethan**al**
    | –CO– | Ketone | propan**one** (acetone)
    | –COOH | Carboxylic acid | ethan**oic acid**
    | –COO– | Ester | fruity smells
    | –NH₂ | Amine | a weak base
    | –CONH– | Amide | the link in proteins
    An aldehyde has its C=O at the **end** of the chain. A ketone has it in the **middle**.`,
    'CH₃COCH₃ has a C=O between two carbons. It is', 'a ketone', ['an aldehyde', 'an ester'], 'C=O in the middle means ketone. This one is acetone.'],
  ['Hybridization and bond strength', `
    Count the electron groups around an atom: each bond (single, double or triple) is one, each lone pair is one.
    || Groups | Hybrid | Angle | Example
    | 4 | sp³ | About 109.5° | CH₄, also O in H₂O
    | 3 | sp² | 120° | C=C
    | 2 | sp | 180° | C≡C
    Every single bond is a sigma bond. A double bond is a sigma and a **pi** bond. A triple bond is a sigma and two pi bonds.
    More bonds pull atoms closer: **triple is the shortest and strongest**.
    Rings plus pi bonds = (2C + 2 − H) ÷ 2.
    > C₆H₁₀: (12 + 2 − 10) ÷ 2 = 2.`,
    'What is the hybridization of carbon in CH₂=CH₂?', 'sp²', ['sp³', 'sp'], 'Each carbon has three groups: two H and one double bond.'],
  ['Same formula, different molecule', `
    **Isomers** have the same formula but are not the same.
    - **Structural**: atoms joined in a different order. Butane and 2-methylpropane are both C₄H₁₀.
    - **Cis–trans**: a double bond cannot turn. If each end has two different groups, they can be on the same side (cis) or opposite sides (trans). 2-butene can do this. 1-butene cannot.
    - **Mirror images** (enantiomers): need a **chiral** carbon, one with **four different groups**, like your left and right hands.`,
    'Which carbon is chiral?', 'One bonded to H, OH, CH₃ and COOH', ['One bonded to H, H, CH₃ and OH', 'One bonded to three CH₃ and OH'], 'All four groups must be different. That one is lactic acid.'],
  ['Predicting properties', `
    **Boiling point** rises with stronger attractions:
    - –OH and –COOH form hydrogen bonds, so alcohols and acids boil high.
    - Longer chains boil higher. Branched chains boil lower.
    - A cis form is often polar, so it can boil higher than the trans form.
    **Acid strength**: carboxylic acids are stronger than phenols, and phenols are stronger than alcohols. Groups that pull electrons, like –NO₂, make an acid stronger. Groups that give electrons make it weaker.
    **Primary, secondary, tertiary**: count the carbons attached to the carbon that holds the –OH.
    > 1-butanol is primary. 2-butanol is secondary.`,
    'Which boils highest?', 'Ethanol, CH₃CH₂OH', ['Propane, CH₃CH₂CH₃', 'Dimethyl ether, CH₃OCH₃'], 'All weigh about the same. Only ethanol forms hydrogen bonds with itself.']);

L('che', OC, 'Carbon compounds: reactions', [['org', '7, 8, 16, 17, 19 and 21']], /ester|bromine|oxidation|hydrogenation|HBr|soap|Tollens|Lucas|brominated|Grignard|Aldehydes|amine join|iodoform|Benzene|pi electrons|common name/i,
  ['Double bonds add', `
    An alkene opens its double bond and **adds** two pieces, one to each carbon.
    - + H₂ with a metal: alkane. This is **hydrogenation**.
    - + Br₂: the orange color disappears. This is the **test for C=C**.
    - + HBr or H₂O: H goes on one carbon, the rest on the other.
    **Markovnikov's rule**: H goes to the carbon that already has **more H**.
    > CH₃CH=CH₂ + HBr. The end carbon has more H, so it gets the H. Br goes in the middle: 2-bromopropane.`,
    'A liquid makes bromine water lose its color at once. It probably has', 'a double bond', ['only single bonds', 'an –OH group'], 'Alkanes do not react with bromine water in the dark.'],
  ['Oxidizing alcohols', `
    || Alcohol | Oxidizes to
    | Primary | Aldehyde, then carboxylic acid
    | Secondary | Ketone, and stops
    | Tertiary | No reaction
    > Ethanol becomes ethanal, then ethanoic acid. This is how wine turns to vinegar.
    The **Lucas test** (HCl and ZnCl₂) sorts alcohols by speed. Tertiary turns cloudy at once, secondary takes a few minutes, and primary does not react at room temperature.`,
    '2-propanol is a secondary alcohol. Oxidation gives', 'a ketone', ['an aldehyde', 'a carboxylic acid'], 'Secondary alcohol to ketone. Here it is acetone.'],
  ['Acids make esters and amides', `
    Two molecules join and lose water:
    - Acid + **alcohol** → **ester** + water. An acid catalyst helps.
    - Acid + **amine** → **amide** + water. This is the peptide bond.
    Water can split them again. That is hydrolysis.
    **Soap**: heat a fat (three esters on glycerol) with NaOH. You get glycerol and soap. This is **saponification**.`,
    'Acetic acid and ethanol react. The products are', 'an ester and water', ['an amide and water', 'a ketone and hydrogen'], 'Acid plus alcohol gives ethyl acetate, which smells of nail polish remover.'],
  ['Benzene likes to stay benzene', `
    Benzene's **6 pi electrons** are spread evenly around the ring. That makes it very stable. So benzene does not add like an alkene. It **substitutes**: one H is swapped for another group. The ring seeks electron-poor partners, so this is electrophilic substitution.
    A group already on the ring steers the next one:
    || Goes to ortho and para | Goes to meta
    | –OH, –NH₂, –CH₃ (they give electrons) | –NO₂, –COOH, –CHO (they pull electrons)
    Halogens are the odd case: ortho and para, but slower.
    Names to know: toluene has –CH₃, phenol has –OH, aniline has –NH₂.`,
    'Phenol is brominated. Where does Br go?', 'Ortho and para', ['Meta', 'It replaces the OH'], '–OH gives electrons to the ring, so it directs ortho and para.'],
  ['Aldehydes, ketones and tests', `
    The carbon of a C=O is slightly positive, so electron-rich molecules attack it. **Aldehydes react faster** than ketones because they are less crowded.
    A **Grignard reagent** (RMgBr) adds its R group:
    - + CO₂, then acid: carboxylic acid
    - + formaldehyde: primary alcohol
    - + another aldehyde: secondary alcohol
    - + ketone: tertiary alcohol
    Two tests:
    - **Tollens**: aldehydes make a silver mirror. Ketones do not.
    - **Iodoform**: a CH₃ next to C=O gives a yellow solid. Acetone does.`,
    'A sample gives a silver mirror with Tollens’ reagent. It is', 'an aldehyde', ['a ketone', 'an alkane'], 'Aldehydes are easy to oxidize. Ketones are not.']);

L('che', 'Biochemistry', 'The molecules of life', [['org', '25 to 29'], ['bio', '3 and 6']], null,
  ['Sugars', `
    The simplest are **monosaccharides**: glucose, fructose, galactose. Two of them joined make a **disaccharide**:
    - Sucrose = glucose + fructose
    - Lactose = glucose + galactose
    - Maltose = glucose + glucose
    Long chains of glucose are **polysaccharides**. Plants store **starch**. Animals store **glycogen** in liver and muscle. **Cellulose** builds plant walls. Its β links are ones our enzymes cannot cut, so it is fiber.
    Benedict's solution turns brick-red with **reducing sugars** such as glucose. Sucrose is not one.`,
    'Which is a storage sugar in human liver?', 'Glycogen', ['Starch', 'Cellulose'], 'Animals store glycogen, plants store starch.'],
  ['Proteins', `
    Proteins are chains of **amino acids** joined by **peptide bonds**. Each bond that forms releases one water.
    || Level | What it is
    | Primary | The order of amino acids
    | Secondary | Local folds: α-helix, β-sheet
    | Tertiary | The full 3-D shape of one chain
    | Quaternary | Several chains together, as in hemoglobin (4)
    Shape decides function. Heat or acid **denatures** a protein: it unfolds, but the order of amino acids stays. That is a boiled egg.
    At its **isoelectric point**, an amino acid has no net charge. Two cysteines can form an S–S bond, which hair waving breaks and remakes.`,
    'Which level does boiling an egg leave alone?', 'Primary', ['Secondary', 'Tertiary'], 'Heat breaks folds, not peptide bonds.'],
  ['Fats and other lipids', `
    All lipids share one thing: they **do not dissolve well in water**.
    - **Triglyceride**: glycerol with three fatty acids. The main energy store in fat tissue.
    - **Phospholipid**: two fatty acids and a phosphate. Builds membranes.
    - **Steroid**: four rings. Cholesterol, sex hormones.
    **Saturated** fats have only single bonds. The chains are straight, pack closely and are solid. **Unsaturated** fats have double bonds that bend the chain, so they stay liquid.`,
    'Why is olive oil liquid at room temperature?', 'Double bonds bend its chains', ['It has no fatty acids', 'It dissolves in water'], 'Bent chains cannot pack tightly.'],
  ['Enzymes and their limits', `
    - Each enzyme has a favorite pH and temperature. **Pepsin** in the stomach works best near pH 2.
    - Add more substrate and the rate rises, then levels off, because **every active site is busy**.
    - **Feedback inhibition**: the last product of a pathway slows an early enzyme. The cell stops making what it has enough of.
    Many enzymes need helpers. **Coenzymes** are often made from vitamins. NAD⁺ comes from vitamin B₃.`,
    'Enzyme rate stops rising even though you add more substrate. Why?', 'All the active sites are full', ['The enzyme has been used up', 'The substrate became an inhibitor'], 'This is saturation. Only more enzyme would raise the top rate.'],
  ['Pathways by name', `
    || Pathway | What it does
    | Glycolysis | Glucose to 2 pyruvate
    | Glycogenesis | Builds glycogen
    | Glycogenolysis | Breaks glycogen down
    | Gluconeogenesis | Makes new glucose from amino acids and others
    | Beta-oxidation | Cuts fatty acids two carbons at a time into acetyl-CoA
    | Transamination | Moves an amino group
    | Pentose phosphate | Makes ribose and NADPH
    Read the name in parts: glyco- (glycogen) or gluco- (glucose), neo- (new), -genesis (making), -lysis (breaking).
    **NADPH** is for building. **NADH** is for making ATP.`,
    'During a long fast the liver makes new glucose from amino acids. This is', 'gluconeogenesis', ['glycogenesis', 'glycolysis'], 'Gluco-neo-genesis: glucose, new, making.'],
  ['Nucleic acids and vitamins', `
    DNA and RNA are chains of **nucleotides**: sugar, phosphate, base. DNA has deoxyribose and T. RNA has ribose and U. **ATP** is a nucleotide too. It is the cell's ready energy.
    || Vitamin | Too little causes
    | A | Night blindness
    | B₁ (thiamine) | Beriberi
    | B₃ (niacin) | Pellagra
    | C | Scurvy: bleeding gums, slow healing
    | D | Rickets: soft bones
    | K | Slow clotting
    **A, D, E and K** dissolve in fat and are stored. The B vitamins and C dissolve in water.`,
    'Bleeding gums and slow wound healing point to a lack of', 'vitamin C', ['vitamin A', 'vitamin D'], 'Vitamin C is needed to make collagen.']);
})(NMAT);
