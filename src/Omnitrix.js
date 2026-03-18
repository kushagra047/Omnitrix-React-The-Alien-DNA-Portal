import React, { useState, useRef } from 'react';
import './Omnitrix.css';

// Assets Imports
import omnitrixBaseImg from "./assets/omnitrix.png";
import omnitrixSound from "./sound/omnitrix.mp3"; 

// Alien Imports
import heatblastPhoto from "./assets/heatblast.png";
import fourarmsPhoto from "./assets/fourarms.png";
import xlr8Photo from "./assets/xlr8.png";
import diamondheadPhoto from "./assets/diamondhead.png";
import upgradePhoto from "./assets/upgrade.png";
import humungousaurPhoto from "./assets/humungousaur.png";
import bigchillPhoto from "./assets/bigchill.png";
import feedbackPhoto from "./assets/feedback.png";
import waybigPhoto from "./assets/waybig.png";
import alienxPhoto from "./assets/alienx.png";
import wildmuttPhoto from "./assets/wildmutt.png";
import upchuckPhoto from "./assets/upchuck.png";
import stinkflyPhoto from "./assets/stinkfly.png";
import swampfirePhoto from "./assets/swampfire.png"; 
import ripjawsPhoto from "./assets/ripjaws.png";
import rathPhoto from "./assets/rath.png";
import greymatterPhoto from "./assets/greymatter.png";
import ghostfreakPhoto from "./assets/ghostfreak.png";
import echoechoPhoto from "./assets/echoecho.png";
import cannonboltPhoto from "./assets/cannonbolt.png";
import wildvinePhoto from "./assets/wildvine.png";

