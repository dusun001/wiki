# AGENTS.md — Dusun DSGW-210 (Debian 12) Secondary Development Guide

## 1. Target Baseline (Verified on Hardware & SDK)
- **Product**: Dusun DSGW-210 IoT Edge Gateway (RK3328 Quad-core ARM64 Cortex-A53, no NPU, 2 GB RAM, 8/16/32 GB eMMC, DC 5V/2A).
- **OS & Kernel**: Debian 12 (bookworm, aarch64) with LuCI Web UI, Linux Kernel `5.10.x` (`5.10.226`), U-Boot `2017.09`.
- **Scope**: Strictly for **DSGW-210 Debian 12 SDK & target image**. If the user is running OpenWrt, Yocto, Ubuntu, Home Assistant OS, or a different hardware model, ask before generating OS- or pin-specific commands.
- **On-Target Version Check**: `cat /etc/dusun_build` (read-only file; do not delete) and `uname -a`.

## 2. Pre-Flight Check (Ask Only When Ambiguous)
Before # AGENTS.md — Dusun DSGW-210 (Debian 12) Secondary Development Guide

## 1. Target Baseline (Verified on Hardware & SDK)
- **Product**: Dusun DSGW-210 IoT Edge Gateway (RK3328 Quad-core ARM64 Cortex-A53, no NPU, 2 GB RAM, 8/16/32 GB eMMC, DC 5V/2A).
- **OS & Kernel**: Debian 12 (bookworm, aarch64) with LuCI Web UI, Linux Kernel `5.10.x` (`5.10.226`), U-Boot `2017.09`.
- **Scope**: Strictly for **DSGW-210 Debian 12 SDK & target image**. If the user is running OpenWrt, Yocto, Ubuntu, Home Assistant OS, or a different hardware model, ask before generating OS- or pin-specific commands.
- **On-Target Version Check**: `cat /etc/dusun_build` (read-only file; do not delete) and `uname -a`.

## 2. Pre-Flight Check (Ask Only When Ambiguous)
Before writing wireless, LTE, or BSP code, confirm if unknown:
1. **Installed radio SKU**: Zigbee (`EFR32MG1B232`/`MG21`), BLE (`EFR32BG21`), Z-Wave (`ZGM130S`), LoRaWAN (`SX1302`), LTE (`BG96`/`EG25`/`EG91`/`EG915U`), optional Li-ion backup battery.
2. **Development layer**: User-space app / Docker integration vs. Kernel / DTS / full image BSP build.

## 3. Repository & Documentation Map (Read On Demand)
Every path listed below exists in this kit. Read the matching document before editing hardware or service configs:
- `CHANGELOG.md` — Revision history and verification baseline of this AI DevKit.
- `docs/hardware/interfaces-and-pinout.md` — Verified USB hub topology, CH340/LTE port shifting, exact GPIOs, eMMC partitions (`/f/userdata`), and `bq27546` battery sysfs.
- `docs/wireless/zigbee-ble-zwave.md` — Zigbee (`adapter: ember`, `rtscts: false`), BLE (RCP/CPC -> `hci0`), and Z-Wave (`/dev/ttyS1`).
- `docs/wireless/lte-and-lorawan.md` — Dynamic LTE USB port discovery, AT diagnostics, `pppd`, and `SX1302` LoRaWAN (`packet_forwarder` / `basicstation` / `reset_lgw.sh`).
- `docs/software/network-led-button-docker.md` — `systemd-networkd`, `luci2sys.sh`, `dsled`, `/etc/rc.button/battery_power_switch`, `journald` limits, and Docker serial passthrough.
- `docs/bsp/sdk-build-and-flash.md` — `./build.sh` wrapper, default DTS (`rk3328-evb.dts`), `parameter.txt`, MaskRom/Loader flashing, and native/cross compilation.
- `docs/faq/troubleshooting.md` — High-frequency field issues and verified diagnostics.
- `examples/app-cross-compile/` — Minimal C sanity-check app + auto-detecting `Makefile` (native on gateway or cross-compile on x86_64 host).
- `examples/docker-zigbee2mqtt/` — Ready-to-run `docker-compose.yml` + `configuration.yaml` (`adapter: ember`, `rtscts: false`).
- `examples/udev-and-button/` — `99-dsgw210-ttyusb.rules` (pins BLE, Zigbee, and LTE AT by USB port path) and safe button script template.

