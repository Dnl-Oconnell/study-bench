/* EEN1029: 2026 August resit (parts that differ from the 2025/2026 papers) and selected parts of the 2019/20 EE319 paper
   (the predecessor module, Dr Noel Murphy). No official solutions for either; worked by Claude, numbers checked in code.
   Resit parts identical to earlier papers are pulled into the resit set by alias in mod_ems_tut.js. */
(function(){
const R = String.raw;
const T = STUDY.content.ems = STUDY.content.ems || { topics: [] };
function add(id, q){ const t = T.topics.find(x => x.id === id); if (t) t.questions.push(q); }

/* ---------- 2026 August resit ---------- */
add("acpower", {src:"Resit 2026 Q1(a)", see:[3], q:R`Explain the difference between instantaneous power and real power, with a formula relating them. On one set of axes each, sketch both over one ac cycle for (i) a purely resistive load and (ii) a purely inductive load.`,
  hint:"p(t) = v(t)i(t) oscillates at twice the supply frequency. Where does its mean sit in each case?",
  sol:R`<p>Instantaneous power is the product at one instant, $p(t) = v(t)\,i(t)$; it varies over the cycle at $2f$. Real power is its mean over a cycle: $P = \langle p(t)\rangle = \frac1T\int_0^T v\,i\,dt = V_{rms}I_{rms}\cos\theta$.</p>
  <p><b>(i) Resistive</b> ($\theta = 0$): $p(t) = V_mI_m\cos^2\omega t$ swings between 0 and $V_mI_m$, never negative. $P$ is a flat line at $V_mI_m/2 = V_{rms}I_{rms}$, halfway up.</p>
  <p><b>(ii) Inductive</b> ($\theta = 90^\circ$): $p(t) = \tfrac12V_mI_m\sin2\omega t$ swings equally positive and negative (energy stored in the field, then returned). $P$ is a flat line at <b>0</b>.</p>`,
  ans:"P = ⟨v(t)i(t)⟩ = V_rms I_rms cos θ; resistive: p ≥ 0, P = V_rms I_rms; inductive: p symmetric about 0, P = 0", prov:"Worked by Claude; no official solution is available."});
add("acpower", {src:"Resit 2026 Q1(b)", see:[4,3,2], q:R`An $R$–$L$ series circuit is fed from 7.07 V rms at 50 Hz. The scope plot (legend omitted) shows $V_{pp} = 20$ V and $I_{pp} = 200$ mA; the solid trace peaks at 5 ms and the dashed trace at 7.5 ms. Which trace is $v(t)$? Find the power angle, $S$, $Q$, $P$, the reactance and the inductance.`,
  hint:"In an R–L circuit the current lags. Then θ = (Δt/T)·360°, rms from p-p, Q = I²X, X = ωL.",
  sol:R`<p>R–L is inductive, so the current lags the voltage. The dashed trace peaks 2.5 ms after the solid one, so <b>solid = $v(t)$</b>, dashed = $i(t)$.</p>
  <p>$\theta = \dfrac{2.5}{20}\times360^\circ = 45^\circ$. $V = 20/(2\sqrt2) = 7.07$ V, $I = 0.2/(2\sqrt2) = 70.7$ mA.</p>
  <p>$S = VI = 0.500$ VA, $P = S\cos45^\circ = 0.354$ W, $Q = S\sin45^\circ = 0.354$ var.</p>
  <p>$X = Q/I^2 = 0.354/0.0707^2 = 70.7$ Ω; $L = X/(2\pi f) = 70.7/314.2 = 225$ mH.</p>
  <p class="small">Same numbers as Exam 2025 Q1(b); the resit adds the "which trace" step.</p>`,
  ans:"Solid = v(t); 45°, 0.5 VA, 0.354 var, 0.354 W, 70.7 Ω, 225 mH", prov:"Worked by Claude; no official solution is available. Numbers checked in code."});
add("transformers", {src:"Resit 2026 Q2(a)", see:[2], q:R`In the real transformer model, explain the physical phenomena represented by (i) the magnetising inductance $L_M$, (ii) the core loss resistance $R_C$, and (iii) the leakage inductances $L_1$ and $L_2$.`,
  hint:"Finite permeability; hysteresis and eddy currents; flux that doesn't link both windings.",
  sol:R`<p><b>(i) $L_M$</b>: the core has finite permeability (non-zero reluctance), so a magnetising current is needed to set up the working flux. It flows even with no load, is in phase with the flux and lags the voltage by 90°. The real B–H relationship saturates; the model treats it as linear.</p>
  <p><b>(ii) $R_C$</b>: power lost in the core. <b>Hysteresis</b>: the domains are reversed every cycle, costing the area of the B–H loop per cycle. <b>Eddy currents</b>: emfs induced in the iron drive circulating currents that heat it ($I^2R$).</p>
  <p><b>(iii) $L_1$, $L_2$</b>: leakage flux, the part of each winding's flux that closes through the air instead of linking the other winding. It stores and returns energy each cycle without transferring it, so it appears as a series inductance in each winding.</p>`,
  ans:"L_M: magnetising (finite core permeability); R_C: hysteresis + eddy losses; L₁, L₂: leakage flux", prov:"Worked by Claude; no official solution is available."});
add("transformers", {src:"Resit 2026 Q2(c)", see:[2,5], q:R`Which single element of the real transformer model is most affected by using a laminated core? Would the losses associated with it increase or decrease, and would its value be greater or lower than for an equivalent solid core? Justify.`,
  hint:"Laminations cut eddy-current paths. Core loss at a given voltage is V²/R_C.",
  sol:R`<p>$R_C$, the core-loss resistance. Thin insulated laminations break up the paths the eddy currents circulate in, so the <b>eddy-current loss decreases</b>.</p>
  <p>Core loss at a given voltage is $P_{core} = V^2/R_C$, so a smaller loss at the same voltage means a <b>greater</b> $R_C$ than for a solid core.</p>`,
  ans:"R_C: losses decrease, R_C greater", prov:"Worked by Claude; no official solution is available."});
add("sigcond", {src:"Resit 2026 Q3(a)", see:[4], q:R`A Hall-effect quadrature encoder powered from 9 V outputs 0–9 V on each channel. Each output reaches an ESP32 pin (allowed input 0–3.3 V) through $R_1$ in series with $R_2$ to ground (and $R_3$/$R_4$ on channel B). Explain the purpose of $R_1$ and $R_2$ and choose values.`,
  hint:"A divider with R₂/(R₁+R₂) ≤ 3.3/9 = 0.367, still well above the HIGH threshold.",
  sol:R`<p>$R_1$ and $R_2$ form a potential divider that scales the 0–9 V encoder signal down to the ESP32's 0–3.3 V range, without changing its shape or timing, so the pin's maximum isn't exceeded.</p>
  <p>Need $\dfrac{R_2}{R_1+R_2} \le \dfrac{3.3}{9} = 0.367$. With $R_1 = 10$ kΩ and $R_2 = 5.6$ kΩ: $9\times\dfrac{5.6}{15.6} = 3.23$ V, below 3.3 V but well above the ESP32 HIGH threshold (about 2.5 V). The divider draws $9/15.6\text{ k} = 0.58$ mA, small for the encoder but far above the pin's leakage current. Same values for $R_3$/$R_4$.</p>`,
  ans:"Divider 9 V → ≤ 3.3 V; e.g. R₁ = 10 kΩ, R₂ = 5.6 kΩ → 3.23 V", prov:"Worked by Claude; no official solution is available. Numbers checked in code."});
add("encoders", {src:"Resit 2026 Q3(c)", see:[3,4,1], q:R`The given code increments <code>position</code> on each RISING edge of channel A only (8 pulses/rev per channel). Adapt it so <code>position</code> <b>decreases</b> clockwise and <b>increases</b> anti-clockwise, with the highest possible angular resolution.`,
  hint:"Interrupt on CHANGE on both channels; compare the previous and current (A, B) state. Note the sign is the opposite of the 2026 paper.",
  sol:R`<p>Attach <code>CHANGE</code> interrupts to <b>both</b> A and B, so every edge of both channels is counted: 4 × 8 = <b>32 counts/rev</b> (11.25° per count) instead of 8. In the ISR, form the 4-bit code (previous AB, current AB) and look up +1, −1 or 0. Taking clockwise as A leading B (00 → 10 → 11 → 01), those transitions give −1 and the reverse ones +1.</p>
<pre>const int ENCODER_A = 14;
const int ENCODER_B = 15;
volatile long position = 0;
volatile uint8_t prevAB = 0;
// index = (prevAB &lt;&lt; 2) | nowAB; CW (A leads B) = -1, CCW = +1
const int8_t QDEC[16] = { 0,+1,-1, 0,  -1, 0, 0,+1,  +1, 0, 0,-1,  0,-1,+1, 0 };

void setup() {
  pinMode(ENCODER_A, INPUT);
  pinMode(ENCODER_B, INPUT);
  prevAB = (digitalRead(ENCODER_A) &lt;&lt; 1) | digitalRead(ENCODER_B);
  attachInterrupt(digitalPinToInterrupt(ENCODER_A), encoderISR, CHANGE);
  attachInterrupt(digitalPinToInterrupt(ENCODER_B), encoderISR, CHANGE);
}
void loop() { }

void IRAM_ATTR encoderISR() {
  uint8_t nowAB = (digitalRead(ENCODER_A) &lt;&lt; 1) | digitalRead(ENCODER_B);
  position += QDEC[(prevAB &lt;&lt; 2) | nowAB];
  prevAB = nowAB;
}</pre>
  <p>Keep the ISR short; <code>position</code> is <code>volatile</code> because it changes inside the ISR. If your sketch in (b) has B leading A for clockwise, swap the signs.</p>`,
  ans:"CHANGE on A and B, state table, CW −1 / ACW +1: 32 counts/rev", prov:"Worked by Claude; no official solution is available. Lookup table checked transition by transition in code."});
add("drive", {src:"Resit 2026 Q4(a)", see:[0,3], q:R`A 12 V bipolar stepper on an SN754410 (ESP32 $V_{OH} = 3.3$ V, 1 kΩ series resistors on the inputs; coil end A on 1Y, B on 2Y). The motor is held at Step 1 of the full-step table ($V_{A-B}$ +, $V_{C-D}$ +). Find the voltage to ground at (i) 1A, (ii) 2A, (iii) 1Y, (iv) 2Y. Justify.`,
  hint:"V_A−B positive means A high and B low. Each Y output copies its A input, switched to V_CC2 when enabled.",
  sol:R`<p>$V_{A-B}$ positive needs A (on 1Y) high and B (on 2Y) low. With the bridge enabled, each output follows its input: HIGH in gives $V_{CC2}$ out, LOW gives 0 V.</p>
  <p>(i) 1A = <b>3.3 V</b> (ESP32 HIGH; the input draws negligible current, so no drop across the 1 kΩ). (ii) 2A = <b>0 V</b>. (iii) 1Y ≈ <b>12 V</b> ($V_{CC2}$; in practice about 1–1.5 V less because of the output transistor drop). (iv) 2Y ≈ <b>0 V</b>.</p>`,
  ans:"1A = 3.3 V, 2A = 0 V, 1Y ≈ 12 V, 2Y ≈ 0 V", prov:"Worked by Claude; no official solution is available."});
add("drive", {src:"Resit 2026 Q4(b)", see:[3,4], q:R`A 1.8° bipolar stepper on an SN754410 (stepping 1 → 2 → 3 → 4 is clockwise). Adapt the code to (1) turn 20 steps anti-clockwise, (2) stop for 2 s, (3) turn one rotation clockwise at 2 rpm, (4) stop.`,
  hint:"200 steps/rev. At 2 rpm one rotation takes 30 s, so 30 000 ms / 200 = 150 ms per step.",
  sol:R`<p>200 steps per rotation; at 2 rpm, 30 s per rotation, so 150 ms per step.</p>
<pre>void setup() {
  /* lines 10-16 unchanged: pinModes, enableHbridge(false) */
  rotate(-1, 20, 10);       // 1. 20 steps CCW
  delay(2000);              // 2. stop 2 s (coils energised: holds position)
  rotate(+1, 200, 150);     // 3. 1 rev CW at 2 rpm
  enableHbridge(false);     // 4. stop
}
void loop() { }

void rotate(int dir, long steps, unsigned int ms) {
  for (long i = 0; i &lt; steps; i++) {
    position += dir;
    switch (((position % 4) + 4) % 4) {
      case 0: set_output_pins(1,0,1,0); break;  // Step 1: A+ C+
      case 1: set_output_pins(0,1,1,0); break;  // Step 2: A- C+
      case 2: set_output_pins(0,1,0,1); break;  // Step 3: A- C-
      case 3: set_output_pins(1,0,0,1); break;  // Step 4: A+ C-
    }
    delay(ms);
  }
}</pre>`,
  ans:"200 steps/rev; 20 steps CCW, wait 2 s, 200 steps CW at 150 ms/step", prov:"Worked by Claude; no official solution is available. Mirrors the posted 2026 solution with the directions and speed changed."});

/* ---------- EE319 2019/20 (predecessor module), selected parts ---------- */
add("transformers", {src:"Exam 2020 (EE319) Q1(c)", see:[1], q:R`A 1 mH inductor with 0.5 Ω dc resistance is connected to the secondary of an ideal transformer. With a capacitor in series with the primary, the combination must look like a pure 100 Ω resistance to a 115 V ac, 400 Hz source. (i) Draw the circuit. (ii) Find the turns ratio and the capacitance.`,
  hint:"An ideal transformer reflects Z by a² = (N₁/N₂)². Match the resistance, then cancel the reflected reactance with the capacitor.",
  sol:R`<p><b>(i)</b> Source → series capacitor $C$ → primary of the ideal transformer ($N_1:N_2$) → secondary loaded by $0.5$ Ω in series with 1 mH.</p>
  <p><b>(ii)</b> $X_L = 2\pi(400)(10^{-3}) = 2.513$ Ω. Referred to the primary: $Z' = a^2(0.5 + j2.513)$.</p>
  <p>Resistance: $0.5a^2 = 100 \Rightarrow a^2 = 200$, $a = N_1/N_2 = 14.1$ (step-down, about 14.1 : 1).</p>
  <p>Reflected reactance: $200\times2.513 = 502.7$ Ω inductive, which the capacitor must cancel: $X_C = 502.7$ Ω, so</p>
  $$C = \frac{1}{2\pi(400)(502.7)} = 0.79\ \mu\text{F}$$`,
  ans:"N₁:N₂ ≈ 14.1 : 1; C ≈ 0.79 µF", prov:"Worked by Claude; no solution is available. Numbers checked in code."});
add("magnetics", {src:"Exam 2020 (EE319) Q2(b)", see:[3], q:R`(i) Briefly explain the origin of the overall shape of the B–H hysteresis loop of a soft magnetic material such as an iron alloy. (ii) How is the loop related to the energy lost in the core of a real transformer?`,
  hint:"Domains aligning, then saturating; lagging behind H on the way back.",
  sol:R`<p><b>(i)</b> The material is made of magnetic domains. As H rises the domains aligned with it grow and rotate, so B rises steeply (high permeability) until nearly all are aligned and B levels off: <b>saturation</b>. When H is reduced the domain walls don't move back freely, so B lags behind H: at H = 0 some <b>remanent</b> flux $B_r$ remains, and a reverse <b>coercive</b> field $H_c$ is needed to bring B to zero. Doing this both ways traces the closed loop. A soft material has a narrow loop (low $H_c$).</p>
  <p><b>(ii)</b> The area of the loop is the energy lost per unit volume per cycle in reversing the domains. Hysteresis loss therefore scales with loop area × core volume × frequency; it is part of what $R_C$ models. Soft materials are chosen because their narrow loops keep this small.</p>`,
  ans:"Domain alignment → saturation; lag gives remanence and coercivity; loss per cycle = loop area × volume", prov:"Worked by Claude; no solution is available."});
add("transformers", {src:"Exam 2020 (EE319) Q2(c)", see:[2,3,4], q:R`A 50 Hz, 2.5 kVA, 230/110 V rms transformer: magnetising branch ($X_m = 40$ kΩ ∥ $R_c = 200$ kΩ) across the primary terminals, then $R_1 = 10$ Ω, $X_1 = 5$ Ω in series with the ideal transformer, and $R_2 = 5$ Ω, $X_2 = 2.5$ Ω on the secondary side. 230 V is applied to the primary. (i) Secondary open circuit: find the primary current and the power dissipated. (ii) Secondary short circuited: find the primary current, whether it exceeds the rating, and the power dissipated.`,
  hint:"(i) Only the shunt branch carries current. (ii) Refer R₂ and X₂ to the primary with a² = (230/110)².",
  sol:R`<p><b>(i)</b> With the secondary open, $R_1$ and $X_1$ carry nothing; the current is the shunt-branch current:</p>
  $$I = 230\sqrt{\left(\tfrac{1}{200\text{k}}\right)^2 + \left(\tfrac{1}{40\text{k}}\right)^2} = 5.86\ \text{mA},\qquad P = \frac{230^2}{200\text{k}} = 0.26\ \text{W}$$
  <p><b>(ii)</b> $a = 230/110 = 2.09$, $a^2 = 4.37$. Referred: $R_2' = 21.9$ Ω, $X_2' = 10.9$ Ω.</p>
  <p>$Z = (10 + 21.9) + j(5 + 10.9) = 31.9 + j15.9$ Ω, $|Z| = 35.6$ Ω, so $I = 230/35.6 = 6.46$ A (the shunt branch adds only 6 mA).</p>
  <p>Rated primary current $= 2500/230 = 10.9$ A, so 6.46 A does <b>not</b> exceed the rating.</p>
  <p>$P = I^2(R_1 + R_2') = 6.46^2\times31.9 = 1.33$ kW (plus 0.26 W in $R_c$), all dissipated as heat in the windings.</p>`,
  ans:"(i) 5.86 mA, 0.26 W; (ii) 6.46 A < 10.9 A rated, ≈ 1.33 kW", prov:"Worked by Claude; no solution is available. Numbers checked in code."});
add("dcmotors", {src:"Exam 2020 (EE319) Q3(b)", see:[2,5], q:R`(i) Draw the two-part equivalent circuit of a dc motor with a wire-wound field coil, labelling each element. (ii) Explain the role of the magnetisation curve. (iii) Explain what each of $E_A = K\phi\omega_m$, $T_{dev} = K\phi I_A$ and $P_{dev} = E_AI_A = T_{dev}\omega_m$ tells us about the motor.`,
  hint:"Field circuit and armature circuit. The curve links field current to flux (and so to E_A).",
  sol:R`<p><b>(i)</b> <b>Field circuit</b>: $V_F$ across the field winding resistance $R_F$ and inductance $L_F$ (often with an adjustable $R_{adj}$), carrying $I_F$. <b>Armature circuit</b>: $V_T$ across the armature resistance $R_A$ in series with the internal generated voltage $E_A$, carrying $I_A$ (brush drop sometimes shown). They are coupled only through the flux.</p>
  <p><b>(ii)</b> The magnetisation curve plots $E_A$ (or flux) against field current at a fixed speed. Because the iron saturates it is non-linear, so it is used to find the actual flux, and hence $E_A$, for a given $I_F$; it also gives $E_A$ at any other speed by scaling with $\omega_m$.</p>
  <p><b>(iii)</b> $E_A = K\phi\omega_m$: the back emf rises with speed and flux, so at a given supply the speed settles where $E_A$ nearly balances $V_T$; weakening the field raises the speed. $T_{dev} = K\phi I_A$: torque is set by armature current, so a heavier load draws more current. $P_{dev} = E_AI_A = T_{dev}\omega_m$: the electrical power absorbed by the back emf is exactly the mechanical power developed (energy conversion).</p>`,
  ans:"Field + armature circuits; magnetisation curve gives E_A (flux) vs I_F; speed ∝ E_A/φ, torque ∝ φI_A, E_AI_A = Tω", prov:"Worked by Claude; no solution is available."});
add("sigcond", {src:"Exam 2020 (EE319) Q4(c)", q:R`Ground loops, capacitive coupling and transformer (inductive) coupling are common ways for sensor signals to pick up noise. Outline ways to reduce each.`,
  hint:"One ground point; screens; small loop areas and twisting.",
  sol:R`<p><b>Ground loops</b>: ground the system at a single point (star earth) so no loop exists for currents to circulate; or break the loop with a differential/instrumentation amplifier, an isolation amplifier or an optocoupler.</p>
  <p><b>Capacitive (electric) coupling</b>: put the signal lines in an earthed screen (shield grounded at one end only), keep them away from high-voltage or fast-switching lines, keep impedances low and use differential inputs.</p>
  <p><b>Inductive (magnetic) coupling</b>: minimise the loop area of the signal pair by twisting the wires (pickup in alternate twists cancels), route away from transformers, motors and mains cables, cross them at right angles, and use magnetic (high-permeability) shielding where needed.</p>`,
  ans:"Single-point ground / isolation; earthed screens; twisted pairs and separation", prov:"Worked by Claude; no solution is available."});
add("acmotors", {src:"Exam 2020 (EE319) Q5(a)", see:[2,4], q:R`(i) Compare and contrast brushless dc motors and stepper motors. (ii) Explain the differences between unipolar and bipolar stepper windings. (iii) Explain the difference in principle between ac induction motors and synchronous ac motors.`,
  hint:"(ii) Centre tap vs full winding. (iii) Slip.",
  sol:R`<p><b>(i)</b> Both are brushless, with a permanent-magnet (or reluctance) rotor driven by electronically switched stator coils. A <b>BLDC</b> motor commutates in closed loop from rotor position (Hall sensors or back emf), so it spins smoothly and efficiently at high speed. A <b>stepper</b> is driven open loop through discrete steps (e.g. 1.8°), so position is known by counting steps, with high holding torque at rest, but it runs hotter, can resonate, and loses steps silently if overloaded.</p>
  <p><b>(ii)</b> <b>Unipolar</b>: each phase winding is centre-tapped to the supply, and each half is switched to ground, so current only ever flows one way in each half; simple drive (four low-side switches), but only half the copper is used at once, giving less torque. <b>Bipolar</b>: one winding per phase with no tap, and the current is reversed through it by an H-bridge; more complex drive, but the whole winding is used, giving about 40% more torque for the same size.</p>
  <p><b>(iii)</b> Both have a rotating stator field at synchronous speed $n_s = 120f/p$. In an <b>induction</b> motor the rotor field is <b>induced</b>: the rotor must turn slower than the field (slip) so that the field cuts the rotor conductors and induces currents; the speed falls slightly with load. In a <b>synchronous</b> motor the rotor has its own field (permanent magnets or a dc-fed winding) that locks to the rotating field, so it turns at exactly synchronous speed whatever the load (up to pull-out), and it isn't self-starting without help.</p>`,
  ans:"BLDC closed loop smooth vs stepper open-loop steps; unipolar centre-tapped vs bipolar H-bridge; induction needs slip, synchronous locks at n_s", prov:"Worked by Claude; no solution is available."});
add("triacs", {src:"Exam 2020 (EE319) Q5(b)", see:[0,5,6], q:R`(i) Explain what a thyristor (SCR) is and how it operates. (ii) Outline an analogue duty-cycle (phase) control circuit using a thyristor to give variable speed control of a brushed dc motor.`,
  hint:"PNPN, three modes, latching. For (ii): RC phase-shift network into the gate, on a rectified supply.",
  sol:R`<p><b>(i)</b> A four-layer PNPN device with anode, cathode and gate: a controlled rectifier. Three modes: <b>reverse blocking</b> (cathode positive), <b>forward blocking</b> (anode positive but no gate current), and <b>forward conducting</b> once a gate pulse is applied (or the breakover voltage is exceeded). It behaves like a PNP/NPN transistor pair with positive feedback, so once triggered it <b>latches</b> on and the gate loses control; it turns off only when the anode current falls below the holding current, e.g. at the ac zero crossing.</p>
  <p><b>(ii)</b> Feed the motor from the ac mains in series with the SCR (or through a bridge rectifier so both half-cycles are used). A potentiometer and capacitor form an RC phase-shift network across the supply; the capacitor voltage feeds the gate through a DIAC or trigger diode. Each half-cycle the capacitor charges, and when it reaches the trigger voltage the SCR fires; it then conducts until the current falls to zero at the end of the half-cycle. Turning the pot changes the RC time constant and so the firing angle: fire early for a large average voltage (fast), late for a small one (slow). Add a freewheeling diode across the motor for its inductance, and a snubber across the SCR.</p>`,
  ans:"PNPN latching switch, off below I_H; RC-pot phase shift sets firing angle → average motor voltage", prov:"Worked by Claude; no solution is available."});
})();
