import type { Device, Room, Integration } from "@/types/devices";

export const MOCK_ROOMS: Room[] = [
  { id: "room-1", name: "Living Room", type: "LIVING_ROOM", floor: 1, iconKey: "sofa" },
  { id: "room-2", name: "Master Bedroom", type: "BEDROOM", floor: 2, iconKey: "bed" },
  { id: "room-3", name: "Kitchen", type: "KITCHEN", floor: 1, iconKey: "utensils" },
  { id: "room-4", name: "Home Office", type: "OFFICE", floor: 2, iconKey: "monitor" },
  { id: "room-5", name: "Backyard", type: "OUTDOOR", floor: 0, iconKey: "trees" },
];

export const MOCK_INTEGRATIONS: Integration[] = [
  { id: "int-wyze", vendor: "WYZE", displayName: "Wyze Home", enabled: true, pollIntervalMs: 30000, lastSyncedAt: new Date(), health: { status: "HEALTHY", latencyMs: 85, checkedAt: new Date() } },
  { id: "int-nest", vendor: "NEST", displayName: "Google Nest", enabled: true, pollIntervalMs: 60000, lastSyncedAt: new Date(), health: { status: "HEALTHY", latencyMs: 112, checkedAt: new Date() } },
  { id: "int-govee", vendor: "GOVEE", displayName: "Govee Lights", enabled: true, pollIntervalMs: 15000, lastSyncedAt: new Date(), health: { status: "HEALTHY", latencyMs: 67, checkedAt: new Date() } },
  { id: "int-kasa", vendor: "KASA", displayName: "TP-Link Kasa", enabled: true, pollIntervalMs: 20000, lastSyncedAt: new Date(), health: { status: "HEALTHY", latencyMs: 43, checkedAt: new Date() } },
  { id: "int-meraki", vendor: "MERAKI", displayName: "Cisco Meraki", enabled: true, pollIntervalMs: 60000, lastSyncedAt: new Date(), health: { status: "DEGRADED", latencyMs: 850, message: "High API latency", checkedAt: new Date() } },
];