## 4. Core Build, Flash & Verification Commands

### User-Space C/C++ Apps (Recommended: Compile Directly on Gateway; Cross-Compile Also Supported)
- **Recommended — Native compilation on DSGW-210 (Debian 12 arm64)**:
  ```bash
  # Install build tools on gateway once if needed: apt update && apt install -y build-essential
  cd examples/app-cross-compile
  make                   # Auto-detects aarch64 and uses native gcc
  ./ds_board_check
  ```
- **Alternative — Cross-compilation on Ubuntu x86_64 host** (for CI or heavy builds):
  ```bash
  cd examples/app-cross-compile
  # Option A: SDK prebuilt GCC 10.3 toolchain
  make CROSS_COMPILE="<SDK_ROOT>/prebuilts/gcc/linux-x86/aarch64/gcc-arm-10.3-2021.07-x86_64-aarch64-none-linux-gnu/bin/aarch64-none-linux-gnu-"
  # Option B: Ubuntu host toolchain (sudo apt install gcc-aarch64-linux-gnu)
  make CROSS_COMPILE=aarch64-linux-gnu-
  ```

### BSP Build (Ubuntu 20.04 / 22.04 x86_64 Host, RAM >= 2 GB)
Use `./build.sh` from the SDK root (`output/.config` is pre-configured to `rk3328-evb`, no manual `lunch` needed):
- **Default DTS**: `kernel/arch/arm64/boot/dts/rockchip/rk3328-evb.dts` (`RK_KERNEL_DTS_NAME="rk3328-evb"`)
- **Kernel / U-Boot Config**: `RK_KERNEL_CFG="rockchip_linux_defconfig"`, `RK_UBOOT_CFG="rk3328"`
```bash
./build.sh            # Full build (or sudo ./build.sh)
./build.sh uboot      # Build U-Boot only
./build.sh kernel     # Build Kernel & rk3328-evb.dtb -> kernel/boot.img
./build.sh updateimg  # Pack full image -> output/update/Image/update.img
```

### USB OTG Flashing (`AndroidTool_Release_v2.69`)
- **Hardware MaskRom**: Press and hold **`RST`** -> restart the gateway (**power-cycle or briefly press `Reboot`**) -> **release `RST` once the gateway green LED turns on** -> enters MaskRom mode (`Found One MASKROM Device`).
- **U-Boot Serial (`1500000` 8N1, 3.3V TTL, no flow control)**: Press `Ctrl+C` at U-Boot prompt -> run `rockusb 0 mmc 0` (Loader) or `rbrom` (MaskRom).
- Note: Recovery mode debug serial runs at **`115200` 8N1**.

### On-Target Read-Only Hardware Verification
```bash
cat /etc/dusun_build
for d in /sys/class/tty/ttyUSB*; do [ -e "$d" ] && echo "/dev/$(basename "$d") <-- $(readlink -f "$d")"; done
lsblk -o NAME,SIZE,FSTYPE,PARTLABEL,MOUNTPOINT
hciconfig hci0
```

