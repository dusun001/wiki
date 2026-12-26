# DSGW-040 Smart Gateway L-Serial

<div style={{textAlign: 'center'}}>

<button onClick={() => window.print()} style={{ display: 'inline-block', backgroundColor: '#F6940B', color: '#ffffff', padding: '10px 25px',cursor:'pointer', textDecoration: 'none', borderRadius: '4px' }}>Print</button>

</div>

### Model List

**Category A ( In Stock, Lead Time: 1~2 Weeks )**

| Model      | Wi-Fi 2.4G | Bluetooth 5.2 | Zigbee3.0 | LTE Cat M1 |
| ---------- | ---------- | ------------- | --------- | ---------- |
| DSGW-040-1 | ●          | ●             |           |            |
| DSGW-040-2 | ●          | ●             |           | ●          |

**Category B (Built by Order, Lead Time: 3~4 Weeks)**

| Model      | Wi-Fi 2.4G | Bluetooth 5.2 | Zigbee3.0 | LTE Cat M1 |
| ---------- | ---------- | ------------- | --------- | ---------- |
| DSGW-040-3 | ●          |               | ●         |            |

**Category C (Built by Order , Lead Time More Than 8 Weeks , MOQ: 500 )**

| Model       | Wi-Fi 2.4G | Bluetooth 5.2 | Zigbee3.0 | Z-Wave | LTE Cat M1 | LTE Cat1 | Li Battery |
| ----------- | ---------- | ------------- | --------- | ------ | ---------- | -------- | ---------- |
| DSGW-040-4  | ●          |               | ●         |        | ●          |          |            |
| DSGW-040-5  | ●          |               |           | ●      |            |          |            |
| DSGW-040-6  | ●          |               |           | ●      | ●          |          |            |
| DSGW-040-7  | ●          | ●             | ●         | ●      | ●          |          |            |
| DSGW-040-8  | ●          | ●             |           |        |            | ●        |            |
| DSGW-040-9  | ●          | ●             | ●         |        | ●          |          |            |
| DSGW-040-10 | ●          | ●             | ●         |        | ●          |          |            |
| DSGW-040-11 | ●          | ●             | ●         | ●      | ●          |          | ●          |
| DSGW-040-12 | ●          | ●             |           |        | ●          |          | ●          |
| DSGW-040-13 | ●          | ●             |           | ●      | ●          |          | ●          |
| DSGW-040-14 | ●          | ●             | ●         | ●      |            |          |            |
| DSGW-040-15 | ●          |               | ●         |        |            | ●        |            |
| DSGW-040-16 | ●          |               | ●         |        |            | ●        | ●          |
| DSGW-040-17 | ●          | ●             | ●         |        | ●          |          | ●          |

## 1. Product Introduction

### 1.1 Purpose and Description

The DSGW-040 Smart Gateway L Series, developed specifically for IoT Gateway developers, is tailored to serve a variety of industries, such as smart homes, intelligent security, and pension services. As a central device, it incorporates multiple wireless protocols like Wi-Fi2.4G, Zigbee 3.0, BLE5.2, and LTE Cat M1.

DSGW-040 is specifically designed for the IoT gateway developer to customize the firmware logic. The IoT gateway developer can build custom firmware from the bottom layer of the hardware. It aims to accelerate IoT Gateway development with pre-integrated, comprehensive, and fully documented out-of-the-box guidance and support.

### 1.2 Purpose and Description

* CPU: MT7620A 580MHz MIPS® 24KEc™ 
* Operating System (OS): OpenWrt
* DC 5V power supply
* IEEE802.11n, IEEE802.11g, IEEE 802.11b protocols
* Supports Wi-Fi2.4G, BLE5.2, Zigbee3.0 and LTE CAT M1
* RAM: 128MB (Free Space 80MB)
* Flash: 16MB. Free Space: 8MB (Development space for users)
* One LAN, One WAN network port

### 1.3 Hardware Block Diagram

![](/img/block-diagrams/dsgw-040-block-diagram.svg)

## 2. Mechanical Requirement

### 2.1 Drawings

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/draw.jpg)

### 2.2 Interface and Dimension

![DSGW-040 Interface Layout and Mechanical Dimensions](/img/diagrams/dsgw-040-interface-dimension.svg)

### 2.4 What’s in the Box

| **Item**      | **Quantity** | **Note** |
| ------------- | ------------ | -------- |
| Gayeway       | 1            |          |
| Network Cable | 1            |          |
| Adapter       | 1            |          |



## 3. Specification

### 3.1 Technical Specification

