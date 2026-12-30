# Portfolio — Alaa Sassi

Site portfolio statique présentant **26 réalisations** et **19 démonstrations vidéo** réparties en 5 pôles :
1. **Robotique & Systèmes Autonomes** (RoboGuard AI multi-modèles, Finger Vision gestes de la main RPi, Ultimate HeadPose Studio RPi 4, Détection Somnolence Pi 4)
2. **Embarqué, Hardware & Automatisme** (CAN-Guard, ClusterNode KiCad PCB, Automatisation & PROFINET Siemens S7-1200/WinCC, SafeBrake AUTOSAR, ADAS V3 SolidWorks, Acquisition IMU LabVIEW, Distributeur STM32F4, FreeRTOS STM32F4)
3. **IoT Industriel, Santé & Maintenance Prédictive** (IndustriGuard IIoT, Stage GE Vernova MQTT/TLS + Random Forest avec 29 captures, WindGuard Lite SCADA avec démo vidéo, Serre Connectée Docker/n8n, IoT Health Monitoring, Sécurité MQTT Fernet/SHA-256, PFA Alarme Vocale Whisper)
4. **IA, Vision par Ordinateur & RAG** (Inspection Visuelle de Câbles PatchCore, Assistant RAG PDF Multi-LLM avec 14 captures, Objets sur la Table YOLOX, Autoencodeur Débruiteur MNIST)
5. **Web, Docker & Blockchain** (Stage STEG Gabès Portail CRC PHP/MySQL/GPS/Dompdf avec 27 captures, AgriTrace Solidity/Hardhat/Web3, Gestion Hôtelière Docker)

## Aperçu local & mise en ligne

- **Page principale** : `portfolioAlaa.html` (avec redirection automatique depuis `index.html` pour l'hébergement web).
- **Aperçu local** :
  ```powershell
  python -m http.server 8090
  ```
  puis ouvrir `http://localhost:8090/portfolioAlaa.html` (ou `http://localhost:8090/`).
- **Mise en ligne (ex. GitHub Pages / Netlify / Vercel)** : déposer tout le contenu du dossier dans un dépôt ou projet nommé **`portfolioAlaa`** ; la racine redirigera automatiquement vers `portfolioAlaa.html`.
