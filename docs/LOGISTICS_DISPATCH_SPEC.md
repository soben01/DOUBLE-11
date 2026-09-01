# Double 11 - Logistics Dispatch & Telemetry Specification

## 1. Global Logistics Hub Network
| Code | Location | Capacity | Inbound/hr | Outbound/hr | Primary Transit Modes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SZX-01** | Shenzhen, China | 5,000,000 | 284,000 | 310,000 | Air Cargo Jet (Boeing 777-F), High-Speed Freight |
| **NRT-02** | Tokyo, Japan | 2,500,000 | 142,000 | 156,000 | Aero-Spoke, Smart Container Vessel |
| **FRA-03** | Frankfurt, Germany | 3,800,000 | 210,000 | 198,000 | Trans-Eurasia Maglev Rail, Cargo Flights |
| **LAX-04** | Los Angeles, USA | 4,200,000 | 245,000 | 260,000 | Trans-Pacific Air Express, Autonomous Drone Mesh |
| **DXB-05** | Dubai, UAE | 2,000,000 | 98,000 | 104,000 | Middle-East Transit Spoke, Electric Freight |
| **SIN-06** | Singapore | 2,200,000 | 124,000 | 138,000 | ASEAN Straits Maritime Container, Drone Fleet |

## 2. Sensor Telemetry Specs
Each active cargo container/pod is equipped with IoT telemetry transmitting:
- Temperature (-20°C to +50°C, ±0.1°C accuracy)
- Relative Humidity (0% to 100% RH)
- 3-Axis Accelerometer (G-Force impact monitoring)
- Dual-Frequency GPS / Beidou / Galileo Satellite Positioning
- Edge Mesh LoRaWAN & Satellite Uplink
