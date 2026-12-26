# DSGW-210-HA Home Assistant Gateway

<div style={{textAlign: 'center'}}>

<button onClick={() => window.print()} style={{ display: 'inline-block', backgroundColor: '#F6940B', color: '#ffffff', padding: '10px 25px',cursor:'pointer', textDecoration: 'none', borderRadius: '4px' }}>Print</button>

</div>

### Model List

|   **Model**   | **Wifi 2.4G/5G**  | **Bluetooth5.2** | **Zigbee3.0** | LTE CatM1 | LTE Cat1 | Li Battery | LTE CatM4 |
| :-----------: | :---------------: | :--------------: | :-----------: | :-------: | :------: |:---------: |:--------: |
| DSGW-210-F-1  |       ●           |           ●      |       ●       |     ●     |          |      ●     |           |

## 1. Product Introduction

### 1.1 Purpose and Description

The DSGW-210-HA, powered by Roombanker, is an advanced smart device that extends the capabilities of the DSGW-210 Edge Computer Gateway. It is a highly efficient, out-of-the-box device that allows users to run Home Assistant and experience the world's best home automation in the easiest way possible.

Integrating over 1000 different devices and services, the DSGW-210-HA enables users to build powerful automation and gain insight into their energy usage. It is a complete local alternative to solutions such as SmartThings and HomeBridge, offering an easy-to-use interface and enabling local control of smart home devices without relying on the cloud.

By keeping everything local, the DSGW-210-HA offers better security, greater reliability and more flexibility than many cloud-connected devices.

### 1.2 What is the Home Assistant

Home Assistant is a free and open-source home automation software that acts as a central control system for smart home devices, focusing on local control and privacy. It can be accessed via a web- based user interface, companion apps for Android and iOS, or voice commands through supported virtual assistants such as Google Assistant or Amazon Alexa.

The software supports IoT technologies, devices, software, applications, and services through modular integration components. These components include native integrations for local connectivity protocols such as Zigbee and Z-Wave and support for controlling proprietary ecosystems if they provide access through a public API for third-party interfaces.

Once installed as a computing device, the Home Assistant acts as a central control system for home automation, commonly referred to as an intelligent home 'hub,' 'bridge,' 'gateway,' 'controller,' or 'coordinator.’ With an emphasis on local control and privacy, Home Assistant provides users a flexible and secure way to manage their smart home devices.

### 1.3 Home Assistant Features

**Works with over 1000+ Integrations**

Home Assistant integrates with over a thousand different devices and services. Once started, Home Assistant will automatically scan your network for known devices and allow you to easily set them up.

**Powerful Automation**

Once you have integrated all your devices at home, you can unleash Home Assistant’s advanced automation engine to make your homework for you.

- Turn on the light when the sun sets or when coming home
- Alert you when you leave your garage door open.

**Extend your System with Add-ons**

Home Assistant is not just limited to Home Assistant. Easily install other applications that will help you manage your home.

- Run AdGuard, a DNS-based ad blocker
- Run third-party automation engines like Node-Red
- Turn Home Assistant Blue into a Spotify Connect target

**All your Smart Home Data stays Local**

Home Assistant keeps your data local. No need for a cloud. Home Assistant communicates with your devices locally and will fall back to pulling in data from the cloud if there is no other option. No data is stored in the cloud, and everything is processed locally.

**Companion Mobile Apps**

Use the official Home Assistant app, a convenient companion to quickly control your devices and be notified when things happen in your home, even on your wrist, using the Apple Watch. You can control your lights, thermostat, TV, and music. Home Assistant integrates with over 1,000 different devices and services via the DSGW-210-HA. It works with popular brands like Philips Hue and that odd-ball lightbulb you picked up at a sale.

Home Assistant isn’t limited to integrating hardware devices either. Your dashboards and automation can also use services to get information about your commute, air quality in your area, or the latest currency exchange rates.

**Use Pre-Made Automation or Create Your Own**

Everything in your home becomes a data point and can be automated in the DSGW- 210-HA. The user can create powerful automation, or select one of the many automation blueprints contributed by Home Assistant’s global community of usersby using the advanced automation editor. Blueprints are templates that you can easily configure, like picking a presence sensor and an area to create presence-based automation.

The apps can also send your location home to use presence detection as part of your automation. Data is sent directly to your home without access by third parties.

