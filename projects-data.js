// Données du portfolio d'Alaa Sassi — 26 projets, 18 démonstrations vidéo uniques, captures complètes
window.PORTFOLIO_PROJECTS = [
  // ================= ROBOTIQUE & SYSTÈMES AUTONOMES =================
  {
    id: "robot-mobile-ia",
    title: "RoboGuard AI — Robot Mobile Autonome Multi-Modèles",
    category: "robotics",
    categoryLabel: "Robotique",
    year: "2026",
    context: "Robotique Mobile & IA",
    featured: true,
    highlight: "Vision HOG 100% · Freinage R²=0.9995 · Isolation Forest 97.5%",
    summary:
      "Simulateur 2D et moteur de décision hiérarchisé fusionnant 4 modèles ML : classification visuelle HOG (240 images, 4 classes : Free_Path, Obstacle, Pedestrian, Wall), régression polynomiale de distance de freinage, analyse ultrasonique KNN/K-Means et détection d'anomalies capteurs (Mode Survie) par Isolation Forest, avec injection de pannes en direct.",
    architecture: [
      "Vision HOG (8100 dim) + Classifieur",
      "Régression Polynomiale Freinage",
      "Ultrasons KNN + K-Means (3 zones)",
      "Isolation Forest (Mode Survie)",
      "Moteur de Décision Sécurité & API REST"
    ],
    deliverables: [
      "4 modèles entraînés et évalués automatiquement (100 % vision & ultrasons, R² = 0,9995 freinage, 97,5 % anomalies)",
      "Simulateur web 2D interactif avec injection de pannes (surchauffe, pic ultrason, vibration roue, chute batterie)",
      "Démonstration vidéo complète et suite de 5 tests automatisés"
    ],
    stack: ["Python", "Scikit-learn", "HOG", "KNN", "K-Means", "Régression Polynomiale", "Isolation Forest", "REST API"],
    schematicType: "robot",
    images: [
      { src: "assets/projects/roboguard_patrouille.png", caption: "Simulateur 2D RoboGuard AI en patrouille nominale avec cône ultrason et gradients HOG" },
      { src: "assets/projects/roboguard_pieton.png", caption: "Détection de piéton par vision HOG et ralentissement adaptatif automatique" },
      { src: "assets/projects/roboguard_survie.png", caption: "Déclenchement du Mode Survie suite à une surchauffe moteur détectée par Isolation Forest" },
      { src: "assets/projects/roboguard_labo.png", caption: "Laboratoire de test manuel et fusion décisionnelle en direct" },
      { src: "assets/projects/roboguard_rapports.png", caption: "Tableau des métriques : matrices de confusion, régression, K-Means et anomalies" },
      { src: "assets/projects/robot_vision_cm.png", caption: "Matrice de confusion de la classification visuelle HOG (100 %)" },
      { src: "assets/projects/robot_braking.png", caption: "Modélisation linéaire vs polynomiale de la distance de freinage (R² = 0.9995)" },
      { src: "assets/projects/robot_anomaly.png", caption: "Détection d'anomalies multi-capteurs via Isolation Forest (97,5 %)" },
      { src: "assets/projects/robot_ultrasonic.png", caption: "Classification KNN & clustering K-Means des distances ultrasoniques" }
    ],
    videos: [
      {
        src: "assets/demos/roboguard_demo.mp4",
        poster: "assets/demos/roboguard_demo_poster.jpg",
        caption: "Démonstration complète RoboGuard AI : 5 tests unitaires, patrouille 2D, piéton et injection de pannes"
      }
    ]
  },
  {
    id: "reconnaissance-gestes-rpi",
    title: "Finger Vision — Reconnaissance de Gestes de la Main (RPi)",
    category: "robotics",
    categoryLabel: "Robotique",
    year: "Déc. 2026",
    context: "Interaction Homme-Robot · Raspberry Pi",
    featured: true,
    highlight: "21 points clés de la main · Tracking temps réel · Score 0.97",
    summary:
      "Module embarqué d'interface gestuelle sans contact sur Raspberry Pi pour le pilotage robotique : détection de la paume, extraction des 21 repères articulaires de la main, suivi temps réel et classification de gestes (ex. INDEX) avec indicateurs de confiance et diagnostic FPS.",
    architecture: [
      "Caméra Raspberry Pi (Picamera2)",
      "Détecteur de paume & ROI",
      "21 Landmarks Articulaires",
      "Tracking & Classification de Gestes (INDEX...)"
    ],
    deliverables: [
      "Application diagnostique temps réel affichant FPS caméra/vision, score paume et confiance de pose",
      "Démonstration vidéo sur Raspberry Pi"
    ],
    stack: ["Raspberry Pi", "Picamera2", "Python", "OpenCV", "Hand Tracking", "Computer Vision"],
    schematicType: "vision",
    images: [],
    videos: [
      {
        src: "assets/demos/gestes_rpi_demo.mp4",
        poster: "assets/demos/gestes_rpi_demo_poster.jpg",
        caption: "Finger Vision sur Raspberry Pi : suivi temps réel des 21 repères et reconnaissance du geste INDEX"
      }
    ]
  },
  {
    id: "headpose-studio-rpi4",
    title: "Ultimate HeadPose Studio — Pose 3D & Téléopération sur RPi 4",
    category: "robotics",
    categoryLabel: "Robotique",
    year: "2026",
    context: "Robotique Cognitive & Vision RPi 4",
    featured: false,
    highlight: "68 points faciaux · solvePnP 3D · Dashboard PySide6 + PDF",
    summary:
      "Module de perception humaine optimisé pour Raspberry Pi 4 (Debian Trixie 64-bit) : acquisition Picamera2, détection YuNet ONNX, 68 repères FacemarkLBF, estimation 3D Yaw/Pitch/Roll par solvePnP, clignements EAR, lissage exponentiel EMA, dashboard PySide6 avec indicateur 3D et export CSV/PDF.",
    architecture: [
      "Picamera2 -> YuNet ONNX",
      "68 points FacemarkLBF",
      "solvePnP (Yaw/Pitch/Roll) + EAR + EMA",
      "Dashboard PySide6 3D + Export CSV/PDF"
    ],
    deliverables: [
      "Pipeline temps réel adapté aux contraintes ARM64 du Raspberry Pi 4",
      "Visualisation 3D stylisée, courbes en direct, alertes locales et génération de rapports PDF",
      "Démonstration vidéo de suivi de pose de tête et somnolence sur Raspberry Pi 4"
    ],
    stack: ["Raspberry Pi 4", "Picamera2", "OpenCV", "YuNet", "FacemarkLBF", "PySide6", "Python"],
    schematicType: "vision",
    images: [],
    videos: [
      {
        src: "assets/demos/somnolence_headpose_demo.mp4",
        poster: "assets/demos/somnolence_headpose_demo_poster.jpg",
        caption: "Démonstration sur Raspberry Pi 4 : suivi EAR des yeux et estimation d'orientation de tête"
      }
    ]
  },
  {
    id: "somnolence-pi4",
    title: "Détection de Somnolence & Sécurité Embarquée (Pi 4)",
    category: "robotics",
    categoryLabel: "Robotique",
    year: "Nov. 2026",
    context: "Système d'Aide à la Conduite",
    featured: false,
    highlight: "EAR + Machine à états temporelle · Buzzer actif GPIO18",
    summary:
      "Système embarqué d'alerte anti-somnolence sur Raspberry Pi 4 (Python 3.12) utilisant MediaPipe Tasks et l'Eye Aspect Ratio (EAR). Une machine à états temporelle indépendante du FPS et l'acquisition vidéo multithread déclenchent alertes visuelles, sonores et buzzer GPIO18.",
    architecture: [
      "Caméra RPi (thread dédié)",
      "MediaPipe FaceLandmarker",
      "Calcul EAR & Machine à états temporelle",
      "Alertes écran + Buzzer GPIO18"
    ],
    deliverables: [
      "Détection robuste indépendante du taux d'images par seconde",
      "Scripts de déploiement Raspberry Pi 4, câblage GPIO18 et démonstration vidéo temps réel"
    ],
    stack: ["Raspberry Pi 4", "MediaPipe Tasks", "OpenCV", "NumPy", "GPIO", "Python"],
    schematicType: "vision",
    images: [],
    videos: [
      {
        src: "assets/demos/somnolence_headpose_demo.mp4",
        poster: "assets/demos/somnolence_headpose_demo_poster.jpg",
        caption: "Démonstration Raspberry Pi 4 : détection d'éveil / somnolence par seuil EAR en direct"
      }
    ]
  },

  // ================= EMBARQUÉ, HARDWARE & AUTOMATISME =================
  {
    id: "can-guard",
    title: "CAN-Guard — Détection Intelligente d'Anomalies CAN",
    category: "embedded",
    categoryLabel: "Embarqué & Automatisme",
    year: "Nov. 2026",
    context: "Cybersécurité Automobile · Banc Physique",
    featured: true,
    highlight: "Banc CAN 4 nœuds ESP32 · Autoencodeur & TinyML INT8",
    summary:
      "Système de détection d'intrusions sur bus CAN réalisé sur banc physique à 4 nœuds ESP32 (TWAI LISTEN_ONLY 500 kbit/s + transceivers SN65HVD230). Détection temps réel des attaques par flooding, identifiants inconnus et trames invalides via 14 features/seconde, Autoencodeur, Isolation Forest et déploiement INT8 TFLite Micro.",
    architecture: [
      "Nœuds ESP32 TWAI 500 kbps (Normal & Attaque)",
      "Sentinelle ESP32 LISTEN_ONLY",
      "Pont Série 115200 bps",
      "Extraction 14 features / sec",
      "Autoencodeur + Dashboard PySide6 / pyqtgraph + MQTT"
    ],
    deliverables: [
      "Firmwares TWAI pour nœuds émetteurs, attaquant et sentinelle passive",
      "Détection temps réel (Autoencodeur + Isolation Forest) et déploiement INT8 sur ESP32",
      "Démonstration vidéo complète du test matériel sur breadboard et interface temps réel"
    ],
    stack: ["ESP32", "CAN / TWAI", "Python", "Autoencoder", "Isolation Forest", "TinyML", "PySide6", "pyqtgraph", "MQTT"],
    schematicType: "can",
    images: [],
    videos: [
      {
        src: "assets/demos/canguard_reel_demo.mp4",
        poster: "assets/demos/canguard_reel_demo_poster.jpg",
        caption: "Test matériel réel CAN-Guard : banc ESP32 + SN65HVD230 et détection d'attaques en temps réel"
      }
    ]
  },
  {
    id: "clusternode-pcb",
    title: "ClusterNode — Conception PCB Nœud CAN 12 V (KiCad)",
    category: "embedded",
    categoryLabel: "Embarqué & Automatisme",
    year: "2026",
    context: "Conception Hardware · KiCad",
    featured: true,
    highlight: "PCB 2 couches 90 × 72 mm · STM32 + SN65HVD230 + LM75B",
    summary:
      "Conception électronique complète d'un nœud CAN 12 V autour d'un microcontrôleur STM32, d'un transceiver CAN SN65HVD230 et d'un capteur thermique I2C LM75B : schéma, routage PCB 2 couches avec plans de masse, génération scriptée Python, fichiers Gerber de fabrication et BOM.",
    architecture: [
      "Alimentation 12 V protégée & régulation",
      "MCU STM32 + Quartz & points de test",
      "Transceiver CAN SN65HVD230",
      "Capteur température I2C LM75B",
      "Gerbers (.gtl/.gbl/.drl) & BOM"
    ],
    deliverables: [
      "Projet KiCad complet (schéma et PCB routé 90 × 72 mm)",
      "Dossier de fabrication complet : Gerbers, perçages Excellon, placement et BOM CSV",
      "Outils Python de génération, vérification et routage automatisé"
    ],
    stack: ["KiCad", "STM32", "CAN", "SN65HVD230", "LM75B", "I2C", "PCB Design", "Python"],
    schematicType: "pcb",
    images: [
      { src: "assets/projects/clusternode_pcb.png", caption: "Vue du PCB routé 2 couches (90 × 72 mm) — ClusterNode rev A" },
      { src: "assets/projects/clusternode_schema.png", caption: "Schéma électrique complet STM32 + SN65HVD230 + LM75B" }
    ],
    videos: []
  },
  {
    id: "siemens-tia-profinet",
    title: "Automatisation & PROFINET S7-1200 (TIA Portal V18 & WinCC)",
    category: "embedded",
    categoryLabel: "Embarqué & Automatisme",
    year: "2026",
    context: "Réseaux Locaux Industriels · Siemens",
    featured: false,
    highlight: "GRAFCET & Ladder S7-1200 · IHM WinCC · PROFINET PUT/GET",
    summary:
      "Double projet d'automatisme industriel sous Siemens TIA Portal V18 et PLCSIM : (1) pilotage séquentiel d'un feu tricolore par blocs TP et supervision IHM temps réel sous WinCC Runtime, et (2) communication industrielle PROFINET S7 PUT/GET entre deux automates S7-1200 avec blocs de données et seuils de commande.",
    architecture: [
      "GRAFCET & Blocs Ladder (OB1, FC1, FC2, DB1)",
      "Automate Siemens S7-1200 (CPU 1214C / 1212C)",
      "Réseau Ethernet Industriel PROFINET (PUT/GET)",
      "Supervision IHM WinCC Runtime & PLCSIM"
    ],
    deliverables: [
      "Logique Ladder complète avec temporisateurs TP et tables de variables TIA Portal",
      "Interface de supervision WinCC animée en temps réel et communication inter-automates S7",
      "2 démonstrations vidéo de simulation PLCSIM & WinCC"
    ],
    stack: ["TIA Portal", "Siemens S7-1200", "WinCC", "PROFINET", "Ladder", "GRAFCET", "PLCSIM"],
    schematicType: "plc",
    images: [],
    videos: [
      {
        title: "TIA Portal & WinCC — Feu Tricolore",
        src: "assets/demos/rli_feu_wincc.mp4",
        poster: "assets/demos/rli_feu_wincc_poster.jpg",
        caption: "Simulation TIA Portal + IHM WinCC Runtime : séquence feu tricolore sur S7-1200"
      },
      {
        title: "PROFINET PUT/GET — S7-1200",
        src: "assets/demos/rli_profinet_putget.mp4",
        poster: "assets/demos/rli_profinet_putget_poster.jpg",
        caption: "Communication PROFINET PUT/GET entre deux automates S7-1200 sous PLCSIM"
      }
    ]
  },
  {
    id: "safebrake-autosar",
    title: "SafeBrake — ABS Simulé Architecture AUTOSAR Classic",
    category: "embedded",
    categoryLabel: "Embarqué & Automatisme",
    year: "2026",
    context: "Automobile & Temps Réel",
    featured: false,
    highlight: "Couches BSW -> RTE -> SWC en C · SocketCAN vcan0 · 5 tests",
    summary:
      "Simulation HIL logicielle d'un système ABS automobile séparant les couches Basic Software (BSW), Runtime Environment (RTE) et Software Components (SWC régulation de glissement et diagnostic capteur) en C, interfacée en CAN (0x100/0x200) avec un modèle quart-de-véhicule Python.",
    architecture: [
      "Modèle Quart-de-Véhicule Python",
      "Bus CAN 0x100 / 0x200 (stdio ou SocketCAN vcan0)",
      "Couche BSW (C)",
      "Couche RTE (C)",
      "SWC ABS & Diagnostic Défaut Capteur"
    ],
    deliverables: [
      "Code C modulaire structuré selon les principes AUTOSAR Classic",
      "Injection de défaut capteur et analyse comparative des distances de freinage (45.1 m vs 51.4 m)",
      "5 tests automatisés validés sur vcan0 et démonstration vidéo complète"
    ],
    stack: ["C", "AUTOSAR", "CAN", "SocketCAN", "Python", "Matplotlib", "Makefile"],
    schematicType: "autosar",
    images: [],
    videos: [
      {
        src: "assets/demos/safebrake_abs_demo.mp4",
        poster: "assets/demos/safebrake_abs_demo_poster.jpg",
        caption: "Démonstration SafeBrake : tests unitaires, courbes Sans/Avec ABS et trafic candump vcan0"
      }
    ]
  },
  {
    id: "adas-camera-cad",
    title: "Module Caméra ADAS V3 — Conception Mécanique SolidWorks",
    category: "embedded",
    categoryLabel: "Embarqué & Automatisme",
    year: "2026",
    context: "CAO Mécanique · Automobile",
    featured: false,
    highlight: "8 pièces paramétriques · Assemblage éclaté & Mises en plan",
    summary:
      "Conception CAO complète sous SolidWorks d'un boîtier caméra ADAS pour pare-brise automobile : boîtier avant, couvercle arrière, barillet optique, lentille, PCB capteur, support pare-brise, visserie M3×8 et joint d'étanchéité, avec assemblage éclaté et 10 mises en plan.",
    architecture: [
      "8 Pièces 3D (Boîtier, Optique, PCB, Joint, Support)",
      "Assemblage principal & éclaté",
      "10 Mises en plan cotées de définition"
    ],
    deliverables: [
      "Modélisation 3D complète de l'enceinte optique et électronique",
      "Vérification d'intégration PCB capteur + barillet + joint d'étanchéité",
      "Démonstration vidéo SolidWorks des pièces, assemblage et mises en plan"
    ],
    stack: ["SolidWorks", "CAO 3D", "ADAS", "Mises en plan", "Mécanique"],
    schematicType: "cad",
    images: [],
    videos: [
      {
        src: "assets/demos/adas_solidworks_demo.mp4",
        poster: "assets/demos/adas_solidworks_demo_poster.jpg",
        caption: "Visite 3D SolidWorks : pièces paramétriques, PCB capteur, assemblage et mises en plan ADAS V3"
      }
    ]
  },
  {
    id: "esp32-labview-imu",
    title: "Acquisition Inertielle 1 kHz (ESP32 + MPU-6050 + LabVIEW)",
    category: "embedded",
    categoryLabel: "Embarqué & Automatisme",
    year: "2026",
    context: "Instrumentation & Mesure",
    featured: false,
    highlight: "Bus I2C 400 kHz · Waveform Chart, RMS, Pic-à-Pic & Alarme",
    summary:
      "Chaîne d'acquisition haute cadence couplant un capteur inertiel MPU-6050 sur bus I2C rapide (400 kHz, filtre passe-bas 184 Hz configuré par registres) piloté par ESP32 à 1 kHz vers une interface graphique LabVIEW calculant RMS, Pic-à-Pic (g) et déclenchant une alarme sur seuil.",
    architecture: [
      "MPU-6050 (Registres 0x6B/0x1A, LPF 184 Hz)",
      "I2C Fast Mode 400 kHz -> ESP32 (1 kHz)",
      "VISA Série 115200 bps",
      "VI LabVIEW (Waveform Chart, RMS, Pic-à-Pic, Alarme)"
    ],
    deliverables: [
      "Driver bas niveau I2C par écriture directe de registres MPU-6050",
      "Instrument virtuel LabVIEW complet (Face avant & Block Diagram) avec alarme de vibration",
      "Démonstration vidéo en direct sur port série"
    ],
    stack: ["ESP32", "LabVIEW", "I2C", "MPU-6050", "C++", "UART"],
    schematicType: "imu",
    images: [],
    videos: [
      {
        src: "assets/demos/labview_imu_demo.mp4",
        poster: "assets/demos/labview_imu_demo_poster.jpg",
        caption: "Acquisition temps réel ESP32 + MPU-6050 sous LabVIEW : courbes 3 axes, RMS et alarme"
      }
    ]
  },
  {
    id: "distributeur-stm32",
    title: "Distributeur Automatique STM32F401VE & Proteus",
    category: "embedded",
    categoryLabel: "Embarqué & Automatisme",
    year: "2026",
    context: "Microcontrôleurs ARM Cortex-M4",
    featured: false,
    highlight: "Keil uVision STM32F4 · EEPROM I2C FM24C256 · Proteus",
    summary:
      "Système embarqué de distributeur multi-produits conçu sur STM32F401VE (ARM Cortex-M4) sous Keil uVision et validé sur schéma Proteus : afficheur LCD 16×2, mémoire non volatile I2C FM24C256, capteur LDR, commande de moteurs via transistors NPN, LEDs et buzzer.",
    architecture: [
      "Boutons sélection/remplissage + Capteur LDR",
      "STM32F401VE (Keil uVision)",
      "EEPROM I2C FM24C256",
      "LCD LM016L + LEDs + Buzzer",
      "Étages de puissance NPN -> Moteurs"
    ],
    deliverables: [
      "Firmware embarqué pour STM32F401VETx sous Keil uVision",
      "Schéma complet de simulation électronique sous Proteus"
    ],
    stack: ["STM32", "ARM Cortex-M4", "Keil uVision", "Proteus", "I2C", "EEPROM", "C"],
    schematicType: "pcb",
    images: [
      { src: "assets/projects/distributeur_proteus.png", caption: "Schéma Proteus complet autour du STM32F401VE, LCD LM016L, EEPROM I2C et moteurs" }
    ],
    videos: []
  },
  {
    id: "freertos-stm32f4",
    title: "Ordonnancement Temps Réel FreeRTOS sur STM32F4",
    category: "embedded",
    categoryLabel: "Embarqué & Automatisme",
    year: "2026",
    context: "Systèmes Temps Réel · RTOS",
    featured: false,
    highlight: "CMSIS-RTOS v2 · Tâches concurrentes & UART2 HAL",
    summary:
      "Mise en œuvre d'un noyau temps réel FreeRTOS (CMSIS-RTOS v2) sur microcontrôleur STM32F4 : configuration d'horloge système via Timer dédié pour le tick RTOS, création de tâches concurrentes (osThreadNew) et partage de communication série USART2 via drivers HAL.",
    architecture: [
      "Noyau FreeRTOS + Tick Timer matériel",
      "Tâches concurrentes (fonction1 / fonction2)",
      "Périphérique USART2 (HAL_UART_Transmit)",
      "STM32CubeIDE / HAL"
    ],
    deliverables: [
      "Projet STM32CubeMX / HAL configuré avec ordonnanceur préemptif FreeRTOS",
      "Validation de l'exécution multitâche et des échanges UART"
    ],
    stack: ["STM32", "FreeRTOS", "CMSIS-RTOS", "C", "UART", "HAL"],
    schematicType: "autosar",
    images: [],
    videos: []
  },

  // ================= IoT INDUSTRIEL, SANTÉ & MAINTENANCE =================
  {
    id: "industriguard-iiot",
    title: "IndustriGuard IIoT — Maintenance Prédictive Multi-Machine",
    category: "iot",
    categoryLabel: "IoT & Maintenance",
    year: "2026",
    context: "IIoT & Maintenance Prédictive",
    featured: true,
    highlight: "ROC-AUC 0.9915 · Multi-machines M01–M04 · Injecteur de scénarios",
    summary:
      "Plateforme complète de maintenance prédictive IIoT multi-machines : simulateur edge temps réel (M01_CRIMP_01 à M04_TEST_01), pipeline d'ingestion, base SQLite, worker d'inférence ML, moteur de recommandations d'alertes actionnables, salle de contrôle Streamlit/Plotly et exports Power BI.",
    architecture: [
      "Edge Simulator Multi-Machines",
      "Data Pipeline Ingestor -> SQLite",
      "ML Inference Worker (power_w, torque_nm, tool_wear)",
      "Alert Recommender",
      "Streamlit Control Room + Exports Power BI"
    ],
    deliverables: [
      "Modèle ML évalué à ROC-AUC 0.9915, PR-AUC 0.968 et F1 0.8989 (seuil 0.45)",
      "Salle de contrôle Streamlit avec injecteur de scénarios de panne (OSF_OVERSTRAIN) et recommandations",
      "Démonstration vidéo complète du pipeline et du tableau de bord multi-machine"
    ],
    stack: ["Python", "Scikit-learn", "Streamlit", "Plotly", "SQLite", "Power BI", "IIoT"],
    schematicType: "predictive",
    images: [],
    videos: [
      {
        src: "assets/demos/industriguard_iiot_demo.mp4",
        poster: "assets/demos/industriguard_iiot_demo_poster.jpg",
        caption: "IndustriGuard IIoT : pipeline temps réel, injection de pannes et recommandations IA multi-machine"
      }
    ]
  },
  {
    id: "ge-vernova-iiot",
    title: "GE Vernova — Supervision Industrielle Sécurisée & ML",
    category: "iot",
    categoryLabel: "IoT & Maintenance",
    year: "Juil.–Août 2026",
    context: "Stage Ingénieur · GE Vernova",
    featured: false,
    highlight: "Random Forest 97% précision · MQTT/TLS + HMAC-SHA256 · 29 captures",
    summary:
      "Prototype complet de surveillance d'équipements industriels autour d'un ESP32 (méthane MQ-4/MQ-6, pression BMP280, vibration MPU6050) avec télémétrie MQTT chiffrée TLS, authentification HMAC-SHA256, supervision Node-RED, alertes email et classification ML des états.",
    architecture: [
      "ESP32 + MQ-4/MQ-6 + BMP280 + MPU6050",
      "MQTT / TLS + HMAC-SHA256",
      "Broker Mosquitto & Python Subscriber",
      "Random Forest (97% précision)",
      "Dashboard Node-RED & Alertes Email"
    ],
    deliverables: [
      "Firmware embarqué ESP32 multi-capteurs avec étalonnage et LED d'alarme (Normal / HI / HIHI)",
      "Chaîne sécurisée TLS (certificats OpenSSL) + signature HMAC-SHA256 et validation croisée ML",
      "Supervision Node-RED complète : flux, jauges temps réel, historique et alertes email"
    ],
    stack: ["ESP32", "MQTT/TLS", "HMAC-SHA256", "Node-RED", "Random Forest", "Python", "MQ-4/MQ-6", "BMP280", "MPU6050"],
    schematicType: "iot",
    images: [
      { src: "assets/projects/stage_dash.png", caption: "Dashboard Node-RED : jauges gaz, température, pression, vibrations 3 axes et prédiction ML" },
      { src: "assets/projects/stage_dash_overview.png", caption: "Vue globale du tableau de bord États et alarmes" },
      { src: "assets/projects/stage_normaldash.png", caption: "Tableau de bord en état NORMAL" },
      { src: "assets/projects/stage_hidash.png", caption: "Tableau de bord en pré-alerte (HI_ALARM)" },
      { src: "assets/projects/stage_hihidash.png", caption: "Tableau de bord en alarme critique (HIHI_TRIP)" },
      { src: "assets/projects/stage_alertpre1.png", caption: "Bannière de pré-alerte Node-RED" },
      { src: "assets/projects/stage_alert2.png", caption: "Bannière d'alerte critique Node-RED" },
      { src: "assets/projects/stage_nodered.png", caption: "Flux complet de supervision et d'alertes sous Node-RED" },
      { src: "assets/projects/stage_node1.png", caption: "Architecture détaillée des nœuds MQTT, seuils et notifications" },
      { src: "assets/projects/stage_nodehisto.png", caption: "Historique graphique des mesures sous Node-RED" },
      { src: "assets/projects/stage_mail.png", caption: "Notification email automatique d'alarme gaz HIHI avec contexte capteurs" },
      { src: "assets/projects/stage_failsafe.jpg", caption: "Prototype matériel sur breadboard : ESP32, capteurs et LEDs d'état (Vert / Orange / Rouge)" },
      { src: "assets/projects/stage_ge.png", caption: "Capteur industriel de référence sur site GE Vernova" },
      { src: "assets/projects/stage_etalonnage.png", caption: "Séquence d'étalonnage R0 du capteur gaz MQ-6 (préchauffage 60 s)" },
      { src: "assets/projects/stage_alarmenormal.png", caption: "Logs série ESP32 : publications MQTT en état normal" },
      { src: "assets/projects/stage_alarme1.png", caption: "Logs série ESP32 : déclenchement pré-alerte HI (hi=1)" },
      { src: "assets/projects/stage_alarme2.png", caption: "Logs série ESP32 : déclenchement alarme critique HIHI (hihi=1)" },
      { src: "assets/projects/stage_openssl_cert.png", caption: "Génération des certificats X.509 via OpenSSL (SHA-256 + RSA)" },
      { src: "assets/projects/stage_certificat.png", caption: "Inspection du certificat racine ca.crt utilisé pour TLS" },
      { src: "assets/projects/stage_mosquitto-tls.png", caption: "Démarrage du broker Mosquitto avec support TLS sur le port 8883" },
      { src: "assets/projects/stage_receptionmosquito.png", caption: "Logs de réception des trames MQTT sur le broker Mosquitto" },
      { src: "assets/projects/stage_python.png", caption: "Connexion sécurisée TLS du subscriber Python avec chargement du modèle ML" },
      { src: "assets/projects/stage_subscriberpython.png", caption: "Vérification HMAC et inférence temps réel dans le subscriber Python" },
      { src: "assets/projects/stage_prenormal.png", caption: "Vérification HMAC valide et prédiction ML : NORMAL" },
      { src: "assets/projects/stage_hi.png", caption: "Vérification HMAC valide et prédiction ML : HI_ALARM" },
      { src: "assets/projects/stage_hihi.png", caption: "Vérification HMAC valide et prédiction ML : HIHI_TRIP" },
      { src: "assets/projects/stage_predanger.png", caption: "Détection prédictive d'anomalie haute concentration avec alerte" },
      { src: "assets/projects/stage_predanger1.png", caption: "Confirmation de signature HMAC et alerte critique temps réel" },
      { src: "assets/projects/stage_imp_carac.png", caption: "Importance des caractéristiques (MQ-4, température, vibrations, pression)" }
    ],
    videos: []
  },
  {
    id: "windguard-lite",
    title: "WindGuard Lite — Détection Précoce de Pannes SCADA",
    category: "iot",
    categoryLabel: "IoT & Maintenance",
    year: "2026",
    context: "Data Science & Énergie · SCADA",
    featured: false,
    highlight: "EWMA 0 fausse alarme · 19.8 jours d'avance moyenne",
    summary:
      "Système de surveillance d'éoliennes (données EDP Open Data & jeu synthétique 5 turbines / 10 min) basé sur un modèle de comportement normal et l'analyse de résidus. Comparaison EWMA, CUSUM, Isolation Forest et seuil statique, avec score de santé et dashboard Streamlit.",
    architecture: [
      "Ingestion SCADA (Vent, Puissance, RPM, Températures)",
      "Modèle de comportement normal (XGBoost / Sklearn)",
      "Calcul des résidus",
      "Détection de dérive (EWMA / CUSUM / IF)",
      "Score de santé & Dashboard Streamlit / Plotly"
    ],
    deliverables: [
      "EWMA : 75 % de rappel, 100 % de précision, 0 fausse alarme et 19,8 j d'anticipation",
      "Architecture transposable au monitoring d'onduleurs photovoltaïques (PV)",
      "Tests automatisés pytest, rapports Parquet/CSV/JSON et démonstration vidéo Streamlit"
    ],
    stack: ["Python", "XGBoost", "Scikit-learn", "EWMA", "CUSUM", "Streamlit", "Plotly", "Pytest", "SCADA"],
    schematicType: "scada",
    images: [],
    videos: [
      {
        src: "assets/demos/windguard_scada_demo.mp4",
        poster: "assets/demos/windguard_scada_demo_poster.jpg",
        caption: "WindGuard Lite : santé des éoliennes, analyse des résidus EWMA/CUSUM et évaluation"
      }
    ]
  },
  {
    id: "serre-iot-n8n",
    title: "Serre Connectée — Docker, TimescaleDB, Grafana, n8n & IA",
    category: "iot",
    categoryLabel: "IoT & Maintenance",
    year: "2026",
    context: "Architecture Cloud-Edge IoT",
    featured: false,
    highlight: "6 microservices Docker · Agent IA Agronome FastAPI",
    summary:
      "Plateforme complète de supervision IoT déployée par Docker Compose : simulateur ESP32, broker Mosquitto, Node-RED, base temporelle TimescaleDB, tableaux de bord Grafana, workflows d'automatisation n8n et microservice FastAPI Agent IA Agronome (Gemini / Ollama).",
    architecture: [
      "Simulateur ESP32 -> Mosquitto MQTT",
      "Node-RED -> TimescaleDB (PostgreSQL)",
      "Grafana Dashboards",
      "n8n Workflows (Alertes & Chat IA)",
      "Service FastAPI IA (Gemini / Ollama)"
    ],
    deliverables: [
      "Stack Docker Compose prête à lancer (Mosquitto, TimescaleDB, Grafana, Node-RED, n8n, FastAPI)",
      "Dashboards Grafana provisionnés automatiquement et workflows n8n exportés",
      "Démonstration vidéo complète du système en fonctionnement"
    ],
    stack: ["Docker", "MQTT", "TimescaleDB", "Grafana", "Node-RED", "n8n", "FastAPI", "Python", "Gemini"],
    schematicType: "iot",
    images: [],
    videos: [
      {
        src: "assets/demos/serre_iot_demo.mp4",
        poster: "assets/demos/serre_iot_demo_poster.jpg",
        caption: "Démonstration Serre Connectée : Grafana, Node-RED, n8n et Agent IA Agronome"
      }
    ]
  },
  {
    id: "health-monitoring-iot",
    title: "IoT Health Monitoring — ECG AD8232, Flask & Flutter",
    category: "iot",
    categoryLabel: "IoT & Maintenance",
    year: "2025–2026",
    context: "Mini-Projet Biomédical · ISIMG",
    featured: false,
    highlight: "ECG AD8232 + Calcul BPM · API Flask RPi · App Flutter",
    summary:
      "Système de télésurveillance médicale économique : acquisition du signal ECG (AD8232) et température/humidité (DHT11) sur ESP32 avec détection de pics R et calcul BPM, transmission HTTP JSON vers un serveur Flask + SQLite sur Raspberry Pi et application mobile Flutter avec alertes.",
    architecture: [
      "AD8232 (ECG) + DHT11 -> ESP32 ADC 12 bits",
      "Filtrage & Calcul BPM (intervalles R-R)",
      "HTTP POST -> API Flask + SQLite (Raspberry Pi)",
      "Application Mobile Flutter (Alertes & Courbes ECG)"
    ],
    deliverables: [
      "Prototype matériel réel sur breadboard (ESP32, AD8232, électrodes ECG, DHT11)",
      "API REST Flask hébergée sur Raspberry Pi avec réception temps réel et base SQLite",
      "Application mobile Flutter et 2 démonstrations vidéo (Mobile + Serveur Raspberry Pi)"
    ],
    stack: ["ESP32", "AD8232", "DHT11", "Raspberry Pi", "Flask", "SQLite", "Flutter", "HTTP/REST"],
    schematicType: "ecg",
    images: [
      { src: "assets/projects/health_prototype.jpg", caption: "Prototype matériel câblé : ESP32, module ECG AD8232 avec électrodes et capteur DHT11" }
    ],
    videos: [
      {
        title: "Health Monitoring — App Flutter",
        src: "assets/demos/health_flutter_demo.mp4",
        poster: "assets/demos/health_flutter_demo_poster.jpg",
        caption: "Application Flutter Health Monitoring : alertes température/humidité, ECG et fréquence cardiaque"
      },
      {
        title: "Health Monitoring — API Flask RPi",
        src: "assets/demos/health_rpi_api_demo.mp4",
        poster: "assets/demos/health_rpi_api_demo_poster.jpg",
        caption: "Serveur API Flask sur Raspberry Pi : réception temps réel des trames JSON ESP32"
      }
    ]
  },
  {
    id: "iot-thermal-crypto",
    title: "Surveillance Thermique IoT & Sécurité MQTT (Fernet + SHA-256)",
    category: "iot",
    categoryLabel: "IoT & Maintenance",
    year: "2026",
    context: "IoT Sécurisé & Automatisation IA",
    featured: false,
    highlight: "Wokwi ESP32 + n8n + Gemini · Détection altération MITM",
    summary:
      "Double réalisation IoT combinant : (1) une architecture sous Wokwi (ESP32 MicroPython, DHT22, HiveMQ, n8n, agent Gemini et web Chart.js pour pilotage de relais en cas de surchauffe >40 °C) et (2) un banc de chiffrement + contrôle d'intégrité SHA-256 démasquant les attaques MQTT.",
    architecture: [
      "ESP32 MicroPython + DHT22 (Wokwi)",
      "MQTT HiveMQ / Broker local (Fernet + SHA-256)",
      "Détection d'intégrité & alertes >40 °C",
      "Workflow n8n + Agent Gemini + Chart.js"
    ],
    deliverables: [
      "Simulation complète Wokwi avec 2 démonstrations vidéo (Mode Normal & Mode Attaque)",
      "Détection en temps réel d'altération de payload MQTT via empreinte SHA-256"
    ],
    stack: ["ESP32", "MicroPython", "MQTT", "Fernet", "SHA-256", "n8n", "Gemini", "JavaScript", "Chart.js"],
    schematicType: "security",
    images: [],
    videos: [
      {
        title: "Surveillance Thermique IoT — Mode Normal",
        src: "assets/demos/mqtt_normal_demo.mp4",
        poster: "assets/demos/mqtt_normal_demo_poster.jpg",
        caption: "Simulation Wokwi Mode Normal : mesure DHT22, chiffrement et vérification d'intégrité SHA-256 valide"
      },
      {
        title: "Surveillance Thermique IoT — Mode Attaque",
        src: "assets/demos/mqtt_attaque_demo.mp4",
        poster: "assets/demos/mqtt_attaque_demo_poster.jpg",
        caption: "Simulation Wokwi Mode Attaque : altération malveillante du payload et alerte SHA-256 immédiate"
      }
    ]
  },
  {
    id: "pfa-voice-alarm",
    title: "PFA — Contrôle d'Alarme Vocale (ESP32 I2S + Whisper + Flutter)",
    category: "iot",
    categoryLabel: "IoT & Maintenance",
    year: "2026",
    context: "Projet de Fin d'Année",
    featured: false,
    highlight: "Audio I2S 16 kHz · Transcription Whisper · Banc Matériel + Flutter",
    summary:
      "Système d'alarme intelligente commandé par la voix : un ESP32 enregistre la voix via microphone I2S INMP441 à 16 kHz, gère l'affichage LCD I2C et l'horloge RTC, transmet l'audio à un serveur Flask exécutant OpenAI Whisper (modèle medium) et synchronise l'état avec une application Flutter.",
    architecture: [
      "Micro I2S INMP441 16 kHz -> ESP32 + RTC + LCD I2C",
      "Wi-Fi -> Serveur Flask Python",
      "OpenAI Whisper (ASR & extraction heure/action)",
      "Application Mobile Flutter"
    ],
    deliverables: [
      "Firmware ESP32 I2S + NTP/RTC + LCD I2C",
      "Backend Flask + Whisper pour parsing d'intentions vocales",
      "Démonstration vidéo sur banc matériel réel (ESP32, INMP441, LCD et application mobile)"
    ],
    stack: ["ESP32", "I2S", "Whisper", "Flask", "Flutter", "Dart", "RTC", "Wi-Fi"],
    schematicType: "audio",
    images: [],
    videos: [
      {
        src: "assets/demos/pfa_hardware_demo.mp4",
        poster: "assets/demos/pfa_hardware_demo_poster.jpg",
        caption: "Démonstration matérielle PFA : ESP32, micro INMP441, écran LCD et application mobile"
      }
    ]
  },

  // ================= IA, VISION & RAG =================
  {
    id: "cable-inspection-patchcore",
    title: "Inspection Visuelle de Câbles Industriels (PatchCore)",
    category: "ai",
    categoryLabel: "IA, Vision & RAG",
    year: "Déc. 2026",
    context: "Contrôle Qualité Industriel · Vision",
    featured: true,
    highlight: "PatchCore Anomaly Map · Seuil 0.784 · Latence ~642 ms",
    summary:
      "Application de contrôle qualité visuel pour l'inspection de câbles industriels reposant sur le modèle PatchCore : génération de cartes d'anomalies pixel-par-pixel, score d'anomalie, détection de dérive qualité par lot simulé, suivi historique, statistiques et réinitialisation après changement de lame.",
    architecture: [
      "Acquisition / Upload Image Câble",
      "Modèle PatchCore (Seuil 0.784)",
      "Carte de chaleur d'anomalie",
      "Verdict OK / NOK + Suivi Dérive Qualité (Streamlit)"
    ],
    deliverables: [
      "Interface Streamlit 3 pages (Inspection, Historique, Statistiques) avec mode lot simulé",
      "Démonstration vidéo complète d'inspection unitaire et de détection de dérive"
    ],
    stack: ["Python", "PatchCore", "Computer Vision", "Streamlit", "Anomaly Detection"],
    schematicType: "vision",
    images: [],
    videos: [
      {
        src: "assets/demos/cable_patchcore_demo.mp4",
        poster: "assets/demos/cable_patchcore_demo_poster.jpg",
        caption: "Inspection câbles PatchCore : carte d'anomalie, score temps réel, historique et dérive qualité"
      }
    ]
  },
  {
    id: "projet-rag-pdf",
    title: "Assistant RAG PDF Multi-LLM (LangChain + FAISS)",
    category: "ai",
    categoryLabel: "IA, Vision & RAG",
    year: "Déc. 2026",
    context: "IA Générative & Recherche Sémantique",
    featured: false,
    highlight: "Embeddings locaux MiniLM + FAISS · Gemini / Groq / Ollama · 14 captures",
    summary:
      "Assistant conversationnel de question-réponse sur documents PDF combinant découpage récursif, embeddings locaux HuggingFace (all-MiniLM-L6-v2), index vectoriel persistant FAISS, interface Streamlit et support multi-fournisseurs (Gemini 2.5 Flash, Groq Llama 3.1, Ollama local).",
    architecture: [
      "PDF Loader & Text Splitter",
      "Embeddings all-MiniLM-L6-v2",
      "Index Vectoriel FAISS local",
      "LLM Router (Gemini / Groq / Ollama)",
      "Interface Streamlit avec citations"
    ],
    deliverables: [
      "Moteur RAG modulaire et interface Streamlit multi-documents avec citations de sources",
      "Mode CLI interactif/non-interactif et sauvegarde persistante de l'index FAISS"
    ],
    stack: ["Python", "LangChain", "FAISS", "HuggingFace", "Gemini", "Groq", "Ollama", "Streamlit"],
    schematicType: "rag",
    images: [
      { src: "assets/projects/rag_ab.png", caption: "Vue navigateur complète de l'Assistant RAG Streamlit" },
      { src: "assets/projects/rag_10.png", caption: "Réponse structurée en tableau à partir du Guide des procédures RH" },
      { src: "assets/projects/rag_11.png", caption: "Résumé séquentiel généré avec étapes, délais et responsables" },
      { src: "assets/projects/rag_12.png", caption: "Panneau dépliable des sources consultées dans l'index FAISS" },
      { src: "assets/projects/rag_13.png", caption: "Garde-fou anti-hallucination : information absente signalée avec exactitude" },
      { src: "assets/projects/rag_14.png", caption: "Interface complète avec paramètres fournisseur LLM et passages récupérés" },
      { src: "assets/projects/rag_15.png", caption: "Téléversement et gestion dynamique de plusieurs documents PDF" },
      { src: "assets/projects/rag_1.png", caption: "CLI : chargement HuggingFace, découpage en chunks et création de l'index FAISS" },
      { src: "assets/projects/rag_2.png", caption: "CLI : récupération des passages sémantiques pertinents via FAISS" },
      { src: "assets/projects/rag_3.png", caption: "CLI : réponse structurée générée via Groq avec citations de pages" },
      { src: "assets/projects/rag_4.png", caption: "CLI : synthèse séquentielle complète avec références documentaires" },
      { src: "assets/projects/rag_5.png", caption: "CLI : rechargement instantané de l'index FAISS depuis le disque" },
      { src: "assets/projects/rag_8.png", caption: "Validation des dépendances Python (dotenv, faiss, streamlit, sentence_transformers)" },
      { src: "assets/projects/rag_9.png", caption: "Vérification de la configuration de clé API via python-dotenv" }
    ],
    videos: []
  },
  {
    id: "objets-table-yolox",
    title: "Objets sur la Table — Détection YOLOX & Inventaire Stable",
    category: "ai",
    categoryLabel: "IA, Vision & RAG",
    year: "Déc. 2026",
    context: "Vision par Ordinateur · Edge",
    featured: false,
    highlight: "YOLOX 80 classes FR · Événements AJOUT / RETRAIT CSV",
    summary:
      "Pipeline de surveillance d'espace de travail sur PC ou Raspberry Pi basé sur YOLOX (modèle standard ou léger 9 Mo) avec filtrage d'objets de table traduits en français, stabilisation temporelle de l'inventaire et journalisation CSV des événements d'ajout et de retrait.",
    architecture: [
      "Caméra / Image",
      "Inférence YOLOX (80 classes)",
      "Filtre objets de table (FR)",
      "Inventaire stable -> Journal CSV AJOUT/RETRAIT"
    ],
    deliverables: [
      "Détecteur temps réel + mode validation sur image statique",
      "Historisation automatique des variations d'inventaire en CSV"
    ],
    stack: ["Python", "YOLOX", "OpenCV", "Raspberry Pi", "Computer Vision"],
    schematicType: "vision",
    images: [],
    videos: []
  },
  {
    id: "autoencodeur-mnist",
    title: "Autoencodeur Débruiteur MNIST — Étude Deep Learning",
    category: "ai",
    categoryLabel: "IA, Vision & RAG",
    year: "Déc. 2026",
    context: "Deep Learning · Travaux Pratiques",
    featured: false,
    highlight: "Espace latent 2D · Courbes PSNR vs sigma & Généralisation",
    summary:
      "Étude expérimentale complète sur les autoencodeurs débruiteurs appliqués à MNIST : évaluation de la taille du bottleneck, visualisation de l'espace latent 2D, analyse PSNR en fonction du niveau de bruit gaussien et tests de généralisation hors distribution.",
    architecture: [
      "Images MNIST + Bruitage gaussien (sigma)",
      "Encodeur -> Bottleneck / Espace latent 2D",
      "Décodeur -> Reconstruction",
      "Évaluation Loss, PSNR & Tableaux CSV"
    ],
    deliverables: [
      "Notebook Jupyter reproductible et figures haute résolution",
      "Rapport scientifique complet et métriques quantitatives CSV"
    ],
    stack: ["Python", "Deep Learning", "Autoencoders", "Jupyter", "NumPy", "Matplotlib"],
    schematicType: "ai",
    images: [
      { src: "assets/projects/mnist_reconstructions.png", caption: "Comparaison images bruitées vs reconstructions par l'autoencodeur" },
      { src: "assets/projects/mnist_latent.png", caption: "Projection de l'espace latent 2D appris par l'encodeur" },
      { src: "assets/projects/mnist_psnr.png", caption: "Évolution du PSNR en fonction de l'écart-type du bruit (sigma)" }
    ],
    videos: []
  },

  // ================= WEB, DOCKER & BLOCKCHAIN =================
  {
    id: "steg-crc-dashboard",
    title: "STEG Gabès — Portail CRC de Gestion des Incidents",
    category: "web",
    categoryLabel: "Web & Blockchain",
    year: "Juil. 2025",
    context: "Stage Développement Logiciel · STEG Gabès",
    featured: false,
    highlight: "PHP / MySQL · Carte GPS interactive · 27 captures complètes",
    summary:
      "Application web métier développée lors du stage à la STEG Gabès pour le suivi des incidents et de la maintenance du réseau électrique : authentification hachée, gestion des rôles (admin, agents de maintenance/surveillance, techniciens), carte GPS interactive, statistiques, notifications email et rapports PDF.",
    architecture: [
      "Authentification PHP + Gestion des rôles",
      "Base de données MySQL (PDO)",
      "Carte GPS Interactive (Postes HT/MT & Lignes)",
      "Statistiques + PHPMailer + Rapports PDF Dompdf"
    ],
    deliverables: [
      "Portail multi-rôles complet (Admin, Agents de surveillance et maintenance, Techniciens)",
      "Carte interactive GPS, planification d'équipes, alertes email automatisées et rapports PDF Dompdf"
    ],
    stack: ["PHP", "MySQL", "PDO", "Dompdf", "PHPMailer", "GPS", "HTML/CSS"],
    schematicType: "web",
    images: [
      { src: "assets/projects/crc_13.png", caption: "Carte GPS interactive du réseau électrique : état des postes et lignes" },
      { src: "assets/projects/crc_06.png", caption: "Tableau de bord Agent : Postes HT/MT, alertes critiques et charge moyenne" },
      { src: "assets/projects/crc_04.png", caption: "Statistiques et indicateurs clés de performance réseau" },
      { src: "assets/projects/crc_23.png", caption: "Tableau de bord Administrateur : connexions, rapports et utilisateurs actifs" },
      { src: "assets/projects/crc_01.png", caption: "Portail de connexion sécurisée du Centre Régional de Conduite" },
      { src: "assets/projects/crc_26.png", caption: "Vérification d'identité avant modification des informations utilisateur" },
      { src: "assets/projects/crc_24.png", caption: "Formulaire de mise à jour des informations du compte" },
      { src: "assets/projects/crc_25.png", caption: "Interface de réinitialisation sécurisée du mot de passe" },
      { src: "assets/projects/crc_12.png", caption: "Tableau de bord Agent de maintenance : suivi des alertes du jour" },
      { src: "assets/projects/crc_11.png", caption: "Vue des lignes critiques (> 2 jours) et postes récemment affectés" },
      { src: "assets/projects/crc_05.png", caption: "Tableau détaillé des postes récemment affectés par des alertes" },
      { src: "assets/projects/crc_14.png", caption: "Gestion des lignes : modification d'état et vérification des coupures" },
      { src: "assets/projects/crc_15.png", caption: "Gestion des états : ajout d'une nouvelle alerte sur poste" },
      { src: "assets/projects/crc_08.png", caption: "Planification d'équipe de maintenance sur lignes coupées" },
      { src: "assets/projects/crc_10.png", caption: "Affectation des techniciens disponibles aux alertes postes" },
      { src: "assets/projects/crc_07.png", caption: "Suivi des lignes actuellement en cours de maintenance" },
      { src: "assets/projects/crc_09.png", caption: "Suivi et résolution des postes en cours de maintenance" },
      { src: "assets/projects/crc_18.png", caption: "Pagination et état En-Service des postes dans la vue d'ensemble" },
      { src: "assets/projects/crc_19.png", caption: "Table CRUD des postes MT/HT avec charge et coordonnées GPS" },
      { src: "assets/projects/crc_20.png", caption: "Formulaire d'ajout et de géolocalisation d'un nouveau poste" },
      { src: "assets/projects/crc_21.png", caption: "Gestion des comptes et rôles (Admin, Surveillance, Maintenance, Technicien)" },
      { src: "assets/projects/crc_22.png", caption: "Formulaire de création de nouveaux comptes agents" },
      { src: "assets/projects/crc_16.png", caption: "Module Rapports des lignes avec téléchargement PDF" },
      { src: "assets/projects/crc_17.png", caption: "Module Rapports des postes avec filtres et export PDF" },
      { src: "assets/projects/crc_28.png", caption: "Aperçu d'impression / génération du rapport PDF de ligne (Dompdf)" },
      { src: "assets/projects/crc_02.png", caption: "Email automatique d'assignation de maintenance de ligne" },
      { src: "assets/projects/crc_03.png", caption: "Email automatique de relance pour alerte critique > 2 jours" }
    ],
    videos: []
  },
  {
    id: "agritrace-blockchain",
    title: "AgriTrace — Traçabilité Agricole sur Blockchain Ethereum",
    category: "web",
    categoryLabel: "Web & Blockchain",
    year: "2026",
    context: "Projet Blockchain · Web3",
    featured: false,
    highlight: "Smart Contract Solidity 0.8.28 · Hardhat · DApp Web3 + MetaMask",
    summary:
      "Solution décentralisée de traçabilité de lots agricoles de la ferme à la distribution : contrat intelligent Solidity gérant les transitions d'état (Cree, EnTransit, Livre, Vendu, Litige) et les preuves IPFS, suite de tests Hardhat/Chai et DApp Web3.js connectée à MetaMask/Ganache avec QR Code.",
    architecture: [
      "Smart Contract Solidity 0.8.28",
      "Hardhat + Ethers.js v6 + Tests Chai",
      "Références IPFS + Contrôle d'accès Owner",
      "Frontend Web3.js + MetaMask + QR Code"
    ],
    deliverables: [
      "Smart contract compilé, déployé et validé par tests automatisés Hardhat",
      "DApp web interactive et démonstration vidéo complète avec MetaMask & Ganache"
    ],
    stack: ["Solidity", "Hardhat", "Ethereum", "Web3.js", "Ethers.js", "IPFS", "JavaScript"],
    schematicType: "blockchain",
    images: [
      { src: "assets/projects/agritrace_test.png", caption: "Résultats des tests automatisés Hardhat du smart contract AgriTrace" }
    ],
    videos: [
      {
        title: "AgriTrace Blockchain — Démonstration complète (5 min)",
        src: "assets/demos/agritrace_dapp_demo.mp4",
        poster: "assets/demos/agritrace_dapp_demo_poster.jpg",
        caption: "Démonstration complète AgriTrace (5 min) : cycle Fermier -> Transporteur -> Distributeur avec MetaMask & Ganache"
      }
    ]
  },
  {
    id: "hotel-docker-php",
    title: "Gestion Hôtelière Conteneurisée (PHP / MySQL / Docker)",
    category: "web",
    categoryLabel: "Web & Blockchain",
    year: "2026",
    context: "Web & Conteneurisation",
    featured: false,
    highlight: "Docker Compose 3 services · MySQL 8 Healthcheck · CRUD complet",
    summary:
      "Application web de gestion de chambres, clients et réservations hôtelières packagée avec Docker Compose : serveur Apache/PHP personnalisé, base MySQL 8 initialisée par script SQL avec volume persistant et healthcheck, et administration phpMyAdmin sur réseau bridge isolé.",
    architecture: [
      "Conteneur PHP/Apache (Dockerfile)",
      "MySQL 8 (Schema + Healthcheck + Volume persistant)",
      "phpMyAdmin sur réseau bridge isolé"
    ],
    deliverables: [
      "Stack Docker Compose reproductible en une commande",
      "Modules CRUD complets : chambres, clients, réservations, modification et suppression"
    ],
    stack: ["Docker", "Docker Compose", "PHP", "MySQL 8", "phpMyAdmin", "SQL"],
    schematicType: "web",
    images: [],
    videos: []
  }
];