const alienData = [
  { name: "Heatblast", photo: heatblastPhoto, description: "Heatblast is a magma-based lifeform from the sun-like planet Pyros, possessing the incredible ability to generate and manipulate intense heat and fire from his body. He can project devastating fire blasts and even fly by propelling himself on a board of fire. His rocky exterior makes him highly resistant to damage and physical attacks. In battle, he can melt through almost any substance and create localized firestorms to overwhelm his opponents. He is Ben's most reliable alien for long-range offensive combat and heat-based environmental control. His power is limited only by his surroundings, making him a true force of nature." },
  { name: "Four Arms", photo: fourarmsPhoto, description: "Four Arms is a massive Tetramand from the desert planet Khoros, characterized by four powerful arms and immense physical strength. He can lift enormous weights, smash through solid steel, and create powerful shockwaves just by clapping his hands together. Ben relies on him for brute force and direct combat against large enemies that require pure muscle power. His thick red skin acts as a natural armor against most physical and energy-based attacks. Each arm is capable of operating independently, allowing him to grab multiple foes or climb difficult terrain with ease. He is the ultimate powerhouse of the Omnitrix roster." },
  { name: "XLR8", photo: xlr8Photo, description: "XLR8 is a Kineceleran from the high-speed planet Kinet, known as the fastest alien in the Omnitrix. He can reach speeds over 500 mph in an instant, allowing him to run up vertical walls and even across water surfaces without sinking. His reflexes are so sharp that time seems to stand still for him, enabling him to strike enemies dozens of times before they can blink. He uses a friction-reducing visor to protect his eyes during high-speed travel across harsh environments. His sharp claws and prehensile tail make him a dangerous close-quarters fighter despite his lean and agile frame. XLR8 is the perfect choice for quick extractions and rapid scouting." },
  { name: "Diamondhead", photo: diamondheadPhoto, description: "Diamondhead is a Petrosapien with a body composed of nearly indestructible organic crystals from the planet Petropia. He can transform his limbs into sharp blades, clubs, or shields and fire crystal projectiles with deadly precision. He has the unique ability to control crystal growth, allowing him to create massive structures or traps from the ground. His body reflects light and energy-based attacks, making him a nightmare for enemies using lasers or beams. He is a perfectly balanced alien who excels in both long-range offense and solid defense. Even if shattered, he can rapidly regenerate his crystal limbs to stay in the fight." },
  { name: "Upgrade", photo: upgradePhoto, description: "Upgrade is a Galvanic Mechamorph who possesses the unique ability to merge with and upgrade any form of technology. He enhances mechanical devices far beyond their original design, turning a simple car into a high-tech battle tank. He can also fire powerful plasma beams from his single eye and reshape his liquid-metal body to avoid damage. His body is made of billions of nanites, allowing him to flow through wires and systems like a living computer virus. Upgrade is the ultimate choice for hacking security systems or turning an enemy's weapons against them. However, he is vulnerable to strong electromagnetic pulses." },
  { name: "Humungousaur", photo: humungousaurPhoto, description: "Humungousaur is a massive Vaxasaurian from the planet Terradino that can grow up to 60 feet tall at will. As his size increases, his physical strength grows exponentially, allowing him to toss giant robots like toys. His thick, scaly hide acts as heavy armor against artillery shells, energy strikes, and extreme environmental pressure. He can use his powerful tail as a mace to clear out groups of enemies with a single swing. While in his giant form, he possesses the raw power to shake the very ground he walks on. He represents the peak of prehistoric strength and is Ben's go-to alien for massive brawls." },
  { name: "Big Chill", photo: bigchillPhoto, description: "Big Chill is a phantom-like Necrofriggian from the frigid planet Kylmyys, possessing powers over ice and intangibility. He can become completely intangible to pass through solid objects or turn invisible to stalk his prey from the shadows. His freeze breath can instantly drop temperatures to absolute zero, trapping enemies in unbreakable blocks of ice. He can also fly silently through the air using his large moth-like wings that fold into a cloak. Big Chill is a master of stealth and psychological warfare, often scaring villains before freezing them solid. He is immune to extreme cold and can survive in the vacuum of space." },
  { name: "Feedback", photo: feedbackPhoto, description: "Feedback is a Conductoid who has the incredible ability to absorb any form of energy and fire it back as powerful electric blasts. He uses the plugs on his tail, fingers, and head to siphon energy from machines, power lines, or enemy attacks. The more energy he absorbs, the faster and stronger he becomes during a combat encounter. He can ride along electrical wires like a bolt of lightning, making him incredibly mobile in urban environments. Feedback is Ben's personal favorite due to his versatility and high-energy output against cosmic threats. He can even absorb the energy of a Big Bang if pushed to his absolute limit." },
  { name: "Way Big", photo: waybigPhoto, description: "Way Big is a gargantuan To'kustar, a being created in the heart of unpredictable cosmic storms in deep space. Standing hundreds of feet tall, he is the largest and most powerful physical form available in the Omnitrix. He can fire devastating cosmic rays by crossing his arms in an 'L' shape, capable of destroying entire moon-sized bases. His massive size allows him to fight against giant monsters and starships with ease, often acting as a literal one-man army. Despite his scale, he possesses surprising speed and martial arts skills tailored for giant combat. He is only used for the most extreme threats to the planet." },
  { name: "Alien X", photo: alienxPhoto, description: "Alien X is a god-like Celestialsapien from the Forge of Creation, possessing the power to warp reality, time, and space. Every single action or thought must be agreed upon by the internal personalities, Serena and Bellicus, before he can move. When a consensus is reached, Alien X can recreate entire galaxies or erase enemies from existence with a single thought. He is practically indestructible and exists outside the normal laws of physics and the multiverse. However, the difficulty of getting the personalities to agree makes him a high-speed risk in urgent situations. He is the ultimate power in the universe, used only when all else fails." },
  { name: "Wildmutt", photo: wildmuttPhoto, description: "Wildmutt is a Vulpimancer from the planet Vulpin who lacks eyes but uses advanced thermal and sonic mapping. He perceives his surroundings through highly sensitive gill-like nostrils on his neck that track heat signatures. His sense of smell is so acute that he can track a target's scent across vast distances and even through solid walls. He is a ferocious beast with razor-sharp claws, incredible agility, and powerful jaws for close combat. Wildmutt is highly skilled at navigating pitch-black environments where normal vision is completely useless. He communicates through growls and barks that convey complex predatory instincts." },
  { name: "Upchuck", photo: upchuckPhoto, description: "Upchuck is a Gourmand from the planet Peptos XI who can consume any non-organic material and process it into energy. His digestive system is connected to a pocket dimension, allowing him to eat objects much larger than his own body. After eating, he can spit out volatile green energy projectiles that explode with massive force upon impact. He has multiple long, prehensile tongues that can grab enemies or heavy objects from a distance. Upchuck is a master of turning an enemy's own weapons or the environment against them by eating their projectiles. He is surprisingly durable and can survive extreme gravitational forces." },
  { name: "Stinkfly", photo: stinkflyPhoto, description: "Stinkfly is a Lepidopterran insectoid alien that excels in aerial maneuvers, reconnaissance, and crowd control. He has four multi-directional eyes on stalks that give him a full 360-degree view of the entire battlefield. He can spray a sticky, foul-smelling slime from his eyes and mouth to immobilize enemies or put out fires. His sharp, pointed tail can be used as a deadly spear for mid-air melee attacks against other flyers. Although he is vulnerable to water and fire, his flying speed and agility make him very difficult to hit. He is the best choice for stinking up a situation and trapping multiple criminals at once." },
  { name: "Swampfire", photo: swampfirePhoto, description: "Swampfire is a Methanosian from the planet Methanos that combines the powers of plant control and fire manipulation. He can ignite methane gas produced in his body to create massive flamethrowers or concentrated fireballs. He has an incredible regeneration ability that allows him to regrow lost limbs or heal deep wounds in seconds. He can throw seeds that rapidly grow into giant vines to entangle foes or create defensive walls. Swampfire can also tunnel through the ground by turning his body into a plant-like root system for surprise attacks. He is a highly versatile alien that balances fire-based offense with plant-based utility." },
  { name: "Ripjaws", photo: ripjawsPhoto, description: "Ripjaws is a Piscciss Volann from the water-covered planet Piscciss, making him the master of underwater combat. He has steel-crushing jaws and razor-sharp claws that can tear through the hulls of armored submarines. His legs can merge into a powerful tail fin, allowing him to swim at incredible speeds in deep oceans. He uses a glowing lure on his head to see in the darkest depths and attract or distract his prey. However, he requires constant hydration and cannot survive on land for long periods without a water source. He is Ben's specialized choice for any mission involving deep-sea rescue or aquatic warfare." },
  { name: "Rath", photo: rathPhoto, description: "Rath is an aggressive Appoplexian known for his uncontrollable rage and expert hand-to-hand brawling style. He has retractable bone claws on his wrists and a muscular build that makes him nearly unstoppable in a fight. Rath's personality is loud and confrontational, often leading him to shout hilariously at his enemies and friends alike. He is nearly fearless and will jump into any battle regardless of the odds or the size of the opponent. His durability is legendary, allowing him to take massive hits and keep coming back with more anger. He is pure fighting spirit and muscle, representing the ultimate warrior instinct." },
  { name: "Grey Matter", photo: greymatterPhoto, description: "Grey Matter is a tiny but super-intelligent Galvan from the planet Galvan Prime, the smartest species in the galaxy. He can understand, hack, and repair any technology, no matter how complex or ancient it might be. His small size allows him to enter machinery and sabotage enemy equipment from the inside without being seen. He can jump long distances and stick to surfaces using specialized skin on his hands and feet. Grey Matter is not built for direct combat but for outsmarting enemies and finding hidden weaknesses. He is the alien Ben uses when logic and brains are more important than brute force." },
  { name: "Ghostfreak", photo: ghostfreakPhoto, description: "Ghostfreak is a spectral Ectonurite who can become completely invisible, intangible, and possess the bodies of others. He thrives in darkness and can move through walls or floors to surprise his enemies from any angle. He can reveal a terrifying true form with long tentacles to scare information out of the toughest villains. His secondary skin protects him from sunlight, but his true form is vulnerable to intense light and heat. Ghostfreak is a master of stealth and psychological warfare, making him one of Ben's most eerie aliens. He can also fly and fire low-level energy beams from his hands." },
  { name: "Echo Echo", photo: echoechoPhoto, description: "Echo Echo is a Sonorosian made of living sound trapped in a small, silicon-based containment suit. He can release high-pitched sonic screams that can shatter glass, disorient enemies, and even stop projectiles. His most powerful ability is self-duplication, allowing him to create an army of identical clones in seconds. Together, the clones can create a 'Sonic Doom' wall of sound that is impossible for any foe to escape. Each clone is independent, meaning they can perform multiple tasks or attack from different directions at once. He is the perfect choice for crowd control and overwhelming enemies with numbers." },
  { name: "Cannonbolt", photo: cannonboltPhoto, description: "Cannonbolt is an Arburian Pelarota who can curl into a nearly indestructible armored sphere to roll at high speeds. His momentum allows him to smash through almost any obstacle, including giant robots and stone walls. His thick outer shell protects him from extreme heat, energy blasts, and heavy physical impacts during a fall. He can bounce off surfaces to gain speed and strike enemies from unexpected angles like a pinball. While he is a bit clumsy on his feet, his mobility and power in ball form are truly unmatched. Cannonbolt is Ben's most durable alien for heavy-duty crashing and defense." },
  { name: "Wildvine", photo: wildvinePhoto, description: "Wildvine is a flexible Florauna from the planet Flors Verbance who uses plant-based powers for combat. He can stretch his vine-like limbs to great lengths to grab enemies or swing through city environments. He grows explosive seeds on his back that he can throw like organic grenades to create smoke or explosions. His fingers can grow into sharp thorns for climbing or trapping criminals in unbreakable wooden binds. Wildvine can merge with other plant life for perfect stealth and is immune to most toxic gasses. He is an excellent choice for jungle combat, trapping enemies, and environmental navigation." }
];