## 5. Verified DSGW-210 Hardware Map (Quick Reference)
- **Debug UART**: 3.3V TTL, **`1500000` 8N1**, no flow control (`PreSerial: 2`; Recovery: `115200`).
- **Ethernet / Wi-Fi (`RTL8821CS`)**: WAN `eth0`, AP `wlan1` (`192.168.10.1/24`), STA `wlan0`. Sync `/etc/config/wireless` edits with `luci2sys.sh sync` (or `lan`/`wan`/`wifi`).
- **USB Hub (`05e3:0608`) — CH340 (`1a86:7523`, NO hardware flow control) shares `/dev/ttyUSB*` with LTE**:
  - `2-1.2:1.0` -> **BLE** (`EFR32BG21`, CH340, typically `/dev/ttyUSB0`): runs RCP or CPC (`uart_hardflow: false`), ultimately brings up **`hci0`**. GPIO: `gpio81` (RESET), `gpio67` (POWER).
  - `2-1.3:1.0` -> **Zigbee** (`EFR32MG1B232`/`MG21`, CH340, typically `/dev/ttyUSB1`): `115200`, `adapter: ember`, `rtscts: false`, `zigbee2mqtt.service` (`/opt/zigbee2mqtt/data/configuration.yaml`). GPIO: `gpio80` (RESET), `gpio101` (POWER).
  - `2-1.1` -> **LTE** (Quectel `BG96`/`EG25`/`EG91`/`EG915U`): **resolve the actual enumerated USB port dynamically by command** (`find /sys/bus/usb/devices/2-1.1:1.2/ -maxdepth 1 -name 'ttyUSB*'`) or `udev` rule; default dialer `/usr/bin/bg96_dial.sh`. GPIO: `gpio54` (powerctl), `gpio53` (powerkey), `gpio58` (reset).
- **Z-Wave (`ZGM130S`)**: `/dev/ttyS1`, `zwave-js-ui.service` (`/opt/zwave-js-ui`). GPIO: `gpio79` (RESET), `gpio82` (POWER).
- **LoRaWAN (`SX1302`)**: `/dev/spidev0.0`, `/root/packet_forwarder/lora_pkt_fwd` or `/root/basicstation/station` (switched by `/etc/loraserver`). Reset via `/usr/bin/reset_lgw.sh start` (`gpio83/86` power, `gpio43/87/85` reset).
- **LEDs, Button & Battery**: 6 RGB LEDs via `dsled`; `UserKey` = `gpio55` (`/etc/rc.button/battery_power_switch`, watched by `ds_btn`); USB Hub power = `gpio2`; battery fuel gauge `/sys/class/power_supply/bq27546-0/` (I2C0 `0x55`, reports live capacity/voltage/temp when battery is installed); battery switch `i2cget/i2cset -f -y 0 0x6a 0x09` (`0x44`=on, `0x20`=off).
- **eMMC Partitions**: `p1=uboot`, `p2=trust`, `p3=misc`, `p4=boot`, `p5=recovery`, `p6=backup`, `p7=rootfs (/)`, `p8=userdata (/f)`. Store persistent app data in **`/f/userdata`**.

## 6. Hard Guardrails (DO NOT VIOLATE)
1. **3.3V Debug UART only** — connecting 5V TTL will damage the SoC.
2. **Never hardcode `/dev/ttyUSB0/1/2`** — CH340 and LTE share `/dev/ttyUSB*` and shift across boots/SKUs. Always match physical USB path (`2-1.1:1.2`, `2-1.2:1.0`, `2-1.3:1.0`) via command or `examples/udev-and-button/99-dsgw210-ttyusb.rules`.
3. **Never enable hardware flow control (`uart_hardflow: true` / `rtscts: true`) on CH340 (`1a86:7523`)** — CH340 lacks RTS/CTS flow control.
4. **Never open a radio port while a pre-installed service holds it** — stop conflicting daemons first (`systemctl stop zigbee2mqtt zwave-js-ui`, `kill -9 $(pidof -x bg96_dial.sh)`, `kill -9 $(pidof cpcd bt_host_cpc_hci_bridge hciattach)` as needed; also check `/usr/bin/ds_reapp.sh` and `ds_net_led.sh`).
5. **Never write unbounded logs or app databases to `/` (`rootfs`)** — cap `journald` (`SystemMaxUse=50M`) and place persistent data under **`/f/userdata`** (`/dev/mmcblk2p8`).
6. **Never overwrite `uboot` (`p1`), `trust` (`p2`), `misc` (`p3`), or `backup` (`p6`)**, and never delete `/etc/dusun_build` (LuCI Home returns `500 Error` if missing).
7. **Preserve button safety** when editing `/etc/rc.button/battery_power_switch` (`SEEN > 3` battery toggle, `SEEN > 15` `factory_restore.sh`).

