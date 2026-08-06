import { RP2040 } from "./components/RP2040";
import { TYPE_C_16PIN_2MD_073_ } from "./components/TYPE_C_16PIN_2MD_073_";
import { W25Q16JVUXIQ } from "./components/W25Q16JVUXIQ";
import { AP2112K_3_3TRG1 } from "./components/AP2112K_3_3TRG1";
import { X322512MSB4SI } from "./components/X322512MSB4SI";
import { SKRPACE010 } from "./components/SKRPACE010";
import { B5819W_SL } from "./components/B5819W_SL";
import { XL_1608SURC_06 } from "./components/XL_1608SURC_06";

const denseTraceProps = { thickness: "0.1mm" } as const;
const gndLabel = { displayName: "GND", schDisplayLabel: "GND" } as const;
const vbusLabel = { displayName: "VBUS", schDisplayLabel: "VBUS" } as const;
const vsysLabel = { displayName: "VSYS", schDisplayLabel: "VSYS" } as const;
const v3v3Label = { displayName: "V3V3", schDisplayLabel: "V3V3" } as const;
const v1v1Label = { displayName: "V1V1", schDisplayLabel: "V1V1" } as const;
const adcRefLabel = {
	displayName: "ADC_REF",
	schDisplayLabel: "ADC_REF",
} as const;
const schSections = {
	rp2040: "rp2040",
	usb: "usb",
	power: "power",
	flash: "flash",
	clock: "clock",
	controls: "controls",
	status: "status",
	debug: "debug",
} as const;