const Omnitrix = () => {
  const [currentAlienIndex, setCurrentAlienIndex] = useState(0);
  const [isTransforming, setIsTransforming] = useState(false);
  const [showInfoPanel, setShowInfoPanel] = useState(false);
  const [dialRotation, setDialRotation] = useState(0);
  const audioRef = useRef(null);

  const currentAlien = alienData[currentAlienIndex];

  const rotateDial = (direction) => {
    if (isTransforming || showInfoPanel) return;
    const newIndex = direction === 'left' 
      ? (currentAlienIndex - 1 + alienData.length) % alienData.length
      : (currentAlienIndex + 1) % alienData.length;
    
    setCurrentAlienIndex(newIndex);
    setDialRotation(prev => prev + (direction === 'left' ? -45 : 45));
  };

  const transform = () => {
    if (isTransforming || showInfoPanel) return;
    setIsTransforming(true);
    
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();

      audioRef.current.onended = () => {
        setIsTransforming(false);
        setShowInfoPanel(true);
      };
    } else {
      setTimeout(() => {
        setIsTransforming(false);
        setShowInfoPanel(true);
      }, 3000);
    }
  };

  return (
    <div className="omnitrix-container">
      <audio ref={audioRef} src={omnitrixSound} preload="auto" />
      
      <div className="omnitrix-core">
        <div className="omnitrix-base">
          <img src={omnitrixBaseImg} alt="Omnitrix" />
        </div>

        <div 
          className={`mechanical-dial ${isTransforming ? 'transforming' : ''}`}
          style={{ transform: `translate(-50%, -50%) rotateZ(${dialRotation}deg)` }}
        >
          {/* onClick transform add kiya hai yahan taaki alien pe click karne se bhi info khule */}
          <div 
            className="hologram-display" 
            style={{ transform: `translate(-50%, -50%) translateZ(30px) rotateZ(${-dialRotation}deg)` }}
            onClick={transform} 
          >
            {!showInfoPanel && (
              <div className="hologram-alien">
                <img src={currentAlien.photo} alt={currentAlien.name} />
                <div className="alien-name-tag">{currentAlien.name}</div>
              </div>
            )}
          </div>
          
          <div className="center-button" onClick={transform}>
            <div className="button-glow"></div>
          </div>
        </div>

        <div className="nav-controls">
          <button className="nav-btn" onClick={() => rotateDial('left')}>‹</button>
          <button className="nav-btn" onClick={() => rotateDial('right')}>›</button>
        </div>

        {isTransforming && (
          <div className="dna-scanner-overlay">
            <div className="scanner-bar"></div>
            <div className="grid-bg"></div>
            <div className="scanner-status">DNA AUTHENTICATING...</div>
          </div>
        )}
      </div>

      {showInfoPanel && (
        <div className="info-panel-backdrop">
          <div className="info-modal">
            <div className="modal-header">
              <h2>{currentAlien.name}</h2>
              <button className="close-x" onClick={() => setShowInfoPanel(false)}>✕</button>
            </div>
            <div className="modal-body">
              <img src={currentAlien.photo} alt={currentAlien.name} className="modal-alien-img" />
              <div className="modal-desc">
                <p>{currentAlien.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Omnitrix;