## 7. Uncertainty & FAE Escalation
- Never invent undocumented registers, private AT commands, or DTS pin definitions not verified in `docs/` or the shipped SDK DTS.
- When verifying on target, inspect live state (`readlink -f /sys/class/tty/ttyUSB*`, `lsblk`, `dmesg`, `cat /etc/dusun_build`).
- For Dusun FAE escalation, collect: **device SN & SKU**, `cat /etc/dusun_build`, `uname -a`, `lsusb`, `lsblk`, `dmesg`, and failing service `journalctl` logs.
writing wireless, LTE, or BSP code, confirm if unknown:
1. **Installed radio SKU**: Zigbee (`EFR32MG1B232`/`MG21`), BLE (`EFR32BG21`), Z-Wave (`ZGM130S`), LoRaWAN (`SX1302`), LTE (`BG96`/`EG25`/`EG91`/`EG915U`), optional Li-ion backup battery.
2. **Development layer**: User-space app / Docker integration vs. Kernel / DTS / full image BSP build.

## 3. Repository & Documentation Map (Read On Demand)
Every path listed below exists in this kit. Read the matching document before editing hardware or service configs:
- `CHANGELOG.md` — Revision history and verification baseline of this AI DevKit.
- `docs/hardware/interfaces-and-pinout.md` — Verified USB hub topology, CH340/LTE port shifting, exact GPIOs, eMMC partitions (`/f/userdata`), and `bq27546` battery sysfs.
- `docs/wireless/zigbee-ble-zwave.md` — Zigbee (`adapter: ember`, `rtscts: false`), BLE (RCP/CPC -> `hci0`), and Z-Wave (`/dev/ttyS1`).
- `docs/wireless/lte-and-lorawan.md` — Dynamic LTE USB port discovery, AT diagnostics, `pppd`, and `SX1302` LoRaWAN (`packet_forwarder` / `basicstation` / `reset_lgw.sh`).
- `docs/software/network-led-button-docker.md` — `systemd-networkd`, `luci2sys.sh`, `dsled`, `/etc/rc.button/battery_power_switch`, `journald` limits, and Docker serial passthrough.
- `docs/bsp/sdk-build-and-flash.md` — `./build.sh` wrapper, default DTS (`rk3328-evb.dts`), `parameter.txt`, MaskRom/Loader flashing, and native/cross compilation.
- `docs/faq/troubleshooting.md` — High-frequency field issues and verified diagnostics.
- `examples/app-cross-compile/` — Minimal C sanity-check app + auto-detecting `Makefile` (native on gateway or cross-compile on x86_64 host).
- `examples/docker-zigbee2mqtt/` — Ready-to-run `docker-compose.yml` + `configuration.yaml` (`adapter: ember`, `rtscts: false`).
- `examples/udev-and-button/` — `99-dsgw210-ttyusb.rules` (pins BLE, Zigbee, and LTE AT by USB port path) and safe button script template.

## 4. Core Build, Flash & Verification Commands

### User-Space C/C++ Apps (Recommended: Compile Directly on Gateway; Cross-Compile Also Supported)
- **Recommended — Native compilation on DSGW-210 (Debian 12 arm64)**:
  ```bash
  # Install build tools on gateway once if needed: apt update && apt install -y build-essential
  cd examples/app-cross-compile
  make                   # Auto-detects aarch64 and uses native gcc
  ./ds_board_check
  ```