| **Category**          | **Specifications**                                           |
| --------------------- | ------------------------------------------------------------ |
| CPU                   | MT7620A                                                      |
| System                | OpenWrt                                                      |
| RAM                   | 128MB                                                        |
| Flash                 | 16MB                                                         |
| Network Interface     | 1 * 10/100 Mbps LAN port, 1 *  10/100 Mbps WAN port          |
| Indicator LEDs        | The  Zigbee/BLE LED flashes when a signal is received. <br />The  Network LED indicates RED when no establishing a network connection. <br />The  Network LED indicates GREEN when a network connection is established. |
| Power Supply          | DC Input, input voltage range is 4.5V to  5V. The power seat aperture is 3.5mm. The needle diameter is 1.35mm and is  positive. The power adapter: 100-240V 50/60HZ. Output is 5V/2A. |
| Reset                 | Factory reset button. To reset the  Gateway to its original factory settings, press and hold it for more than 10 seconds |
| Installation          | Flat, Ceiling                                                |
| Weight                | TBD                                                          |
| Operating Temperature | -10℃~55℃                                                     |
| Storage Temperature   | -40℃~65℃                                                     |
| Operating humidity    | 10%~90%                                                      |
| IP Rating             | IP 22                                                        |

### 3.2 Communication Performance

#### 3.2.1 Wi-Fi Performance

| Parameter | Specification |
| :--- | :--- |
| **IEEE Wireless LAN standard** | IEEE802.11n, IEEE802.11g, IEEE802.11b |
| **Data Rate** | IEEE 802.11b Standard Mode:1,2,5.5,11Mbps<br />IEEE 802.11g Standard Mode:6,9,12,18,24,36,48,54 Mbps<br />IEEE 802.11n: MCS0~MCS7 @ HT20/ 2.4GHz band<br />​                         MCS0~MCS7 @ HT40/ 2.4GHz band |
| **Sensitivity** | HT40 MCS7: -70dBm@10% PER(MCS7) /2.4GHz band<br />HT20 MCS7: -71dBm@10% PER(MCS7) /2.4GHz band |
| **Transmit Power** | IEEE 802.11n: 16dBm @HT20/40 MCS7 /2.4GHzband<br />IEEE 802.11g: 16dBm @54MHz<br />IEEE 802.11b: 18dBm@11MHz |
| **Wireless Security** | WPA/WPA2, WEP, TKIP, and AES |
| **Working mode** | Bridge, AP Client |
| **Range** | 50 meters maximum, open field |
| **Transmit Power** | 17dBm |
| **Highest Transmission Rate** | 300Mbps |
| **Frequency offset** | +/- 50KHZ |
| **Frequency Range (MHz)** | 2412.0~2483.5 |
| **Low Frequency (MHz)** | 2400 |
| **High Frequency (MHz)** | 2483.5 |
| **E.i.r.p (Equivalent Isotopically Radiated power) (mW)** | < 100mW |
| **Bandwidth (MHz)** | 20MHz/40MHz |
| **Modulation** | BPSK/QPSK, FHSSCCK/DSSS, 64QAM/OFDM |

#### 3.2.2 Bluetooth Performance

| Parameter | Specification |
| :--- | :--- |
| **TX Power** | 19.5dBm |
| **Range** | 150 meters minimum, open field |
| **Receiving Sensitivity** | -80dBm@0.1%BER |
| **Frequency offset** | +/-20KHZ |
| **Frequency Range (MHz)** | 2401.0~2483.5 |
| **Low Frequency (MHz)** | 2400 |
| **High Frequency (MHz)** | 2483.5 |
| **E.i.r.p (Equivalent Isotopically Radiated power) (mW)** | < 10mW |
| **Bandwidth (MHz)** | 2MHz Modulation: GFSK |

#### 3.2.3 Zigbee Performance

| Parameter | Specification |
| :--- | :--- |
| **Range** | 100 meters maximum, open field |
| **Transmit Power** | 17.5dBm |
| **Highest Transmission Rate** | 250Kbps |
| **Frequency offset** | +/- 20KHZ |
| **Receiving Sensitivity** | -94dBm |
| **Frequency Range (MHz)** | 2401.0~2483.5 |
| **Low Frequency (MHz)** | 2400 |
| **High Frequency (MHz)** | 2483.5 |
| **E.i.r.p (Equivalent Isotopically Radiated power) (mW)** | <100mW |
| **Bandwidth (MHz)** | 5MHz |
| **Modulation** | OQPSK |

#### 3.2.4 LTE CatM1

| Parameter | Specification |
| :--- | :--- |
| **Operating Frequency Band** | 850/900/1800/1900MHZ |
| **Global** | LTE: FDD: B1/B2/B3/B4/B5/B8/B12/B13/B18/B19/B20/B26/B28 |
| **North America** | LTE TDD: B2/B4/B12/B13 |
| **LTE TDD** | B39 (for Cat.M1 only) |

