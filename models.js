const topics=['Measurement','Particles','Waves','Mechanics','Electricity','Further mechanics','Thermal','Fields','Nuclear','Astrophysics','Medical physics','Engineering','Turning points','Electronics']
const labs=[],{sin,cos,tan,asin,atan,exp,sqrt,abs,log,log10,max,min,round,PI:p}=Math,D=p/180,g=9.81
let group=0
function add(title,params,out,law,fn,note,rp=0){
const inputs=params.split('|').map(s=>{let [label,...v]=s.split(':');let [lo,hi,val,step]=v.map(Number);return {label,lo,hi,val,step:step||10**min(Math.floor(log10((hi-lo)/100)),...[lo,hi,val].map(x=>-(String(x).split(".")[1]||"").length))}})
labs.push({id:labs.length+1,group,title,inputs,out,law,fn,note,rp})}
const a=add
a('Vernier callipers','Main mm:0:40:12:1|Coincident line:0:9:6:1','Length mm','L = main + n × 0.1 mm',(x,n)=>x+n/10,'Read the last whole division before the vernier zero. Find the line that aligns exactly.')
a('Micrometer','Sleeve mm:0:12:4.5:0.5|Thimble:0:49:18:1|Zero error mm:-0.05:0.05:0.01:0.01','Corrected mm','L = sleeve + 0.01n − zero error',(x,n,z)=>x+n/100-z,'Check for a half division on the sleeve. Subtract a positive zero error.')
a('Uncertainty','Reading mm:1:100:25|Absolute ± mm:0.1:2:0.5','Relative ± %','100 Δx / x',(x,u)=>100*u/x,'A fixed resolution matters most for small readings. For powers multiply percentage uncertainty by the absolute exponent.')
a('Gradient bounds','End offset mm:-2:2:0|Rise mm:5:40:20|Run s:1:10:4','Gradient mm/s','(rise + 2 × offset) / run',(x,y,t)=>(y+2*x)/t,'Move the ends of a line in opposite directions within ±2 mm bars. Compare the steepest line to the central estimate. Time is exact here.')
a('Repeat measurements','Trial:1:30:5:1|Bias mm:-3:3:1|Scatter scale mm:0:3:1','Reading mm','10 mm + bias + simulated scatter',(n,b,s)=>10+b+s*sin(n*134.7)*cos(n*3.3),'The reference is 10 mm. Repeats reduce random uncertainty in a mean but leave bias. Scatter is reproducible.')
group++
a('Build an atom','Protons:1:30:6:1|Neutrons:0:40:8:1|Electrons:0:35:6:1','Net charge / e','Q/e = Z − electrons',(z,n,e)=>z-e,'Mass number is protons plus neutrons. Changing neutron count makes an isotope. Stability is not implied.')
a('Quark builder','Up count:0:3:2:1|Antibaryon 0/1:0:1:0:1','Charge / e','Q/e = ±(2u − d)/3',(u,b)=>(1-2*b)*(u-1),'Three light quarks only. The remaining slots are down quarks. Compare uud with udd and reverse all charges for antiquarks.')
a('Weak interaction','Stage:0:2:1:1|Beta plus 0/1:0:1:0:1','Quark charge / e','d → u + W⁻   or   u → d + W⁺',(s,b)=>((s?2:-1)*(1-b)+(s?-1:2)*b)/3,'Follow the quark line. At stage 1 a virtual W carries the charge difference. At stage 2 W⁻ gives an electron and antineutrino, W⁺ their antiparticles.')
a('Pair production','Photon MeV:0:5:2|Annihilation at rest 0/1:0:1:0:1','Available MeV','K ≈ Eγ − 2mₑc²',(x,b)=>b?1.022:x-1.022,'Negative means forbidden. A nearby nucleus takes recoil. Reverse mode gives total energy of two opposite 0.511 MeV photons.')
a('Photoelectric effect','Frequency THz:100:1600:850|Work function eV:1:5:2.3|Relative intensity:1:10:4','Maximum KE eV','Kmax = hf − φ',(f,w)=>max(0,.00413567*f-w),'Below threshold no electrons escape. Above threshold intensity changes emission rate, not maximum energy.')
a('Hydrogen transitions','Upper level:3:10:4:1|Lower level:1:2:2:1','Wavelength nm','λ = hc / [13.6 eV (1/l² − 1/u²)]',(u,l)=>1239.84/(13.6*(1/l**2-1/u**2)),'A downward jump emits one photon. Reverse the transition to absorb the same wavelength.')
a('Spectral lines','Wavelength nm:380:740:480|Absorption 0/1:0:1:0:1','Relative intensity','E = hc/λ',(x,b)=>{let y=[410,434,486,656].reduce((v,l)=>v+exp(-(((x-l)/3)**2)),0);return b?1-y:y},'Hydrogen Balmer lines with illustrative widths and equal strengths. Switch between a bright and a dark spectrum.')
a('Electron diffraction','Voltage V:10:10000:2000','Wavelength pm','λ = h / √(2mₑeV)',v=>1226.4/sqrt(v),'Non-relativistic approximation. Higher momentum produces shorter wavelengths and smaller diffraction angles.')
a('Conservation test','Electrons:0:2:1:1|Antineutrinos:0:2:1:1','Lepton imbalance','ΔL = electrons − antineutrinos',(e,n)=>e-n,'Try neutron → proton + your products. Require zero lepton imbalance AND net final charge zero. These checks alone do not prove a reaction occurs.')
group++
a('Progressive waves','Position m:0:4:1|Wavelength m:0.2:2:1.5|Amplitude cm:1:10:5|Phase °:0:360:0','Displacement cm','y = A sin(2πx/λ − φ)',(x,l,A,b)=>A*sin(2*p*x/l-b*D),'Advance phase to move the wave. At fixed wave speed a shorter wavelength implies higher frequency.')
a('Particle motion','Phase °:0:360:60|Longitudinal 0/1:0:1:1:1','Displacement cm','s = 2 sin φ',x=>2*sin(x*D),'Wave travel is horizontal. Compare motion parallel and perpendicular to travel. Particles oscillate around fixed centres.')
a('Superposition','Phase °:0:360:120|A cm:1:8:4|B cm:1:8:4','Resultant cm','R² = A² + B² + 2AB cos φ',(x,u,v)=>sqrt(max(0,u*u+v*v+2*u*v*cos(x*D))),'Equal frequencies and fixed phase. Complete cancellation needs equal amplitudes and odd multiples of 180°.')
a('Standing waves','Position m:0:1:0.25|Harmonic:1:8:3:1|Phase °:0:360:0','Displacement cm','y = 4 sin(nπx/L) cos φ',(x,n,q)=>4*sin(n*p*x)*cos(q*D),'Fixed ends 1 m apart. Count loops at phase zero and locate the permanent nodes.')
a('Vibrating string','Length m:0.2:1.5:0.8|Tension N:1:50:20|Density g/m:0.2:5:1','Fundamental Hz','f = √(T/μ) / (2L)',(l,t,u)=>sqrt(1000*t/u)/(2*l),'The fundamental has half a wavelength along the string. Convert linear density to kg/m.',1)
a('Double slit','Separation mm:0.1:1:0.4|Wavelength nm:400:700:550|Screen m:0.5:4:2','Fringe gap mm','w = λD/s',(s,l,d)=>l*d/s/1000,'Small angles and coherent light. Measure across many gaps and divide by the number of gaps.',2)
a('Diffraction grating','Wavelength nm:400:700:550|Lines per mm:100:1000:600|Order:1:4:1:1','Angle °','d sin θ = nλ',(l,r,n)=>asin(n*l*r/1e6)/D,'A gap in the plot means the order cannot occur. Average the absolute angles to left and right.',2)
a('Single slit','Angle °:-2:2:0|Width μm:30:150:60|Wavelength nm:400:700:600','Relative intensity','I/I₀ = (sin β / β)²',(x,w,l)=>{let b=p*w*1000*sin(x*D)/l;return b?(sin(b)/b)**2:1},'β = πa sin θ / λ. The central maximum broadens as the slit narrows.')
a('Refraction','Incidence °:0:89:45|n₁:1:2:1|n₂:1:2:1.5','Refraction °','n₁ sin i = n₂ sin r',(x,u,v)=>asin(u*sin(x*D)/v)/D,'Measure angles from the normal. No transmitted angle means total internal reflection.')
a('Critical angle','Inside index:1.1:2.5:1.5|Outside index:1:1.6:1','Critical °','sin c = n₂/n₁',(u,v)=>u>v?asin(v/u)/D:NaN,'Requires a higher starting index. For angles above c the ray reflects internally.')
a('Optical fibre','Axial ray angle °:0:25:8|Length km:1:10:2|Cladding index:1.3:1.49:1.45','Transit μs','t = nL / (c cos θ)',(x,l,n)=>1.5*cos(x*D)>n?5*l/cos(x*D):NaN,'Core index 1.50. Larger guided angles take longer, spreading a pulse. Missing points are unguided rays.')
a('Polarisation','Relative angle °:0:180:45|Incident W/m²:1:100:60','Intensity W/m²','I = I₀ cos² θ',(x,i)=>i*cos(x*D)**2,'Start with plane-polarised light. Crossed polarisers block transmission. Quantitative extension.')
group++
a('Vector components','Angle °:0:360:35|Force N:1:50:20','Horizontal N','Fₓ = F cos θ',(x,f)=>f*cos(x*D),'Measure anticlockwise from horizontal. The vertical component is F sin θ.')
a('Constant acceleration','Time s:0:10:3|Initial m/s:-10:20:5|Acceleration m/s²:-5:5:2','Position m','s = ut + ½at²',(t,u,b)=>u*t+b*t*t/2,'Differentiate position to get v = u + at. Turning points have zero velocity.')
a('Projectile motion','Flight fraction:0:1:0.4|Speed m/s:1:50:20|Angle °:1:89:40','Height m','y = u sin θ t − ½gt²',(x,u,b)=>2*(u*sin(b*D))**2*x*(1-x)/g,'Level landing and no drag. Flight time is 2u sin θ/g. Horizontal velocity stays constant.')
a('Motion graphs','Time s:0:10:4|Acceleration m/s²:-4:4:-2|Plot s/v/a 0–2:0:2:1:1','SI value','u = 6 m/s   ·   v = u + at',(t,b,i)=>[6*t+b*t*t/2,6+b*t,b][i],'Compare slopes and signed areas. Position in m, velocity in m/s, acceleration in m/s².')
a('Newton’s second law','Applied N:0:100:40|Mass kg:1:20:5|Opposing N:0:30:10','Acceleration m/s²','a = ΣF/m',(x,m,r)=>(x-r)/m,'The object is initially moving right. A negative resultant decelerates it until it stops.')
a('Inclined plane','Slope °:0:90:30|Friction coefficient:0:1:0.3','Acceleration m/s²','a = g(sin θ − μ cos θ)',(x,u)=>g*(sin(x*D)-u*cos(x*D)),'Sliding downhill. A negative value means slowing down. The normal reaction is mg cos θ.')
a('Terminal velocity','Time s:0:30:6|Mass kg:1:100:65|Drag kg/m:0.1:5:0.4','Speed m/s','v = vₜ tanh(gt/vₜ)',(t,m,b)=>{let v=sqrt(m*g/b);return v*Math.tanh(g*t/v)},'Quadratic drag bv² balances mg at vₜ = √(mg/b). Released from rest. Exact curve is enrichment.')
a('Moments','Left arm m:0:4:2|Left load N:1:50:20|Right load N:1:50:20','Net torque N m','τ = F₁d₁ − F₂ × 2 m',(x,u,v)=>x*u-2*v,'Pivot at the centre. Find zero torque with the right load 2 m away. The pivot supports both weights.')
a('Collisions','Incoming m/s:0:15:6|Mass A kg:1:10:3|Mass B kg:1:10:2|Restitution:0:1:1','Final A m/s','v₁ = u₁(m₁ − e m₂)/(m₁+m₂)',(u,m,n,e)=>u*(m-e*n)/(m+n),'B starts at rest. e = 1 is elastic, e = 0 means sticking. Momentum gives v₂ = (1+e)m₁u₁/(m₁+m₂).')
a('Impulse','Duration ms:1:200:80|Peak N:1:500:100','Impulse N s','Δp = ½Fpeak Δt',(t,f)=>t*f/2000,'Triangular force pulse. For fixed impulse a longer collision reduces the peak force.')
a('Work and power','Distance m:0:50:20|Force N:1:100:50|Time s:1:30:5','Mean power W','P = Fs/t',(x,f,t)=>x*f/t,'Force is constant and parallel to motion. Work is the energy transferred.')
a('Hooke’s law','Extension mm:0:200:50|Stiffness N/m:1:100:30','Load N','F = kΔL',(x,k)=>x*k/1000,'Linear region only. The area beneath the graph is stored energy.')
a('Spring networks','First k N/m:1:100:20|Second k N/m:1:100:30|Parallel 0/1:0:1:0:1','Effective N/m','Series k = k₁k₂/(k₁+k₂)',(x,y,b)=>b?x+y:x*y/(x+y),'Parallel springs share extension, so stiffnesses add. Series springs share force.')
a('Young modulus','Force N:0:50:20|Length m:0.5:3:2|Diameter mm:0.5:1:0.6|Modulus GPa:70:210:200','Extension mm','ΔL = FL/(AE)',(f,l,d,e)=>4*f*l/(p*d*d*e),'Uniform cylindrical wire in its linear range. Measure diameter in several orientations.',4)
a('Stress and strain','Strain %:0:5:0.4|Brittle 0/1:0:1:0:1','Stress MPa','σ = Eε in linear region',(x,b)=>b?(x>.5?NaN:700*x):x<.2?1000*x:200+25*(x-.2),'Illustrative loading curves. Brittle sample fractures at 0.5%. The ductile model yields at 0.2%.')
group++
a('Circuit builder','Supply V:0:12:6|R₁ Ω:1:50:10|R₂ Ω:1:50:20|Parallel 0/1:0:1:0:1|Switch closed 0/1:0:1:1:1','Ammeter A','I = V/Rtotal',(v,r,s,b,c)=>c*v*(b?1/r+1/s:1/(r+s)),'Two-resistor builder with ideal supply and meters. In parallel each branch gets the full voltage.')
a('I–V curves','Voltage V:-1:1:0.5|Resistor/lamp/diode:0:2:0:1','Current mA','I = V/R for fixed R',(v,i)=>[100*v,100*v/(1+2*abs(v)),.001*(exp(11*v)-1)][i],'Illustrative components. A filament heats as current increases. The diode conducts strongly in forward bias.')
a('Wire resistivity','Length m:0.1:2:1|Diameter mm:0.1:1:0.4|ρ nΩ m:17:1100:490','Resistance Ω','R = ρL/A',(l,d,r)=>.004*r*l/(p*d*d),'Measure V and I to obtain R. Double the diameter and check the factor of four.',5)
a('Resistance networks','R₁ Ω:1:100:30|R₂ Ω:1:100:40|Parallel 0/1:0:1:1:1','Total Ω','Parallel 1/R = 1/R₁ + 1/R₂',(r,s,b)=>b?r*s/(r+s):r+s,'In series the resistances add. Parallel resistance is less than the smallest branch.')
a('Potential divider','Lower kΩ:0:20:5|Upper kΩ:1:20:10|Supply V:1:12:6','Output V','Vout = Vs Rlower / ΣR',(r,s,v)=>v*r/(r+s),'Output across the lower resistor with negligible meter current.')
a('Sensor circuits','Temperature °C:0:80:25|Light lux:1:500:100|LDR 0/1:0:1:0:1','Output V','Vout = 5R/(10 + R)',(t,l,b)=>{let r=b?1000/l:10*exp(3500*(1/(273.15+t)-1/298.15));return 5*r/(10+r)},'Model NTC or LDR below a 10 kΩ resistor. Raising the active stimulus decreases sensor resistance.')
a('EMF and internal resistance','Current A:0:1:0.4|EMF V:2:6:3|Internal Ω:0:2:0.6','Terminal V','V = ε − Ir',(i,e,r)=>e-i*r,'The intercept is emf. The negative gradient gives internal resistance.',6)
a('Electrical power','Current A:0:5:2|Resistance Ω:1:50:10','Power W','P = I²R',(i,r)=>i*i*r,'Double the current at fixed resistance and compare the heating rate.')
group++
a('Circular motion','Speed m/s:0:20:5|Radius m:1:10:3|Mass kg:1:10:2','Inward force N','F = mv²/r',(v,r,m)=>m*v*v/r,'Velocity is tangent to the circle. The resultant force changes its direction.')
a('Vertical circle','Angle from bottom °:0:360:90|Bottom speed m/s:10:25:15|Radius m:1:2:2','Tension per kg N/kg','T/m = v²/r + g cos θ',(x,u,r)=>u*u/r-2*g+3*g*cos(x*D),'Energy conservation gives v² = u² − 2gr(1 − cos θ). The string stays taut in this range.')
a('Mass–spring SHM','Mass kg:0.1:1:0.3|Stiffness N/m:10:100:30','Period s','T = 2π√(m/k)',(m,k)=>2*p*sqrt(m/k),'The resultant force about equilibrium is −kx. Time ten cycles and divide by ten.',7)
a('Simple pendulum','Length m:0.1:2:1|Gravity m/s²:1:15:9.81','Period s','T = 2π√(L/g)',(l,h)=>2*p*sqrt(l/h),'Small angles only. Measure from pivot to the centre of the bob. Mass cancels.',7)
a('SHM projection','Phase °:0:360:60|Radius cm:1:10:5','Position cm','x = A cos θ',(x,r)=>r*cos(x*D),'Follow the horizontal projection of uniform circular motion. At the extremes the projected velocity vanishes.')
a('SHM energy','Phase °:0:360:60|Amplitude cm:1:20:10|Stiffness N/m:1:100:40','Kinetic mJ','K = ½kA² sin² θ',(x,r,k)=>.05*k*r*r*sin(x*D)**2,'Subtract kinetic energy from ½kA² to obtain potential energy relative to equilibrium.')
a('Damping','Time s:0:5:1|Damping ratio:0:2:0.15:0.01','Displacement cm','x″ + 2ζω₀x′ + ω₀²x = 0',(t,z)=>{let h=6*t,b=sqrt(abs(1-z*z));return 5*exp(-z*h)*(z===1?1+h:z<1?cos(b*h)+z*sin(b*h)/b:Math.cosh(b*h)+z*Math.sinh(b*h)/b)},'Released from rest at 5 cm. Compare ζ below, equal to and above 1. Exact model extends AQA qualitative treatment.')
a('Driven resonance','Drive Hz:0:5:2|Natural Hz:1:4:2|Damping ratio:0.05:1:0.15','Amplitude ratio','R = 1/√[(1−r²)² + (2ζr)²]',(x,f,z)=>1/Math.hypot(1-(x/f)**2,2*z*x/f),'r is drive frequency divided by natural frequency. More damping lowers and broadens the peak. Steady state only.')
group++
a('Gas particles','Temperature K:100:800:300|Volume L:1:50:24','Pressure kPa','pV = NkT',(t,v)=>8.314*t/v,'One mole of ideal gas. Wall collisions transfer momentum. Hotter particles collide faster.')
a('Boyle’s law','Volume L:5:50:25|Temperature K:200:500:300','Pressure kPa','p = nRT/V',(v,t)=>8.314*t/v,'One mole. Keep temperature fixed while changing volume. Use absolute pressure.',8)
a('Specific heat capacity','Time s:0:300:120|Power W:1:100:40|Mass kg:0.2:2:1|c J/kg/K:380:4200:900','Rise K','ΔT = Pt/(mc)',(t,w,m,c)=>w*t/(m*c),'All energy heats the sample. In reality losses reduce the measured temperature rise.')
a('Melting ice','Energy kJ:0:500:200|Mass kg:0.5:1:1','Temperature °C','Q = mcΔT   ·   Q = mL',(q,m)=>{let h=q/m;return h<42?-20+h/2.1:h<376?0:(h-376)/4.18>100?100:(h-376)/4.18},'Ice starts at −20 °C. Melting uses 334 kJ/kg at fixed temperature. Water begins boiling at 100 °C at normal pressure.')
a('Molecular speeds','Temperature K:10:1000:300|Molar mass g/mol:2:44:28','RMS speed m/s','cᵣₘₛ = √(3RT/M)',(t,m)=>sqrt(24942*t/m),'Use kg/mol. At fixed temperature lighter molecules move faster on average.')
group++
a('Gravitational fields','Distance in Earth radii:1:10:2|Mass in Earths:1:8:1','Field N/kg','g = GM/r²',(r,m)=>9.81*m/r**2,'Spherical body of Earth radius. The field points inwards and follows an inverse square.')
a('Satellite orbits','Orbital radius Mm:6.5:60:42.16|Mass in Earths:0.5:3:1','Period h','T = 2π√(r³/GM)',(r,m)=>2*p*sqrt(r**3*1e4/(3.986*m))/3600,'Circular orbit. A geostationary satellite also needs an equatorial prograde orbit with a sidereal day period.')
a('Gravitational potential','Earth radii:1:20:2|Mass in Earths:1:5:1','Potential MJ/kg','V = −GM/r',(r,m)=>-62.56*m/r,'Zero at infinity. Escape speed is √(−2V) in SI units.')
a('Electric fields','Position m:0.1:0.9:0.4|Left nC:-5:5:1|Right nC:-5:5:-1','Field N/C','E = Σ kQ/r² with direction',(x,u,v)=>8.99*(u/x**2-v/(1-x)**2),'Charges at 0 and 1 m. Positive field points right. Equal like charges cancel at the midpoint.')
a('Electric potential','Position m:0.1:0.9:0.4|Left nC:-5:5:1|Right nC:-5:5:-1','Potential V','V = Σ kQ/r',(x,u,v)=>8.99*(u/x+v/(1-x)),'Potential is scalar. Compare the midpoint for opposite equal charges with the electric field there.')
a('Electron deflection','Distance cm:0:10:5|Field V/m:-100:100:40|Speed Mm/s:5:20:10','Deflection mm','y = −eEx²/(2mv²)',(x,e,v)=>-.008794*x*x*e/v**2,'Initial motion perpendicular to the uniform field. Positive field deflects electrons negatively.')
a('Parallel plates','Gap mm:0.1:5:1|Area cm²:1:100:50|Relative permittivity:1:10:2','Capacitance pF','C = ε₀εᵣA/d',(d,s,r)=>.8854*r*s/d,'Ignore fringing. Doubling area doubles stored charge at constant voltage.')
a('RC circuits','Time s:0:20:2|R kΩ:1:50:10|C μF:10:500:200|Charging 0/1:0:1:0:1','Capacitor V','Vdis = 6 exp(−t/RC)',(t,r,c,b)=>6*(b+(1-2*b)*exp(-1000*t/r/c)),'Charging voltage is 6 V minus discharge voltage. At one time constant about 37% remains on discharge.',9)
a('Straight wire field','Radius cm:0.5:10:3|Current A:-10:10:5','Signed field μT','B = μ₀I/(2πr)',(r,i)=>20*i/r,'Long wire. Curl the fingers of your right hand around the conventional current direction. Extension formula.')
a('Magnetic orbits','Speed Mm/s:1:20:5|Field mT:1:20:5','Electron radius mm','r = mv/(eB)',(v,b)=>5.686*v/b,'Perpendicular entry. Magnetic force changes direction but does no work.')
a('Motor effect','Current A:0:5:2|Field mT:1:100:50|Length cm:1:20:10','Force mN','F = BIL',(i,b,l)=>i*b*l/100,'Wire perpendicular to the field. The magnet experiences an equal and opposite force.',10)
a('Induction','Time ms:0:40:5|Turns:10:500:100:1|Flux peak mWb:0.1:2:1','EMF V','ε = −N dΦ/dt',(t,n,b)=>n*b*p/10*sin(p*t/10),'A 50 Hz cosine flux gives peak emf at zero flux. Reverse the flux change to reverse polarity.')
a('Alternating current','Time ms:0:40:5|Peak V:1:325:12|Frequency Hz:25:100:50','Instantaneous V','V = V₀ sin(2πft)',(t,v,f)=>v*sin(p*f*t/500),'For a sinusoid RMS voltage is peak divided by √2. Compare heating with the equivalent DC supply.')
a('Transformer','Secondary turns:10:1000:200:1|Primary turns:50:1000:400:1|Input AC V:1:20:12','Output AC V','Vs/Vp = Ns/Np',(n,m,v)=>v*n/m,'Ideal transformer. Power conservation gives the inverse current ratio.')
group++
a('Rutherford scattering','Impact parameter fm:1:200:30|Alpha energy MeV:3:8:5','Deflection °','θ = 2 arctan(kQq/2Eb)',(b,e)=>2*atan(1.44*79/(e*b))/D,'Gold target and point charges. Close encounters give rare large deflections. Classical extension.')
a('Radiation penetration','Shield mm:0:20:2|α / β / γ 0–2:0:2:1:1','Transmission %','Illustrative attenuation',(x,i)=>[x<.1?100:0,max(0,100-20*x),100*exp(-x/10)][i],'Conceptual ranges only. Alpha is strongly ionising but has short range. Gamma attenuation is gradual. Not shielding data.')
a('Random decay','Time s:0:50:10:1|Half-life s:2:20:8|Sample seed:1:30:7:1','Survivors','Mean N = 500 × 2^(−t/T½)',(t,h,s)=>{let n=0;for(let i=0;i<500;i++){s=(1664525*s+1013904223)>>>0;n+=s/4294967296<2**(-t/h)}return n},'Each nucleus has a fixed simulated random lifetime for this seed. Change seed and compare fluctuations.')
a('Half-life','Time h:0:60:12|Half-life h:2:24:6|Initial Bq:100:1000:800','Activity Bq','A = A₀ exp(−λt)',(t,h,v)=>v*2**(-t/h),'λ = ln 2 / T½. Use consistent time units. Activity and surviving number decay by the same factor.')
a('Gamma distance','Distance cm:10:100:40|Background cps:0:10:3','Gross cps','C = 10000/r² + background',(r,b)=>1e4/r**2+b,'Virtual point source. Subtract background before comparing corrected rates. Ignore absorption.',12)
a('Nuclear stability','Protons:1:90:26:1|Neutrons:0:140:30:1','Neutron excess','N − Z',(z,n)=>n-z,'A composition explorer, not a stability predictor. Heavy stable nuclei usually have more neutrons than protons.')
a('Binding energy','Mass number:1:240:56:1','MeV per nucleon','Binding per nucleon = Δmc²/A',x=>{let a=[[1,0],[2,1.11],[4,7.07],[12,7.68],[16,7.98],[56,8.79],[62,8.795],[120,8.5],[238,7.57],[240,7.55]],i=a.findIndex(v=>v[0]>=x);if(!i)return 0;let [l,y]=a[i-1],[r,z]=a[i];return y+(z-y)*(x-l)/(r-l)},'Sketch interpolated between representative nuclei. Individual isotope values vary. Compare light nuclei with the iron region.')
a('Fission and fusion','Mass decrease u:0:0.25:0.02','Released MeV','E = Δmc²',x=>931.5*x,'Both splitting heavy nuclei and combining light ones can increase binding per nucleon. Enter the total mass difference.')
group++
a('Telescope','Objective mm:100:2000:800|Eyepiece mm:5:50:20','Angular magnification','|M| = fₒ/fₑ',(x,y)=>x/y,'Normal adjustment. Lens separation is the sum of focal lengths.')
a('Stellar evolution · HR','Temperature K:3000:30000:5800|Solar radii:0.1:20:1','Solar luminosity','L ∝ R²T⁴',(t,r)=>r*r*(t/5772)**4,'Compare a cool giant with a hot compact star. This is a luminosity slice, not a time evolution model.')
a('Redshift','Observed nm:500:550:525','Speed km/s','v ≈ c Δλ/λ₀',x=>299792*(x-500)/500,'Rest line 500 nm. Low redshift approximation.')
a('Black bodies','Temperature K:2000:15000:6000','Peak nm','λmax T = 2.898 × 10⁻³ m K',x=>2898000/x,'Hotter objects peak at shorter wavelengths.')
group++
a('Ultrasound echo','Delay μs:0:200:60|Speed m/s:1400:1800:1540','Depth mm','d = ct/2',(t,v)=>t*v/2000,'Round trip through a uniform medium.')
a('X-ray attenuation','Thickness cm:0:20:5|μ per cm:0.1:2:0.5','Transmission %','I/I₀ = exp(−μx)',(x,u)=>100*exp(-u*x),'Monoenergetic narrow beam. Half-value thickness is ln 2 / μ.')
a('Eye optics','Far point m:0.2:5:1','Power D','P = −1/r',r=>-1/r,'Ideal thin lens at a model myopic eye. A distant object produces a virtual image at the far point. Classroom model only.')
group++
a('Flywheel','Speed rad/s:0:60:20|Inertia kg m²:0.1:5:2','Energy J','E = ½Iω²',(w,i)=>i*w*w/2,'Double angular speed at constant inertia.')
a('Rotational dynamics','Torque N m:0:100:20|Inertia kg m²:1:10:4','Angular acceleration rad/s²','α = τ/I',(t,i)=>t/i,'Use resultant torque about a fixed axis.')
a('Heat engine','Hot K:300:1200:600|Cold K:100:300:250','Maximum efficiency %','ηmax = 1 − Tc/Th',(h,c)=>100*(1-c/h),'Reversible limit. Temperatures must be absolute.')
group++
a('Electron beam','Voltage V:0:2000:400','Speed Mm/s','v = √(2eV/m)',x=>sqrt(.35176*x),'Electrons accelerate from rest. Neglect relativistic corrections.')
a('Time dilation','Speed / c:0:0.99:0.8|Proper time s:1:10:3','Lab time s','t = t₀/√(1−β²)',(x,t)=>t/sqrt(1-x*x),'Proper time is read where both events occur at the same place.')
group++
a('Logic gates','A:0:1:1:1|B:0:1:0:1|AND OR XOR NAND:0:3:2:1','Output','Binary truth table',(x,y,i)=>[x&y,x|y,x^y,1-(x&y)][i],'Toggle both bits. XOR is true for unlike inputs. Digital enrichment.')
a('Inverting amplifier','Input V:-2:2:0.5|Feedback kΩ:1:100:40|Input kΩ:1:20:10','Output V','Vout = −Vin Rf/Rin',(x,r,s)=>max(-12,min(12,-x*r/s)),'Ideal model clipped at ±12 V. A flat output indicates saturation.')
a('Digital sampling','Time ms:0:10:2|Sampling kHz:1:20:8|Bits:1:8:3:1','Held V','Quantise a 1 kHz sine',(t,f,b)=>{let n=2**b-1;return 5*round(n*(1+sin(2*p*Math.floor(t*f+1e-10)/f))/2+1e-12)/n},'0–5 V converter. Exact half-step ties round up. Compare sampling below and above twice the signal frequency.')
group=3
a('Free fall','Height m:0.1:2:1|Gravity m/s²:1:15:9.81','Fall time s','t = √(2h/g)',(h,b)=>sqrt(2*h/b),'Released from rest. Ignore air resistance and timing delay.',3)
group=6
a('Charles’s law','Temperature K:200:500:300|Pressure kPa:80:200:100','Volume L','V = nRT/p',(t,b)=>8.314*t/b,'One mole at constant pressure. Use absolute temperature.',8)
group=7
a('Search coil','Normal angle °:0:180:30|Peak field mT:1:20:10|Turns:10:500:100:1','Peak EMF V','εpeak = 2πf NBA |cos θ|',(x,b,n)=>p*.0001*b*n*abs(cos(x*D)),'50 Hz sinusoidal field, coil area 10 cm². Signed flux linkage NBA cos θ changes sign beyond 90°. A scope measures the induced voltage.',11)
const methods=[
'Use a vibration generator and pulley. Locate the fundamental. Plot f against 1/L, then vary tension and linear density separately. Measure between nodes.',
'Use a screen and coherent source. Plot gap against 1/separation. For a grating plot sin θ against order at fixed λ. Average both sides to reduce zero error.',
'Use release and trapdoor switches with a timer. Measure the bottom of the ball to the trap. Plot h against t². Double the gradient to find g. Check release delay.',
'Use a reference wire and micrometer. Plot ΔL against F. Divide original length by area times gradient to obtain E. Check for recovery on unloading.',
'Measure diameter with a micrometer. Use a series ammeter and parallel voltmeter. Plot V/I against L. Multiply slope by area. Keep wire temperature steady.',
'Vary load resistance, measure terminal voltage and current. Plot V against I. Extrapolate to zero current. Limit heating to keep internal resistance steady.',
'Use a stopwatch and marker. Time ten full cycles, repeat and divide by ten. Plot T² against m for a spring and L for a pendulum. Slopes are 4π²/k and 4π²/g.',
'Use a gas syringe with pressure sensor or a movable piston in a water bath. Plot p against 1/V at fixed T and V against T at fixed p. Allow thermal equilibrium.',
'Use a switch, resistor, capacitor and data logger. Record both curves. Plot ln(V/6) against time on discharge. Negative reciprocal slope gives RC. Avoid zero readings.',
'Tare the balance under the magnet. Convert mass change to force with g. Vary B, I and active length separately. Keep the wire perpendicular and reverse current to check direction.',
'Use a search coil and oscilloscope. Keep frequency and field amplitude constant. Rotate the normal and plot peak voltage against |cos θ|. Divide the voltage by 2πf for peak linkage.',
'Virtual detector and counter. Estimate background separately. Plot corrected count rate against 1/r². Use longer counting intervals for weak signals. Distance starts at the effective source centre.'
]