- **Alternative — Cross-compilation on Ubuntu x86_64 host** (for CI or heavy builds):
  ```bash
  cd examples/app-cross-compile
  # Option A: SDK prebuilt GCC 10.3 toolchain
  make CROSS_COMPILE="<SDK_ROOT>/prebuilts/gcc/linux-x86/aarch64/gcc-arm-10.3-2021.07-x86_64-aarch64-none-linux-gnu/bin/aarch64-none-linux-gnu-"
  # Option B: Ubuntu host toolchain (sudo apt install gcc-aarch64-linux-gnu)
  make CROSS_COMPILE=aarch64-linux-gnu-
  ```

### BSP Build (Ubuntu 20.04 / 22.04 x86_64 Host, RAM >= 2 GB)
Use `./build.sh` from the SDK root (`output/.config` is pre-configured to `rk3328-evb`, no manual `lunch` needed):
- **Default DTS**: `kernel/arch/arm64/boot/dts/rockchip/rk3328-evb.dts` (`RK_KERNEL_DTS_NAME="rk3328-evb"`)
- **Kernel / U-Boot Config**: `RK_KERNEL_CFG="rockchip_linux_defconfig"`, `RK_UBOOT_CFG="rk3328"`
```bash
./build.sh            # Full build (or sudo ./build.sh)
./build.sh uboot      # Build U-Boot only
./build.sh kernel     # Build Kernel & rk3328-evb.dtb -> kernel/boot.img
./build.sh updateimg  # Pack full image -> output/update/Image/update.img
```

### USB OTG Flashing (`AndroidTool_Release_v2.69`)
- **Hardware MaskRom**: Press and hold **`RST`** -> restart the gateway (**power-cycle or briefly press `Reboot`**) -> **release `RST` once the gateway green LED turns on** -> enters MaskRom mode (`Found One MASKROM Device`).
- **U-Boot Serial (`1500000` 8N1, 3.3V TTL, no flow control)**: Press `Ctrl+C` at U-Boot prompt -> run `rockusb 0 mmc 0` (Loader) or `rbrom` (MaskRom).
- Note: Recovery mode debug serial runs at **`115200` 8N1**.

### On-Target Read-Only Hardware Verification
```bash
cat /etc/dusun_build
for d in /sys/class/tty/ttyUSB*; do [ -e "$d" ] && echo "/dev/$(basename "$d") <-- $(readlink -f "$d")"; done
lsblk -o NAME,SIZE,FSTYPE,PARTLABEL,MOUNTPOINT
hciconfig hci0
```

## 5. Verified DSGW-210 Hardware Map (Quick Reference)
- **Debug UART**: 3.3V TTL, **`1500000` 8N1**, no flow control (`PreSerial: 2`; Recovery: `115200`).
- **Ethernet / Wi-Fi (`RTL8821CS`)**: WAN `eth0`, AP `wlan1` (`192.168.10.1/24`), STA `wlan0`. Sync `/etc/config/wireless` edits with `luci2sys.sh sync` (or `lan`/`wan`/`wifi`).
- **USB Hub (`05e3:0608`) — CH340 (`1a86:7523`, NO hardware flow control) shares `/dev/ttyUSB*` with LTE**:
  - `2-1.2:1.0` -> **BLE** (`EFR32BG21`, CH340, typically `/dev/ttyUSB0`): runs RCP or CPC (`uart_hardflow: false`), ultimately brings up **`hci0`**. GPIO: `gpio81` (RESET), `gpio67` (POWER).
  - `2-1.3:1.0` -> **Zigbee** (`EFR32MG1B232`/`MG21`, CH340, typically `/dev/ttyUSB1`): `115200`, `adapter: ember`, `rtscts: false`, `zigbee2mqtt.service` (`/opt/zigbee2mqtt/data/configuration.yaml`). GPIO: `gpio80` (RESET), `gpio101` (POWER).
  - `2-1.1` -> **LTE** (Quectel `BG96`/`EG25`/`EG91`/`EG915U`): **resolve the actual enumerated USB port dynamically by command** (`find /sys/bus/usb/devices/2-1.1:1.2/ -maxdepth 1 -name 'ttyUSB*'`) or `udev` rule; default dialer `/usr/bin/bg96_dial.sh`. GPIO: `gpio54` (powerctl), `gpio53` (powerkey), `gpio58` (reset).