// Copied from the Clad1 RP2040 circuit and rendered directly on the current clad.
export const MinimalRp2040 = () => (
	<>
		<trace name="Y1_G1" from=".Y1 > .pin2" to="net.GND" {...gndLabel} />
		<trace name="Y1_G2" from=".Y1 > .pin4" to="net.GND" {...gndLabel} />

		<trace name="USB_DN_B" from=".J_USB > .B7" to=".R_USB1 > .pin1" />
		<trace name="USB_DP_B" from=".J_USB > .B6" to=".R_USB2 > .pin1" />

		<B5819W_SL
			name="D_VBUS"
			schSectionName={schSections.power}
			pcbX={-10.5}
			pcbY={-0.2}
			pcbRotation={180}
		/>
		<trace
			name="VBUS_D"
			from="net.VBUS"
			to=".D_VBUS > .anode"
			{...vbusLabel}
		/>
		<trace
			name="D_VSYS"
			from=".D_VBUS > .cathode"
			to="net.VSYS"
			{...vsysLabel}
		/>

		<resistor
			name="R_3V3_EN"
			resistance="100k"
			footprint="0603"
			schSectionName={schSections.power}
			pcbX={-6.825}
			pcbY={-4.6}
			pcbRotation={180}
		/>

		<trace
			name="EN_VSYS"
			from=".R_3V3_EN > .pin1"
			to="net.VSYS"
			{...vsysLabel}
		/>
		<trace name="EN_R" from=".R_3V3_EN > .pin2" to=".U3 > .EN" />

		<capacitor
			name="C_IOVDD5"
			capacitance="100nF"
			footprint="0603"
			schSectionName={schSections.rp2040}
			schOrientation="vertical"
			pcbRotation={270}
			pcbX={9.3}
			pcbY={-6.925}
			schX={-9.6}
			schY={0}
		/>
		<capacitor
			name="C_IOVDD6"
			capacitance="100nF"
			footprint="0603"
			schSectionName={schSections.rp2040}
			schOrientation="vertical"
			pcbX={5.2}
			pcbY={-7.125}
			pcbRotation={270}
			schX={-7.2}
			schY={2.31}
		/>

		<trace
			name="IO5_3V3"
			from=".C_IOVDD5 > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="IO5_G"
			from=".C_IOVDD5 > .pin2"
			to="net.GND"
			{...gndLabel}
		/>
		<trace
			name="IO6_3V3"
			from=".C_IOVDD6 > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="IO6_G"
			from=".C_IOVDD6 > .pin2"
			to="net.GND"
			{...gndLabel}
		/>

		<capacitor
			name="C_IOVDD3"
			capacitance="100nF"
			footprint="0603"
			schSectionName={schSections.rp2040}
			schOrientation="vertical"
			pcbRotation={0}
			pcbX={11.075}
			pcbY={5.4}
			schX={-7.2}
			schY={-2.31}
		/>
		<capacitor
			name="C_IOVDD4"
			capacitance="100nF"
			footprint="0603"
			schSectionName={schSections.rp2040}
			schOrientation="vertical"
			pcbX={15.275}
			pcbY={6}
			pcbRotation={0}
			schX={-7.9}
			schY={0}
		/>

		<trace
			name="IO3_3V3"
			from=".C_IOVDD3 > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="IO3_G"
			from=".C_IOVDD3 > .pin2"
			to="net.GND"
			{...gndLabel}
		/>
		<trace
			name="IO4_3V3"
			from=".C_IOVDD4 > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="IO4_G"
			from=".C_IOVDD4 > .pin2"
			to="net.GND"
			{...gndLabel}
		/>

		<resistor
			name="R_RUN"
			resistance="10k"
			footprint="0603"
			schSectionName={schSections.controls}
			pcbX={15.4}
			pcbY={10.725}
			pcbRotation={90}
		/>

		<capacitor
			name="C_FLASH"
			capacitance="100nF"
			footprint="0603"
			schSectionName={schSections.flash}
			schOrientation="vertical"
			pcbX={-4.9}
			pcbY={-0.475}
			pcbRotation={270}
			schX={16.65}
			schY={-6.92}
		/>

		<capacitor
			name="C_IOVDD1"
			capacitance="100nF"
			footprint="0603"
			schSectionName={schSections.rp2040}
			schOrientation="vertical"
			pcbX={-0.425}
			pcbY={6.4}
			pcbRotation={180}
			schX={-10.8}
			schY={-2.31}
		/>

		<capacitor
			name="C_IOVDD2"
			capacitance="100nF"
			footprint="0603"
			schSectionName={schSections.rp2040}
			schOrientation="vertical"
			pcbX={3.5}
			pcbY={6.375}
			pcbRotation={90}
			schX={-10.8}
			schY={2.31}
		/>

		<capacitor
			name="C_USB_VDD"
			capacitance="100nF"
			footprint="0603"
			schSectionName={schSections.usb}
			schOrientation="vertical"
			pcbX={2.075}
			pcbY={-6.8}
			pcbRotation={180}
			schX={16.41}
			schY={1.2}
		/>

		{/* RUN pullup */}
		<trace
			{...denseTraceProps}
			name="RUN_R"
			from=".R_RUN > .pin1"
			to=".U1 > .RUN"
		/>
		<trace
			name="RUN_3V3"
			from=".R_RUN > .pin2"
			to="net.V3V3"
			{...v3v3Label}
		/>

		{/* TESTEN */}
		<trace name="TEST_G" from=".U1 > .TESTEN" to="net.GND" {...gndLabel} />

		{/* Flash decoupling */}
		<trace
			name="FLSH_3V3"
			from=".C_FLASH > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="FLSH_G"
			from=".C_FLASH > .pin2"
			to="net.GND"
			{...gndLabel}
		/>

		{/* IOVDD decoupling */}
		<trace
			name="IO1_3V3"
			from=".C_IOVDD1 > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="IO1_G"
			from=".C_IOVDD1 > .pin2"
			to="net.GND"
			{...gndLabel}
		/>

		<trace
			name="IO2_3V3"
			from=".C_IOVDD2 > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="IO2_G"
			from=".C_IOVDD2 > .pin2"
			to="net.GND"
			{...gndLabel}
		/>

		{/* USB_VDD decoupling */}
		<trace
			name="UVDD_3V3"
			from=".C_USB_VDD > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="UVDD_G"
			from=".C_USB_VDD > .pin2"
			to="net.GND"
			{...gndLabel}
		/>

		<TYPE_C_16PIN_2MD_073_
			name="J_USB"
			schSectionName={schSections.usb}
			pcbX={-33.0125}
			pcbY={0}
			pcbRotation={270}
		/>

		<RP2040
			name="U1"
			showPinAliases
			schSectionName={schSections.rp2040}
			pcbX={7.9}
			pcbY={0}
			pcbRotation={90}
			schX={-0.22}
			schY={-1}
			schWidth={2.8}
			schHeight={5.8}
		/>
		<W25Q16JVUXIQ
			name="U2"
			schSectionName={schSections.flash}
			pcbX={-0.6075}
			pcbY={0.75}
			pcbRotation={270}
			schX={18.02}
			schY={-4.16}
			schHeight={1}
		/>
		<AP2112K_3_3TRG1
			name="U3"
			schSectionName={schSections.power}
			pcbX={-10.85}
			pcbY={-8.99995}
			pcbRotation={270}
			schHeight={0.6}
		/>

		<X322512MSB4SI
			name="Y1"
			schSectionName={schSections.clock}
			pcbX={15.35}
			pcbY={0.1}
			pcbRotation={90}
		/>
		<SKRPACE010
			name="SW_BOOT"
			schSectionName={schSections.controls}
			pcbX={-13.4}
			pcbY={8.6}
			pcbRotation={270}
		/>
		<SKRPACE010
			name="SW_RUN"
			schSectionName={schSections.controls}
			pcbX={22.2}
			pcbY={5.475}
			pcbRotation={180}
		/>
		<XL_1608SURC_06
			name="D1"
			color="green"
			schSectionName={schSections.status}
			pcbX={1.3}
			pcbY={10.2}
			pcbRotation={180}
		/>
		<XL_1608SURC_06
			name="D_PWR"
			color="green"
			schSectionName={schSections.status}
			pcbX={-16.4}
			pcbY={-9.8}
			pcbRotation={180}
			schX={10.2}
			schY={-18.52}
		/>

		<resistor
			name="R_BOOT"
			resistance="10k"
			footprint="0603"
			schSectionName={schSections.controls}
			pcbX={-7.2}
			pcbY={3.025}
			pcbRotation={90}
		/>
		<resistor
			name="R_LED"
			resistance="330"
			footprint="0603"
			schSectionName={schSections.status}
			pcbX={5.575}
			pcbY={10.7}
			pcbRotation={180}
		/>
		<resistor
			name="R_PWR_LED"
			resistance="330"
			footprint="0603"
			schSectionName={schSections.status}
			pcbX={-16.4}
			pcbY={-6.2}
			pcbRotation={180}
			schOrientation="horizontal"
			schX={8.6}
			schY={-18.52}
		/>
		<resistor
			name="R_CC1"
			resistance="5.1k"
			footprint="0603"
			schSectionName={schSections.usb}
			pcbX={-26.725}
			pcbY={2.4}
			pcbRotation={0}
		/>
		<resistor
			name="R_CC2"
			resistance="5.1k"
			footprint="0603"
			schSectionName={schSections.usb}
			pcbX={-26.725}
			pcbY={-2.4}
			pcbRotation={0}
			schX={13.91}
			schY={-4.12}
		/>
		<resistor
			name="R_USB1"
			resistance="27"
			footprint="0603"
			schSectionName={schSections.usb}
			pcbX={-26.725}
			pcbY={0.8}
			pcbRotation={0}
			schX={14.96}
			schY={-6.1}
		/>
		<resistor
			name="R_USB2"
			resistance="27"
			footprint="0603"
			schSectionName={schSections.usb}
			pcbX={-26.725}
			pcbY={-0.8}
			pcbRotation={0}
			schX={14.96}
			schY={-8.08}
		/>

		<capacitor
			name="C_VBUS"
			capacitance="10uF"
			footprint="0603"
			schSectionName={schSections.usb}
			schOrientation="vertical"
			pcbX={-16.1}
			pcbY={-2}
			pcbRotation={180}
			schX={15.47}
			schY={-3.96}
		/>
		<capacitor
			name="C_3V3"
			capacitance="10uF"
			footprint="0603"
			schSectionName={schSections.power}
			schOrientation="vertical"
			pcbX={-12.75}
			pcbY={-4.3}
			pcbRotation={90}
		/>
		<capacitor
			name="C_CORE"
			capacitance="1uF"
			footprint="0603"
			schSectionName={schSections.rp2040}
			schOrientation="vertical"
			pcbX={-1.5}
			pcbY={4.5}
			pcbRotation={180}
			schX={-2.8}
			schY={-4.8}
		/>
		<capacitor
			name="C_USB"
			capacitance="1uF"
			footprint="0603"
			schSectionName={schSections.usb}
			schOrientation="vertical"
			pcbX={11.175}
			pcbY={7.5}
			pcbRotation={0}
			schX={16.11}
			schY={-1.2}
		/>
		<capacitor
			name="C_XIN"
			capacitance="18pF"
			footprint="0603"
			schSectionName={schSections.clock}
			schOrientation="vertical"
			pcbX={15.275}
			pcbY={-3.2}
			pcbRotation={180}
		/>
		<capacitor
			name="C_XOUT"
			capacitance="18pF"
			footprint="0603"
			schSectionName={schSections.clock}
			schOrientation="vertical"
			pcbX={15.375}
			pcbY={3.5}
			pcbRotation={0}
		/>
		<inductor
			name="L_AVDD"
			inductance="600ohm@100MHz"
			footprint="0603"
			schSectionName={schSections.power}
			pcbX={10.175}
			pcbY={10.2}
			supplierPartNumbers={{ jlcpcb: ["C1002"] }}
			pcbRotation={180}
		/>

		<trace
			{...denseTraceProps}
			name="QSPI_SS"
			from=".U1 > .QSPI_SS"
			to=".U2 > .CS"
			schDisplayLabel="QSPI_SS"
		/>
		<trace
			{...denseTraceProps}
			name="QSPI_SD0"
			from=".U1 > .QSPI_SD0"
			to=".U2 > .pin5"
			schDisplayLabel="QSPI_SD0"
		/>
		<trace
			{...denseTraceProps}
			name="QSPI_SD1"
			from=".U1 > .QSPI_SD1"
			to=".U2 > .pin2"
			schDisplayLabel="QSPI_SD1"
		/>
		<trace
			{...denseTraceProps}
			name="QSPI_SD2"
			from=".U1 > .QSPI_SD2"
			to=".U2 > .pin3"
			schDisplayLabel="QSPI_SD2"
		/>
		<trace
			{...denseTraceProps}
			name="QSPI_SD3"
			from=".U1 > .QSPI_SD3"
			to=".U2 > .pin7"
			schDisplayLabel="QSPI_SD3"
		/>
		<trace
			{...denseTraceProps}
			name="QSPI_SCLK"
			from=".U1 > .QSPI_SCLK"
			to=".U2 > .CLK"
			schDisplayLabel="QSPI_SCLK"
		/>

		<trace
			{...denseTraceProps}
			name="IOVDD1_P"
			from=".U1 > .IOVDD1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			{...denseTraceProps}
			name="IOVDD2_P"
			from=".U1 > .IOVDD2"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			{...denseTraceProps}
			name="IOVDD3_P"
			from=".U1 > .IOVDD3"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			{...denseTraceProps}
			name="IOVDD4_P"
			from=".U1 > .IOVDD4"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			{...denseTraceProps}
			name="IOVDD5_P"
			from=".U1 > .IOVDD5"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			{...denseTraceProps}
			name="IOVDD6_P"
			from=".U1 > .IOVDD6"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			{...denseTraceProps}
			name="DVDD1_P"
			from=".U1 > .DVDD1"
			to="net.V1V1"
			{...v1v1Label}
		/>
		<trace
			{...denseTraceProps}
			name="DVDD2_P"
			from=".U1 > .DVDD2"
			to="net.V1V1"
			{...v1v1Label}
		/>
		<trace
			{...denseTraceProps}
			name="VREG_IN_P"
			from=".U1 > .VREG_IN"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			{...denseTraceProps}
			name="VREG_VOUT_P"
			from=".U1 > .VREG_VOUT"
			to="net.V1V1"
			{...v1v1Label}
		/>
		<trace
			{...denseTraceProps}
			name="USB_VDD_P"
			from=".U1 > .USB_VDD"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace name="GND_G" from=".U1 > .GND" to="net.GND" {...gndLabel} />
		<trace
			{...denseTraceProps}
			name="USBV_IO1"
			from=".U1 > .USB_VDD"
			to=".U1 > .IOVDD1"
		/>
		<trace
			name="VBUS_A"
			from=".J_USB > .A4B9"
			to="net.VBUS"
			{...vbusLabel}
		/>
		<trace
			name="VBUS_B"
			from=".J_USB > .B4A9"
			to="net.VBUS"
			{...vbusLabel}
		/>
		<trace name="USB_DN_A" from=".J_USB > .A7" to=".R_USB1 > .pin1" />
		<trace
			{...denseTraceProps}
			name="USB_DN"
			from=".R_USB1 > .pin2"
			to=".U1 > .USB_DM"
		/>
		<trace name="USB_DP_A" from=".J_USB > .A6" to=".R_USB2 > .pin1" />
		<trace
			{...denseTraceProps}
			name="USB_DP"
			from=".R_USB2 > .pin2"
			to=".U1 > .USB_DP"
		/>
		<trace
			{...denseTraceProps}
			name="CC1"
			from=".J_USB > .A5"
			to=".R_CC1 > .pin1"
		/>
		<trace
			{...denseTraceProps}
			name="CC2"
			from=".J_USB > .B5"
			to=".R_CC2 > .pin1"
		/>
		<trace
			{...denseTraceProps}
			name="USB_G"
			from=".J_USB > .A1B12"
			to="net.GND"
			{...gndLabel}
		/>
		<trace
			{...denseTraceProps}
			name="USB_G_B"
			from=".J_USB > .B1A12"
			to="net.GND"
			{...gndLabel}
		/>
		<trace
			{...denseTraceProps}
			name="USB_EH1"
			from=".J_USB > .EH1"
			to="net.GND"
			{...gndLabel}
		/>
		<trace
			{...denseTraceProps}
			name="USB_EH1_ALT"
			from=".J_USB > .pin13_alt1"
			to="net.GND"
			{...gndLabel}
		/>
		<trace
			{...denseTraceProps}
			name="USB_EH2"
			from=".J_USB > .EH2"
			to="net.GND"
			{...gndLabel}
		/>
		<trace
			{...denseTraceProps}
			name="USB_EH2_ALT"
			from=".J_USB > .pin14_alt1"
			to="net.GND"
			{...gndLabel}
		/>
		<trace name="CC1_G" from=".R_CC1 > .pin2" to="net.GND" {...gndLabel} />
		<trace name="CC2_G" from=".R_CC2 > .pin2" to="net.GND" {...gndLabel} />

		<trace
			name="VBUS_C"
			from="net.VBUS"
			to=".C_VBUS > .pin1"
			{...vbusLabel}
		/>
		<trace
			name="VBUS_G"
			from=".C_VBUS > .pin2"
			to="net.GND"
			{...gndLabel}
		/>

		<trace name="VSYS_IN" from="net.VSYS" to=".U3 > .VIN" {...vsysLabel} />

		<trace name="REG_3V3" from=".U3 > .VOUT" to="net.V3V3" {...v3v3Label} />
		<trace name="REG_G" from=".U3 > .GND" to="net.GND" {...gndLabel} />
		<trace
			name="C3V3_P"
			from=".C_3V3 > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace name="C3V3_G" from=".C_3V3 > .pin2" to="net.GND" {...gndLabel} />
		<trace
			name="CORE_P"
			from=".C_CORE > .pin1"
			to="net.V1V1"
			{...v1v1Label}
		/>
		<trace
			name="CORE_G"
			from=".C_CORE > .pin2"
			to="net.GND"
			{...gndLabel}
		/>
		<trace
			name="CUSB_P"
			from=".C_USB > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace name="CUSB_G" from=".C_USB > .pin2" to="net.GND" {...gndLabel} />
		<trace
			name="AVDD_IN"
			from=".L_AVDD > .pin1"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace
			name="AVDD"
			from=".L_AVDD > .pin2"
			to="net.ADC_VREF"
			{...adcRefLabel}
		/>
		<trace
			name="ADC_AVDD"
			from=".U1 > .ADC_AVDD"
			to="net.ADC_VREF"
			{...adcRefLabel}
		/>
		<trace name="FLSH_GND" from=".U2 > .GND" to="net.GND" {...gndLabel} />
		<trace name="FLSH_VCC" from=".U2 > .VCC" to="net.V3V3" {...v3v3Label} />
		<trace name="FLSH_EP" from=".U2 > .EP" to="net.GND" {...gndLabel} />

		<trace name="XIN" from=".Y1 > .pin1" to=".U1 > .XIN" />
		<trace name="XOUT" from=".Y1 > .pin3" to=".U1 > .XOUT" />
		<trace name="CXIN" from=".C_XIN > .pin1" to=".Y1 > .pin1" />
		<trace name="CXIN_G" from=".C_XIN > .pin2" to="net.GND" {...gndLabel} />
		<trace name="CXOUT" from=".C_XOUT > .pin1" to=".Y1 > .pin3" />
		<trace
			name="CXOUT_G"
			from=".C_XOUT > .pin2"
			to="net.GND"
			{...gndLabel}
		/>

		<trace name="BOOT_SW" from=".SW_BOOT > .pin1" to=".U1 > .QSPI_SS" />
		<trace
			name="BOOT_G"
			from=".SW_BOOT > .pin3"
			to="net.GND"
			{...gndLabel}
		/>
		<trace name="BOOT_R" from=".R_BOOT > .pin1" to=".U1 > .QSPI_SS" />
		<trace
			name="BOOT_3V3"
			from=".R_BOOT > .pin2"
			to="net.V3V3"
			{...v3v3Label}
		/>
		<trace name="RUN_SW" from=".SW_RUN > .pin1" to=".U1 > .RUN" />
		<trace name="RUN_G" from=".SW_RUN > .pin4" to="net.GND" {...gndLabel} />

		<trace name="LED_GP25" from=".U1 > .GPIO25" to=".R_LED > .pin1" />
		<trace name="LED_D1" from=".R_LED > .pin2" to=".D1 > .anode" />
		<trace name="LED_G" from=".D1 > .cathode" to="net.GND" {...gndLabel} />
		<trace
			name="PLED_3V3"
			from="net.V3V3"
			to=".R_PWR_LED > .pin1"
			{...v3v3Label}
		/>
		<trace name="PLED_D" from=".R_PWR_LED > .pin2" to=".D_PWR > .anode" />
		<trace
			name="PLED_G"
			from=".D_PWR > .cathode"
			to="net.GND"
			{...gndLabel}
		/>

		<silkscreentext
			text="BOOT"
			fontSize="0.8mm"
			pcbX={-5.6}
			pcbY={12}
			pcbRotation={90}
		/>
		<silkscreentext
			text="RUN"
			fontSize="0.8mm"
			pcbX={22.2}
			pcbY={-12}
			pcbRotation={90}
		/>
		<silkscreentext
			text="PWR"
			fontSize="0.8mm"
			pcbX={-19}
			pcbY={-9.8}
			pcbRotation={90}
		/>
		<silkscreentext
			text="USB-C"
			fontSize="0.9mm"
			pcbX={-16.6}
			pcbY={0}
			pcbRotation={90}
		/>
	</>
);

export default MinimalRp2040;