export const MOCK_DEVICES: Device[] = [
  // Cameras
  {
    id: "dev-cam-1", householdId: "hh-1", roomId: "room-5", integrationId: "int-wyze",
    vendorDeviceId: "wyze-cam-001", name: "Front Door Camera", type: "CAMERA", vendor: "WYZE",
    model: "Wyze Cam v3", firmwareVersion: "4.36.11.5938", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: { resolution: "2K", nightVision: true },
    capabilities: [
      { id: "c1", type: "SNAPSHOT_URL", isReadable: true, isWritable: false, enumValues: [], lastValue: "https://placehold.co/640x360/0f1117/3b82f6?text=Front+Door", updatedAt: new Date() },
      { id: "c2", type: "MOTION_DETECTED", isReadable: true, isWritable: false, enumValues: [], lastValue: "false", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-5", name: "Backyard" },
  },
  {
    id: "dev-cam-2", householdId: "hh-1", roomId: "room-5", integrationId: "int-wyze",
    vendorDeviceId: "wyze-cam-002", name: "Backyard Camera", type: "CAMERA", vendor: "WYZE",
    model: "Wyze Cam Outdoor v2", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: { batteryPowered: true },
    capabilities: [
      { id: "c3", type: "SNAPSHOT_URL", isReadable: true, isWritable: false, enumValues: [], lastValue: "https://placehold.co/640x360/0f1117/22c55e?text=Backyard", updatedAt: new Date() },
      { id: "c4", type: "BATTERY_LEVEL", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "78", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-5", name: "Backyard" },
  },
  {
    id: "dev-cam-3", householdId: "hh-1", roomId: "room-5", integrationId: "int-nest",
    vendorDeviceId: "nest-cam-001", name: "Nest Doorbell", type: "CAMERA", vendor: "NEST",
    model: "Nest Doorbell (wired, 2nd gen)", isOnline: true, isFavorite: true,
    lastSeenAt: new Date(), metadata: { hasChime: true },
    capabilities: [
      { id: "c5", type: "SNAPSHOT_URL", isReadable: true, isWritable: false, enumValues: [], lastValue: "https://placehold.co/480x640/0f1117/f97316?text=Doorbell", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-5", name: "Backyard" },
  },
  // Thermostat
  {
    id: "dev-therm-1", householdId: "hh-1", roomId: "room-1", integrationId: "int-nest",
    vendorDeviceId: "nest-therm-001", name: "Main Thermostat", type: "THERMOSTAT", vendor: "NEST",
    model: "Nest Learning Thermostat 4th Gen", firmwareVersion: "6.9.3", isOnline: true, isFavorite: true,
    lastSeenAt: new Date(), metadata: { hasEco: true },
    capabilities: [
      { id: "c6", type: "TEMPERATURE", isReadable: true, isWritable: false, unit: "°C", enumValues: [], lastValue: "21.5", updatedAt: new Date() },
      { id: "c7", type: "TARGET_TEMP", isReadable: true, isWritable: true, unit: "°C", minValue: 9, maxValue: 32, enumValues: [], lastValue: "22.0", updatedAt: new Date() },
      { id: "c8", type: "HUMIDITY", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "45", updatedAt: new Date() },
      { id: "c9", type: "THERMOSTAT_MODE", isReadable: true, isWritable: true, enumValues: ["HEAT","COOL","HEAT_COOL","OFF","ECO"], lastValue: "HEAT_COOL", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-1", name: "Living Room" },
  },
  // Lights
  {
    id: "dev-light-1", householdId: "hh-1", roomId: "room-1", integrationId: "int-govee",
    vendorDeviceId: "govee-strip-001", name: "Living Room Strip Lights", type: "LIGHT_STRIP", vendor: "GOVEE",
    model: "Govee LED Strip M1", isOnline: true, isFavorite: true,
    lastSeenAt: new Date(), metadata: { rgbic: true, lengthMeters: 5 },
    capabilities: [
      { id: "c10", type: "ON_OFF", isReadable: true, isWritable: true, enumValues: [], lastValue: "true", updatedAt: new Date() },
      { id: "c11", type: "BRIGHTNESS", isReadable: true, isWritable: true, unit: "%", minValue: 1, maxValue: 100, enumValues: [], lastValue: "75", updatedAt: new Date() },
      { id: "c12", type: "COLOR_HSB", isReadable: true, isWritable: true, enumValues: [], lastValue: '{"h":220,"s":80,"b":75}', updatedAt: new Date() },
      { id: "c13", type: "COLOR_TEMP_K", isReadable: true, isWritable: true, unit: "K", minValue: 2000, maxValue: 9000, enumValues: [], lastValue: "4000", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-1", name: "Living Room" },
  },
  {
    id: "dev-light-2", householdId: "hh-1", roomId: "room-2", integrationId: "int-govee",
    vendorDeviceId: "govee-bulb-001", name: "Bedroom Ceiling Light", type: "LIGHT_BULB", vendor: "GOVEE",
    model: "Govee Smart Bulb E26", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: {},
    capabilities: [
      { id: "c14", type: "ON_OFF", isReadable: true, isWritable: true, enumValues: [], lastValue: "false", updatedAt: new Date() },
      { id: "c15", type: "BRIGHTNESS", isReadable: true, isWritable: true, unit: "%", minValue: 1, maxValue: 100, enumValues: [], lastValue: "60", updatedAt: new Date() },
      { id: "c16", type: "COLOR_TEMP_K", isReadable: true, isWritable: true, unit: "K", minValue: 2700, maxValue: 6500, enumValues: [], lastValue: "3000", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-2", name: "Master Bedroom" },
  },
  {
    id: "dev-light-3", householdId: "hh-1", roomId: "room-5", integrationId: "int-govee",
    vendorDeviceId: "govee-outdoor-001", name: "Backyard String Lights", type: "LIGHT_STRIP", vendor: "GOVEE",
    model: "Govee Outdoor String Lights", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: { weatherResistant: true, lengthMeters: 10 },
    capabilities: [
      { id: "c17", type: "ON_OFF", isReadable: true, isWritable: true, enumValues: [], lastValue: "false", updatedAt: new Date() },
      { id: "c18", type: "BRIGHTNESS", isReadable: true, isWritable: true, unit: "%", minValue: 1, maxValue: 100, enumValues: [], lastValue: "80", updatedAt: new Date() },
      { id: "c19", type: "COLOR_HSB", isReadable: true, isWritable: true, enumValues: [], lastValue: '{"h":0,"s":0,"b":80}', updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-5", name: "Backyard" },
  },
  {
    id: "dev-light-4", householdId: "hh-1", roomId: "room-3", integrationId: "int-kasa",
    vendorDeviceId: "kasa-bulb-001", name: "Kitchen Pendant Light", type: "LIGHT_BULB", vendor: "KASA",
    model: "Kasa KL135 Multicolor", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: {},
    capabilities: [
      { id: "c20", type: "ON_OFF", isReadable: true, isWritable: true, enumValues: [], lastValue: "true", updatedAt: new Date() },
      { id: "c21", type: "BRIGHTNESS", isReadable: true, isWritable: true, unit: "%", minValue: 1, maxValue: 100, enumValues: [], lastValue: "100", updatedAt: new Date() },
      { id: "c22", type: "COLOR_TEMP_K", isReadable: true, isWritable: true, unit: "K", minValue: 2500, maxValue: 6500, enumValues: [], lastValue: "5000", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-3", name: "Kitchen" },
  },
  // Smart Plugs
  {
    id: "dev-plug-1", householdId: "hh-1", roomId: "room-1", integrationId: "int-kasa",
    vendorDeviceId: "kasa-plug-001", name: "TV & Entertainment", type: "SMART_PLUG", vendor: "KASA",
    model: "Kasa EP25 Smart Plug", isOnline: true, isFavorite: true,
    lastSeenAt: new Date(), metadata: { energyMonitoring: true },
    capabilities: [
      { id: "c23", type: "ON_OFF", isReadable: true, isWritable: true, enumValues: [], lastValue: "true", updatedAt: new Date() },
      { id: "c24", type: "ENERGY_WATTS", isReadable: true, isWritable: false, unit: "W", enumValues: [], lastValue: "145", updatedAt: new Date() },
      { id: "c25", type: "ENERGY_KWH", isReadable: true, isWritable: false, unit: "kWh", enumValues: [], lastValue: "3.2", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-1", name: "Living Room" },
  },
  {
    id: "dev-plug-2", householdId: "hh-1", roomId: "room-4", integrationId: "int-kasa",
    vendorDeviceId: "kasa-strip-001", name: "Office Power Strip", type: "SMART_PLUG", vendor: "KASA",
    model: "Kasa EP40 Outdoor Plug", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: { energyMonitoring: true },
    capabilities: [
      { id: "c26", type: "ON_OFF", isReadable: true, isWritable: true, enumValues: [], lastValue: "true", updatedAt: new Date() },
      { id: "c27", type: "ENERGY_WATTS", isReadable: true, isWritable: false, unit: "W", enumValues: [], lastValue: "280", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-4", name: "Home Office" },
  },
  {
    id: "dev-plug-3", householdId: "hh-1", roomId: "room-3", integrationId: "int-wyze",
    vendorDeviceId: "wyze-plug-001", name: "Coffee Maker Plug", type: "SMART_PLUG", vendor: "WYZE",
    model: "Wyze Plug Outdoor", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: {},
    capabilities: [
      { id: "c28", type: "ON_OFF", isReadable: true, isWritable: true, enumValues: [], lastValue: "true", updatedAt: new Date() },
      { id: "c29", type: "ENERGY_WATTS", isReadable: true, isWritable: false, unit: "W", enumValues: [], lastValue: "1200", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-3", name: "Kitchen" },
  },
  // Sensors
  {
    id: "dev-sensor-1", householdId: "hh-1", roomId: "room-1", integrationId: "int-meraki",
    vendorDeviceId: "meraki-mt10-001", name: "Living Room Environment", type: "TEMPERATURE_SENSOR", vendor: "MERAKI",
    model: "Cisco Meraki MT10", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: { serialNumber: "Q3AP-XXXX-0001" },
    capabilities: [
      { id: "c30", type: "TEMPERATURE", isReadable: true, isWritable: false, unit: "°C", enumValues: [], lastValue: "21.3", updatedAt: new Date() },
      { id: "c31", type: "HUMIDITY", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "48", updatedAt: new Date() },
      { id: "c32", type: "BATTERY_LEVEL", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "85", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-1", name: "Living Room" },
  },
  {
    id: "dev-sensor-2", householdId: "hh-1", roomId: "room-4", integrationId: "int-meraki",
    vendorDeviceId: "meraki-mt10-002", name: "Office Environment", type: "TEMPERATURE_SENSOR", vendor: "MERAKI",
    model: "Cisco Meraki MT10", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: { serialNumber: "Q3AP-XXXX-0002" },
    capabilities: [
      { id: "c33", type: "TEMPERATURE", isReadable: true, isWritable: false, unit: "°C", enumValues: [], lastValue: "23.1", updatedAt: new Date() },
      { id: "c34", type: "HUMIDITY", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "42", updatedAt: new Date() },
      { id: "c35", type: "BATTERY_LEVEL", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "71", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-4", name: "Home Office" },
  },
  {
    id: "dev-sensor-3", householdId: "hh-1", roomId: "room-3", integrationId: "int-meraki",
    vendorDeviceId: "meraki-mt20-001", name: "Under-Sink Leak Sensor", type: "HUMIDITY_SENSOR", vendor: "MERAKI",
    model: "Cisco Meraki MT20", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: { serialNumber: "Q3AP-XXXX-0003", hasWaterDetection: true },
    capabilities: [
      { id: "c36", type: "TEMPERATURE", isReadable: true, isWritable: false, unit: "°C", enumValues: [], lastValue: "19.8", updatedAt: new Date() },
      { id: "c37", type: "HUMIDITY", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "38", updatedAt: new Date() },
      { id: "c38", type: "BATTERY_LEVEL", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "94", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-3", name: "Kitchen" },
  },
  {
    id: "dev-sensor-4", householdId: "hh-1", roomId: "room-5", integrationId: "int-meraki",
    vendorDeviceId: "meraki-mt15-001", name: "Back Door Sensor", type: "DOOR_SENSOR", vendor: "MERAKI",
    model: "Cisco Meraki MT15", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: { serialNumber: "Q3AP-XXXX-0004" },
    capabilities: [
      { id: "c39", type: "DOOR_OPEN", isReadable: true, isWritable: false, enumValues: [], lastValue: "false", updatedAt: new Date() },
      { id: "c40", type: "BATTERY_LEVEL", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "88", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-5", name: "Backyard" },
  },
  {
    id: "dev-motion-1", householdId: "hh-1", roomId: "room-1", integrationId: "int-wyze",
    vendorDeviceId: "wyze-motion-001", name: "Living Room Motion", type: "MOTION_SENSOR", vendor: "WYZE",
    model: "Wyze Motion Sensor v2", isOnline: true, isFavorite: false,
    lastSeenAt: new Date(), metadata: {},
    capabilities: [
      { id: "c41", type: "MOTION_DETECTED", isReadable: true, isWritable: false, enumValues: [], lastValue: "false", updatedAt: new Date() },
      { id: "c42", type: "BATTERY_LEVEL", isReadable: true, isWritable: false, unit: "%", enumValues: [], lastValue: "92", updatedAt: new Date() },
    ],
    createdAt: new Date(), updatedAt: new Date(), room: { id: "room-1", name: "Living Room" },
  },
];