**Track and Manage Energy Consumption**

The home energy management feature as the main feature of the Home Assistant Gateway enables the user to track the home energy consumption. The user can monitor both how much energy they’re using at the moment and trends over time via connecting DSGW-210-HA with a supported smart end device.

**DSGW-210-HA is Configurable and Open**

DSGW-210-HA contains a TF Card extension port. As you install more third-party applications or collect more sensor data, you can expand storage capacity by upgrading eMMC flash storage, or by using TF Card.
 DSGW-210-HA comes with the latest and greatest Zigbee radio chip, which can be compatible with the upcoming Matter smart home connectivity standard, from Silicon Labs to communicate with smart devices in your home. In addition to Zigbee, it also has an integrated Z-Wave protocol.

**Access from anywhere**

DSGW-210-HA is not just limited to local control. It also supports remote control. Using the official Home Assistant App, you can quickly access your Home Assistant instance from anywhere. At the same time, all data between your phone and your Home Assistant instance is fully encrypted.

### 1.4 The official ways to install Home Assistant

Now the user can install the Home Assistant in four official and supported ways:

- Home Assistant OS
- Home Assistant Container
- Home Assistant Core

* Home Assistant Supervised

Home Assistant Supervised is no longer pre-installed on the DSGW-210-F-1-HA. The gateway now comes with Home Assistant OS pre-installed (Download HA OS frmware here: https://drive.google.com/file/d/1ENzvBPtRXLzBrBifuteMF51mdgUWQ1C0/view?pli=1). All of those four installations have some pros and Cons and the comparison about them is listed in the following table. <br />

| Method          | OS   | Container | Core | Supervised |
| --------------- | ---- | --------- | ---- | ---------- |
| Automation      | ●    | ●         | ●    | ●          |
| Dashboards      | ●    | ●         | ●    | ●          |
| Integrations    | ●    | ●         | ●    | ●          |
| Blueprints      | ●    | ●         | ●    | ●          |
| Uses Container  | ●    | ●         |      | ●          |
| Supervisor      | ●    |           |      | ●          |
| Add-ons         | ●    |           |      | ●          |
| Backups         | ●    | ●         | ●    | ●          |
| Managed Restore | ●    |           |      | ●          |
| Managed OS      | ●    |           |      |            |

### 1.5 Hardware Block Diagram

![](/img/block-diagrams/dsgw-210-block-diagram.svg)

## 2. Mechanical Requirement

### 2.1 Drawings

<div className="dusun-drawing-grid">
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-210HA/draw1.png" alt="DSGW-210 HA Top Appearance" />
  <img src="https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-210HA/draw2.png" alt="DSGW-210 HA Side Appearance" />
</div>

### 2.2 Interface and Dimension

![DSGW-210 Interface and Mechanical Dimensions](/img/diagrams/dsgw-210-interface-dimension.svg)



## 3. Specification

### 3.1 Technical Specification

| Category              | Specifications                                               |
| --------------------- | ------------------------------------------------------------ |
| CPU                   | RK3328 Quad-core Cortex A53                                  |
| System                | Home Assistant OS                                            |
| RAM                   | 2GB                                                          |
| eMMC                  | 32GB/64GB                                                    |
| Power Supply          | USB Type-C 5V/3A                                             |
| Reset Button          | The reset button is a hole button, After pressing the reset button for more than 5 seconds, the Locator will be restored to the factory settings |
| Switch                | On/Off power                                                 |
| Network Interface     | WAN/LAN variable                                             |
| USB                   | USB2.0                                                       |
| SIM                   | Micro SIM card slot                                          |
| TF                    | Up to 128GB TF card                                          |
| Indicator  LEDs(RGB)  | Power  LED                                                   |
| Wireless protocol     | Zigbee,Z-Wave                                                |
| Antenna               | Zigbee PCB Antenna, Z-Wave FPC  Antenna                      |
| Li Battery            | 5000 mAh                                                     |
| Installation method   | Flat, Ceiling, DIN                                           |
| RTC                   | Real-Time Clock operated from an onboard  battery            |
| Operating Temperature | -10℃~60℃                                                     |
| Storage Temperature   | -40℃~85℃                                                     |
| Operating humidity    | 10%~90%                                                      |
| IP rating             | IP22                                                         |
| Cooling               | Heat dissipation silicone/aluminum                           |
| Current               | 500mA@5V                                                     |

### 3.2 Communication Performance

#### 3.2.1 Wi-Fi Performance

| Parameter | Specification |
| :--- | :--- |
| **IEEE Wireless LAN standard** | IEEE802.11ac, IEEE802.11n, IEEE802.11g, IEEE802.11b |
| **Data Rate** | IEEE 802.11b Standard Mode:1,2,5.5,11Mbps<br />IEEE 802.11g Standard Mode:6,9,12,18,24,36,48,54 Mbps<br />IEEE 802.11n: MCS0~MCS7 @ HT20/ 2.4GHz band<br />​                         MCS0~MCS7 @ HT40/ 2.4GHz band<br />​                         MCS0~MCS9 @ HT40/ 5GHz band<br />IEEE 802.11ac: MCS0~MCS9 @ VHT80/ 5GHz band |
| **Sensitivity** | VHT80 MCS9: -60dBm@10% PER(MCS9) /5GHz band<br />HT40 MCS9: -63dBm@10% PER(MCS9) /5GHz band<br />HT40 MCS7: -70dBm@10% PER(MCS7) /2.4GHz band<br />HT20 MCS7 : -71dBm@10% PER(MCS7) /2.4GHz band |
| **Transmit Power** | IEEE 802.11ac: 13dBm @HT80 MCS9 /5GHz band<br />IEEE 802.11ac: 16dBm @HT80 MCS0 /5GHz band<br />IEEE 802.11n: 14dBm @HT20/40 MCS7 /5GHz band<br />IEEE 802.11n: 16dBm @HT20/40 MCS0 /5GHz band<br />IEEE 802.11n: 16dBm @HT20/40 MCS7 /2.4GHzband<br />IEEE 802.11g: 16dBm @54MHz<br />IEEE 802.11b: 18dBm @11MHz |
| **Wireless Security** | WPA/WPA2, WEP, TKIP, and AES |
| **Working mode** | Bridge, AP Client |
| **Range** | 50 meters maximum, open field |
| **Transmit Power** | 17dBm |
| **Highest Transmission Rate** | 300Mbps |
| **Frequency offset** | +/- 50KHZ |
| **Frequency Range (MHz)** | 2412.0~2483.5 |
| **Low Frequency (MHz)** | 2400 |
| **High Frequency (MHz)** | 2483.5 |
| **E.i.r.p (Equivalent Isotopically Radiated power) (mW)** | <100mW |
| **Bandwidth (MHz)** | 20MHz/40MHz |
| **Modulation** | BPSK/QPSK, FHSSCCK/DSSS, 64QAM/OFDM |

#### 3.2.2 Zigbee Performance

| Parameter | Specification |
| :--- | :--- |
| **TX Power** | 17.5dBm |
| **Range** | 100 meters maximum, open field |
| **Receiving Sensitivity** | -94dBm |
| **Frequency offset** | +/-20KHZ |
| **Frequency Range (MHz)** | 2400.0~2483.5 |
| **Low Frequency (MHz)** | 2400 |
| **High Frequency (MHz)** | 2483.5 |
| **E.i.r.p (Equivalent Isotopically Radiated power) (mW)** | <100mW |
| **Bandwidth (MHz)** | 5MHz |
| **Modulation** | OQPSK |

#### 3.2.3 Z-Wave Performance

| Parameter | Specification |
| :--- | :--- |
| **TX Power** | up to13dBm(20mW) |
| **RX sensitivity** | @100kbps-97.5dBm |
| **Range** | 100 meters maximum, open field |
| **Default Frequency** | 916MHz(Different country with different frequency) |

#### 3.2.4 WAN/LAN

| Parameter | Specification |
| :--- | :--- |
| **Specification** | 10/100Mbps |


## 4. QA Requirement

| Information Description |          Standard(Yes) Custom(No)           |
| :---------------------: | :-----------------------------------------: |
|       ESD Testing       |                     Yes                     |
|   RF Antenna Analysis   |                     Yes                     |
|  Environmental Testing  |                     Yes                     |
|   Reliability Testing   |                     Yes                     |
|      Certification      | ECC, CE, SRRC, Bluetooth (BQB), PTCRB, RoHs |