#### 3.2.5 WAN/LAN

10/100 Mbps



## 4. QA Requirements

| **Information Description** | **Standard(Yes) custom(No)**             |
| --------------------------- | ---------------------------------------- |
| ESD Testing                 | Yes                                      |
| RF Antenna Analysis         | Yes                                      |
| Environmental Testing       | Yes                                      |
| Reliability Testing         | Yes                                      |
| Certification               | FCC, CE, Zigbee Certification, BQB, RoHS |



## 5. Software Requirements

This software is built on the MTK platform and runs on the OpenWrt system. It supports features such as Wi-Fi, Zigbee3.0, OTA, and MQTT.

### 5.1 Definition

#### 5.1.1 Boot Up

Upon power insertion, both the green and yellow LEDs light up. Once the yellow LED turns off and the green LED starts blinking, and then remains lit, the gateway has successfully booted up.

#### 5.1.2 Reset

Press and hold the button for 10 seconds to perform a reset function. This will erase all matched information.

#### 5.1.3 LED Indicators

Green LED: Indicates system startup.

Yellow LED: Signals operation of Zigbee. When the gateway communicates with a sensor, this LED blinks. If the gateway enters pairing mode, the LED will blink as well.

Red LED: Used to indicate connectivity with the cloud. If the gateway connects successfully, the Red LED turns off. If the connection fails, it remains lit.

#### 5.1.4 Wi-Fi Configuration

The Wi-Fi supports both AP and client modes, which can be switched as needed. The name of the AP: xxxxxxx. Password: xxxxxxx.

#### 5.1.5 Zigbee Configuration

The Zigbee stack, version 3.0, supports ZHA, GreenPower, ZLL, and more. It is compatible with most clusters of ZigBee devices, such as door sensors, leak sensors, motion sensors, temperature and humidity sensors, smart plugs, smart lamps, smoke sensors, curtains, and so on. Devices can be added via the web or command.

#### 5.1.6 BLE Configuration

The gateway supports iBeacon, Eddystone, BLE sensors, and the SIG mesh function.

#### 5.1.7 OTA

The gateway's firmware can be upgraded over the network.

#### 5.1.8 MQTT

The gateway supports the MQTT protocol for integration

## 6. Application

| **Application  NO.** | **Function  Introduction**              |
| -------------------- | --------------------------------------- |
| AP-02                | Work with Beacon for Indoor Positioning |
| AP-03                | Smart Home IoT                          |
| AP-04                | Bluetooth Roaming                       |

### 6.1 AP-01 Beacons for Indoor Guidance and Location

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/AP-01.jpg)

Beacons attached to the assets to be tracked emit BLE signals, which the Smart Gateway receives installed within the building. The Gateway processes this data and sends it to a server via Wi-Fi or Ethernet. The positions of the assets are then displayed on a map, and motion statistics can be retrieved.

### 6.2 AP-02 Smart Home IoT

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/AP-02.jpg)

The Smart Gateway serves as the smart home’s brain, connecting wirelessly with a wide range of smart devices and enabling them to work together seamlessly.

 

Key features of the Smart Gateway include:

 

•     Control lights, electronics, and small appliances from anywhere, providing convenient remote access.

•     Schedule devices to turn on and off at different times of the day, automating routines and enhancing energy efficiency.

•     Receive alerts when there is unexpected activity in your home, ensuring you stay informed and aware of any potential security concerns.

•     Set connected lights to turn on and off based on people's presence, creating a more responsive and intuitive lighting experience.

•     Monitor moisture and temperature levels, allowing you to keep track of environmental conditions within your home.

 

With its versatile functionality, the Smart Gateway empowers you to manage your smart home effortlessly and enjoy a more connected and comfortable living environment.

### 6.3 AP-03 Smart Healthcare

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/AP-03.jpg)

Health and medical equipment can be connected to the cloud platform through the gateway, enabling the remote transmission of health and medical data. This allows doctors to provide medication guidance to patients with chronic diseases remotely.

Additionally, the gateway is equipped with Bluetooth roaming functionality. In large areas, the device can seamlessly switch its connection from gateway A to gateway B through Bluetooth roaming.

## 7. Certification List

**FCC**

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/FCC.jpg)

**Zigbee**

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/Zigbee.jpg)

**FCC**

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/FCC.jpg)

**RoHS**

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/RoHS.jpg)

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/Rohs2.jpg)

**PTCRB**

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/PTCRB.jpg)

**BQB**

![](https://dusunprj.oss-us-west-1.aliyuncs.com/DSGW%EF%BC%88Spec%EF%BC%89/DSGW-040/BQB.jpg)
