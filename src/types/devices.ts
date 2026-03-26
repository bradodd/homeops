export type Vendor = "WYZE" | "NEST" | "GOVEE" | "KASA" | "MERAKI" | "MANUAL";

export type DeviceType =
  | "CAMERA"
  | "THERMOSTAT"
  | "LIGHT_BULB"
  | "LIGHT_STRIP"
  | "SMART_PLUG"
  | "MOTION_SENSOR"
  | "DOOR_SENSOR"
  | "TEMPERATURE_SENSOR"
  | "HUMIDITY_SENSOR"
  | "AIR_QUALITY_SENSOR"
  | "SMOKE_DETECTOR"
  | "LOCK"
  | "HUB"
  | "UNKNOWN";

export type CapType =
  | "ON_OFF"
  | "BRIGHTNESS"
  | "COLOR_HSB"
  | "COLOR_TEMP_K"
  | "TEMPERATURE"
  | "HUMIDITY"
  | "CO2_PPM"
  | "VOC_PPB"
  | "PM25"
  | "MOTION_DETECTED"
  | "DOOR_OPEN"
  | "THERMOSTAT_MODE"
  | "THERMOSTAT_FAN"
  | "TARGET_TEMP"
  | "ENERGY_WATTS"
  | "ENERGY_KWH"
  | "STREAMING_URL"
  | "SNAPSHOT_URL"
  | "LOCK_STATE"
  | "BATTERY_LEVEL";

export type AlertSeverity = "INFO" | "WARNING" | "ERROR" | "CRITICAL";
export type AlertCategory =
  | "DEVICE_OFFLINE"
  | "MOTION_DETECTED"
  | "TEMPERATURE_THRESHOLD"
  | "HUMIDITY_THRESHOLD"
  | "ENERGY_SPIKE"
  | "AIR_QUALITY"
  | "SECURITY"
  | "LEAK_DETECTED"
  | "AUTOMATION_FAILED"
  | "INTEGRATION_ERROR"
  | "SYSTEM";

export type ThermostatMode = "HEAT" | "COOL" | "HEAT_COOL" | "OFF" | "ECO";
export type FanMode = "AUTO" | "ON" | "OFF";

export interface DeviceCapability {
  id: string;
  type: CapType;
  isReadable: boolean;
  isWritable: boolean;
  unit?: string | null;
  minValue?: number | null;
  maxValue?: number | null;
  enumValues: string[];
  lastValue?: string | null;
  updatedAt: Date;
}

export interface Device {
  id: string;
  householdId: string;
  roomId?: string | null;
  integrationId: string;
  vendorDeviceId: string;
  name: string;
  type: DeviceType;
  vendor: Vendor;
  model?: string | null;
  firmwareVersion?: string | null;
  isOnline: boolean;
  isFavorite: boolean;
  lastSeenAt?: Date | null;
  metadata: Record<string, unknown>;
  capabilities: DeviceCapability[];
  createdAt: Date;
  updatedAt: Date;
  room?: { id: string; name: string } | null;
}

export interface ThermostatState {
  id: string;
  deviceId: string;
  currentTempC: number;
  targetTempC: number;
  mode: ThermostatMode;
  fanMode: FanMode;
  humidity?: number | null;
  isHeating: boolean;
  isCooling: boolean;
  scheduleEnabled: boolean;
  ecoMode: boolean;
  updatedAt: Date;
}

export interface Integration {
  id: string;
  vendor: Vendor;
  displayName: string;
  enabled: boolean;
  pollIntervalMs: number;
  lastSyncedAt?: Date | null;
  health?: IntegrationHealth | null;
}

export interface IntegrationHealth {
  status: "HEALTHY" | "DEGRADED" | "ERROR" | "UNKNOWN";
  message?: string | null;
  latencyMs?: number | null;
  checkedAt: Date;
}

export interface Alert {
  id: string;
  householdId: string;
  deviceId?: string | null;
  severity: AlertSeverity;
  category: AlertCategory;
  title: string;
  message: string;
  isRead: boolean;
  isAcknowledged: boolean;
  acknowledgedAt?: Date | null;
  resolvedAt?: Date | null;
  metadata: Record<string, unknown>;
  createdAt: Date;
  device?: { name: string; vendor: Vendor } | null;
}

export interface SensorReading {
  id: string;
  deviceId: string;
  type: CapType;
  value: number;
  unit: string;
  recordedAt: Date;
}

export interface EnergyReading {
  id: string;
  deviceId: string;
  wattsNow: number;
  kwhToday: number;
  kwhMonth: number;
  costToday?: number | null;
  costMonth?: number | null;
  tariffRate?: number | null;
  recordedAt: Date;
}

export interface CameraEvent {
  id: string;
  deviceId: string;
  type: string;
  thumbnailUrl?: string | null;
  clipUrl?: string | null;
  duration?: number | null;
  confidence?: number | null;
  labels: string[];
  recordedAt: Date;
  device?: { name: string } | null;
}

export interface Scene {
  id: string;
  householdId: string;
  name: string;
  iconKey?: string | null;
  color?: string | null;
  category: string;
  isActive: boolean;
  actions: unknown[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Automation {
  id: string;
  householdId: string;
  name: string;
  description?: string | null;
  enabled: boolean;
  trigger: unknown;
  conditions: unknown[];
  actions: unknown[];
  lastRunAt?: Date | null;
  runCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Schedule {
  id: string;
  householdId: string;
  name: string;
  deviceIds: string[];
  enabled: boolean;
  cronExpr: string;
  timezone: string;
  actions: unknown[];
  nextRunAt?: Date | null;
  lastRunAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Recommendation {
  id: string;
  householdId: string;
  category: string;
  title: string;
  body: string;
  savingsKwh?: number | null;
  savingsDollars?: number | null;
  isDismissed: boolean;
  isSnoozed: boolean;
  snoozedUntil?: Date | null;
  autoApply: boolean;
  createdAt: Date;
  expiresAt?: Date | null;
}

export interface Room {
  id: string;
  name: string;
  type: string;
  floor: number;
  iconKey?: string | null;
  devices?: Device[];
}

export type HomeMode = "HOME" | "AWAY" | "NIGHT" | "VACATION" | "HOLIDAY" | "GUEST";