- **Z-Wave (`ZGM130S`)**: `/dev/ttyS1`, `zwave-js-ui.service` (`/opt/zwave-js-ui`). GPIO: `gpio79` (RESET), `gpio82` (POWER).
- **LoRaWAN (`SX1302`)**: `/dev/spidev0.0`, `/root/packet_forwarder/lora_pkt_fwd` or `/root/basicstation/station` (switched by `/etc/loraserver`). Reset via `/usr/bin/reset_lgw.sh start` (`gpio83/86` power, `gpio43/87/85` reset).
- **LEDs, Button & Battery**: 6 RGB LEDs via `dsled`; `UserKey` = `gpio55` (`/etc/rc.button/battery_power_switch`, watched by `ds_btn`); USB Hub power = `gpio2`; battery fuel gauge `/sys/class/power_supply/bq27546-0/` (I2C0 `0x55`, reports live capacity/voltage/temp when battery is installed); battery switch `i2cget/i2cset -f -y 0 0x6a 0x09` (`0x44`=on, `0x20`=off).
- **eMMC Partitions**: `p1=uboot`, `p2=trust`, `p3=misc`, `p4=boot`, `p5=recovery`, `p6=backup`, `p7=rootfs (/)`, `p8=userdata (/f)`. Store persistent app data in **`/f/userdata`**.

## 6. Hard Guardrails (DO NOT VIOLATE)
1. **3.3V Debug UART only** — connecting 5V TTL will damage the SoC.
2. **Never hardcode `/dev/ttyUSB0/1/2`** — CH340 and LTE share `/dev/ttyUSB*` and shift across boots/SKUs. Always match physical USB path (`2-1.1:1.2`, `2-1.2:1.0`, `2-1.3:1.0`) via command or `examples/udev-and-button/99-dsgw210-ttyusb.rules`.
3. **Never enable hardware flow control (`uart_hardflow: true` / `rtscts: true`) on CH340 (`1a86:7523`)** — CH340 lacks RTS/CTS flow control.
4. **Never open a radio port while a pre-installed service holds it** — stop conflicting daemons first (`systemctl stop zigbee2mqtt zwave-js-ui`, `kill -9 $(pidof -x bg96_dial.sh)`, `kill -9 $(pidof cpcd bt_host_cpc_hci_bridge hciattach)` as needed; also check `/usr/bin/ds_reapp.sh` and `ds_net_led.sh`).
5. **Never write unbounded logs or app databases to `/` (`rootfs`)** — cap `journald` (`SystemMaxUse=50M`) and place persistent data under **`/f/userdata`** (`/dev/mmcblk2p8`).
6. **Never overwrite `uboot` (`p1`), `trust` (`p2`), `misc` (`p3`), or `backup` (`p6`)**, and never delete `/etc/dusun_build` (LuCI Home returns `500 Error` if missing).
7. **Preserve button safety** when editing `/etc/rc.button/battery_power_switch` (`SEEN > 3` battery toggle, `SEEN > 15` `factory_restore.sh`).

## 7. Uncertainty & FAE Escalation
- Never invent undocumented registers, private AT commands, or DTS pin definitions not verified in `docs/` or the shipped SDK DTS.
- When verifying on target, inspect live state (`readlink -f /sys/class/tty/ttyUSB*`, `lsblk`, `dmesg`, `cat /etc/dusun_build`).
- For Dusun FAE escalation, collect: **device SN & SKU**, `cat /etc/dusun_build`, `uname -a`, `lsusb`, `lsblk`, `dmesg`, and failing service `journalctl` logs.
