/* EEN1020 tutorial sheets: questions live on the topic pages and are gathered here by source */
(function(){
const T = STUDY.content.ssc = STUDY.content.ssc || { topics: [] };
T.tutorials = [
 { id:"lap", short:"1L", title:"Tutorial 1: Solving ODEs with Laplace Transforms", note:"Worked solutions posted", fromTopics:"Laplace Tutorial ", intro:"Distinct, repeated and quadratic factors, non-zero initial conditions, and filter identification." },
 { id:"zt", short:"1Z", title:"Tutorial 1: Solving Difference Equations with the Z Transform", note:"Worked solutions posted", fromTopics:"Z Tutorial ", intro:"First- and second-order difference equations with initial conditions." },
 { id:"t2", short:"2", title:"Tutorial 2: Mathematical Models", note:"Solution posted (Q12 worked by Claude)", fromTopics:"Tutorial 2 ", intro:"Transfer functions from ODEs, circuits, translational and rotational systems, and gears." },
 { id:"gx", short:"GX", title:"Additional Gears Examples", note:"Hand-written solutions posted", fromTopics:"Additional Gears Examples ", intro:"Three gear-train transfer functions: a massless input shaft, an input inertia reflected through the gears, and a geared drive into two spring-coupled inertias." },
 { id:"t4", short:"4", title:"Tutorial 4: Stability and Transient Response", note:"Solution posted", fromTopics:"Tutorial 4 ", intro:"Pole locations, second-order metrics, and finding transfer functions from specs and plots." },
 { id:"st", short:"S", title:"Tutorial: Stability, Transient Response & Z-Domain Dynamics", note:"Full solutions manual posted", fromTopics:"Stability Tutorial ", intro:"Continuous and discrete stability, IVT/FVT, parameter design and digital feedback." },
 { id:"bdt", short:"BD", title:"Tutorial: Block Diagrams (Examples)", note:"Worked solutions posted", fromTopics:"Block Diagram Tutorial ", intro:"Moving a pick-off point to find an equivalent block, and reducing a diagram with two inner blocks (a feedback loop and a parallel pair) before closing the outer loop." },
 { id:"bdte", short:"BD2", title:"Tutorial: Block Diagrams (Tutorial Examples)", note:"Worked solutions posted", fromTopics:"Block Diagram Tutorial Examples ", intro:"Choosing a loop gain for asymptotic stability: a proportional gain around an unstable plant with a dynamic feedback path, and the integral gain of a PI controller; then (from the hand-written solution sheet) matching a gain to a given impulse response, and a loop that no gain can stabilise." },
 { id:"ct1", short:"CT1", title:"Class Test 1 (with solutions)", note:"Review of Laplace and Z transforms", fromTopics:"Class Test 1 ", intro:"The week 3 Loop quiz questions with their posted solutions." },
 { id:"ssx", short:"SS", title:"State-Space Modified Exam Questions", note:"Solutions posted", fromTopics:"State-Space Sheet ", intro:"Past exam Question 1s reworked for state space, numbered here in sheet order: Q1–3 the 2021 variation (mass–spring–damper), Q4–5 exam 2024 Q1, Q6–7 exam 2023 Q1 (RLC circuits). Covers matching parameters, canonical and parallel forms, state-transition matrices, and step, free and impulse responses." }
];
})();
