import { PrismaClient, Vendor, DeviceType, CapType, ThermostatMode, FanMode, AlertSeverity, AlertCategory, HealthStatus, CameraEventType, RoomType, UserRole, RecommendationCategory } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding HomeOps database...");

  // Clean slate
  await prisma.auditLog.deleteMany();
  await prisma.recommendation.deleteMany();
  await prisma.scene.deleteMany();
  await prisma.automation.deleteMany();
  await prisma.schedule.deleteMany();
  await prisma.alert.deleteMany();
  await prisma.cameraEvent.deleteMany();
  await prisma.thermostatState.deleteMany();
  await prisma.energyReading.deleteMany();
  await prisma.sensorReading.deleteMany();
  await prisma.deviceCapability.deleteMany();
  await prisma.device.deleteMany();
  await prisma.integrationHealth.deleteMany();
  await prisma.integration.deleteMany();
  await prisma.room.deleteMany();
  await prisma.user.deleteMany();
  await prisma.household.deleteMany();

  // ── Household ──────────────────────────────────────────────────────────────
  const household = await prisma.household.create({
    data: {
      name: "The Dodd Residence",
      timezone: "America/Chicago",
    },
  });

  // ── User ───────────────────────────────────────────────────────────────────
  const user = await prisma.user.create({
    data: {
      email: "admin@homeops.local",
      name: "Home Admin",
      role: UserRole.OWNER,
      householdId: household.id,
    },
  });

  // ── Rooms ──────────────────────────────────────────────────────────────────
  const [livingRoom, masterBedroom, kitchen, office, backyard] = await Promise.all([
    prisma.room.create({ data: { householdId: household.id, name: "Living Room", type: RoomType.LIVING_ROOM, iconKey: "sofa", floor: 1 } }),
    prisma.room.create({ data: { householdId: household.id, name: "Master Bedroom", type: RoomType.BEDROOM, iconKey: "bed", floor: 2 } }),
    prisma.room.create({ data: { householdId: household.id, name: "Kitchen", type: RoomType.KITCHEN, iconKey: "utensils", floor: 1 } }),
    prisma.room.create({ data: { householdId: household.id, name: "Home Office", type: RoomType.OFFICE, iconKey: "monitor", floor: 2 } }),
    prisma.room.create({ data: { householdId: household.id, name: "Backyard", type: RoomType.OUTDOOR, iconKey: "trees", floor: 0 } }),
  ]);

  // ── Integrations ───────────────────────────────────────────────────────────
  const [wyzeInt, nestInt, goveeInt, kasaInt, merakiInt] = await Promise.all([
    prisma.integration.create({ data: { householdId: household.id, vendor: Vendor.WYZE, displayName: "Wyze Home", enabled: true, pollIntervalMs: 30000, lastSyncedAt: new Date() } }),
    prisma.integration.create({ data: { householdId: household.id, vendor: Vendor.NEST, displayName: "Google Nest", enabled: true, pollIntervalMs: 60000, lastSyncedAt: new Date() } }),
    prisma.integration.create({ data: { householdId: household.id, vendor: Vendor.GOVEE, displayName: "Govee Lights", enabled: true, pollIntervalMs: 15000, lastSyncedAt: new Date() } }),
    prisma.integration.create({ data: { householdId: household.id, vendor: Vendor.KASA, displayName: "TP-Link Kasa", enabled: true, pollIntervalMs: 20000, lastSyncedAt: new Date() } }),
    prisma.integration.create({ data: { householdId: household.id, vendor: Vendor.MERAKI, displayName: "Cisco Meraki", enabled: true, pollIntervalMs: 60000, lastSyncedAt: new Date() } }),
  ]);

  // Integration health records
  for (const integration of [wyzeInt, nestInt, goveeInt, kasaInt, merakiInt]) {
    await prisma.integrationHealth.create({
      data: {
        integrationId: integration.id,
        status: HealthStatus.HEALTHY,
        latencyMs: Math.floor(Math.random() * 200) + 50,
        checkedAt: new Date(),
      },
    });
  }

  // ── Devices ────────────────────────────────────────────────────────────────

  // Wyze Cameras
  const wyzeFrontCamera = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: backyard.id,
      integrationId: wyzeInt.id,
      vendorDeviceId: "wyze-cam-001",
      name: "Front Door Camera",
      type: DeviceType.CAMERA,
      vendor: Vendor.WYZE,
      model: "Wyze Cam v3",
      firmwareVersion: "4.36.11.5938",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { resolution: "2K", nightVision: true, motionSensitivity: "medium" },
      capabilities: {
        create: [
          { type: CapType.SNAPSHOT_URL, isReadable: true, isWritable: false, lastValue: "https://placehold.co/640x360/1a1a2e/blue?text=Front+Door" },
          { type: CapType.MOTION_DETECTED, isReadable: true, isWritable: false, lastValue: "false" },
        ],
      },
    },
  });

  const wyzeBackCamera = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: backyard.id,
      integrationId: wyzeInt.id,
      vendorDeviceId: "wyze-cam-002",
      name: "Backyard Camera",
      type: DeviceType.CAMERA,
      vendor: Vendor.WYZE,
      model: "Wyze Cam Outdoor v2",
      firmwareVersion: "4.17.2.1",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { resolution: "1080p", batteryPowered: true, nightVision: true },
      capabilities: {
        create: [
          { type: CapType.SNAPSHOT_URL, isReadable: true, isWritable: false, lastValue: "https://placehold.co/640x360/1a1a2e/green?text=Backyard" },
          { type: CapType.MOTION_DETECTED, isReadable: true, isWritable: false, lastValue: "false" },
          { type: CapType.BATTERY_LEVEL, isReadable: true, isWritable: false, unit: "%", lastValue: "78" },
        ],
      },
    },
  });

  // Wyze motion sensor
  const wyzeMotionSensor = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: livingRoom.id,
      integrationId: wyzeInt.id,
      vendorDeviceId: "wyze-motion-001",
      name: "Living Room Motion",
      type: DeviceType.MOTION_SENSOR,
      vendor: Vendor.WYZE,
      model: "Wyze Motion Sensor v2",
      isOnline: true,
      lastSeenAt: new Date(),
      capabilities: {
        create: [
          { type: CapType.MOTION_DETECTED, isReadable: true, isWritable: false, lastValue: "false" },
          { type: CapType.BATTERY_LEVEL, isReadable: true, isWritable: false, unit: "%", lastValue: "92" },
        ],
      },
    },
  });

  // Wyze plug
  const wyzePlug = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: kitchen.id,
      integrationId: wyzeInt.id,
      vendorDeviceId: "wyze-plug-001",
      name: "Coffee Maker Plug",
      type: DeviceType.SMART_PLUG,
      vendor: Vendor.WYZE,
      model: "Wyze Plug Outdoor",
      isOnline: true,
      lastSeenAt: new Date(),
      capabilities: {
        create: [
          { type: CapType.ON_OFF, isReadable: true, isWritable: true, lastValue: "true" },
          { type: CapType.ENERGY_WATTS, isReadable: true, isWritable: false, unit: "W", lastValue: "1200" },
        ],
      },
    },
  });

  // Nest Thermostat
  const nestThermostat = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: livingRoom.id,
      integrationId: nestInt.id,
      vendorDeviceId: "nest-therm-001",
      name: "Main Thermostat",
      type: DeviceType.THERMOSTAT,
      vendor: Vendor.NEST,
      model: "Nest Learning Thermostat 4th Gen",
      firmwareVersion: "6.9.3",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { hasHumidityControl: true, hasEco: true },
      capabilities: {
        create: [
          { type: CapType.TEMPERATURE, isReadable: true, isWritable: false, unit: "°C", lastValue: "21.5" },
          { type: CapType.TARGET_TEMP, isReadable: true, isWritable: true, unit: "°C", minValue: 9, maxValue: 32, lastValue: "22.0" },
          { type: CapType.HUMIDITY, isReadable: true, isWritable: false, unit: "%", lastValue: "45" },
          { type: CapType.THERMOSTAT_MODE, isReadable: true, isWritable: true, enumValues: ["HEAT","COOL","HEAT_COOL","OFF","ECO"], lastValue: "HEAT_COOL" },
          { type: CapType.THERMOSTAT_FAN, isReadable: true, isWritable: true, enumValues: ["AUTO","ON","OFF"], lastValue: "AUTO" },
        ],
      },
    },
  });

  // Thermostat state
  await prisma.thermostatState.create({
    data: {
      deviceId: nestThermostat.id,
      currentTempC: 21.5,
      targetTempC: 22.0,
      mode: ThermostatMode.HEAT_COOL,
      fanMode: FanMode.AUTO,
      humidity: 45,
      isHeating: false,
      isCooling: false,
      scheduleEnabled: true,
      ecoMode: false,
    },
  });

  // Nest Camera (doorbell)
  const nestDoorbell = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: backyard.id,
      integrationId: nestInt.id,
      vendorDeviceId: "nest-cam-001",
      name: "Nest Doorbell",
      type: DeviceType.CAMERA,
      vendor: Vendor.NEST,
      model: "Nest Doorbell (wired, 2nd gen)",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { hasChime: true, resolution: "960x1280" },
      capabilities: {
        create: [
          { type: CapType.SNAPSHOT_URL, isReadable: true, isWritable: false, lastValue: "https://placehold.co/480x640/1a1a2e/orange?text=Doorbell" },
          { type: CapType.MOTION_DETECTED, isReadable: true, isWritable: false, lastValue: "false" },
        ],
      },
    },
  });

  // Govee Light Strip (Living Room)
  const goveeLivingStrip = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: livingRoom.id,
      integrationId: goveeInt.id,
      vendorDeviceId: "govee-strip-001",
      name: "Living Room Strip Lights",
      type: DeviceType.LIGHT_STRIP,
      vendor: Vendor.GOVEE,
      model: "Govee LED Strip M1",
      firmwareVersion: "1.00.10",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { lengthMeters: 5, rgbic: true },
      capabilities: {
        create: [
          { type: CapType.ON_OFF, isReadable: true, isWritable: true, lastValue: "true" },
          { type: CapType.BRIGHTNESS, isReadable: true, isWritable: true, unit: "%", minValue: 1, maxValue: 100, lastValue: "75" },
          { type: CapType.COLOR_HSB, isReadable: true, isWritable: true, lastValue: '{"h":220,"s":80,"b":75}' },
          { type: CapType.COLOR_TEMP_K, isReadable: true, isWritable: true, unit: "K", minValue: 2000, maxValue: 9000, lastValue: "4000" },
        ],
      },
    },
  });

  // Govee Bulb (Bedroom)
  const goveeBedBulb = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: masterBedroom.id,
      integrationId: goveeInt.id,
      vendorDeviceId: "govee-bulb-001",
      name: "Bedroom Ceiling Light",
      type: DeviceType.LIGHT_BULB,
      vendor: Vendor.GOVEE,
      model: "Govee Smart Bulb E26",
      isOnline: true,
      lastSeenAt: new Date(),
      capabilities: {
        create: [
          { type: CapType.ON_OFF, isReadable: true, isWritable: true, lastValue: "false" },
          { type: CapType.BRIGHTNESS, isReadable: true, isWritable: true, unit: "%", minValue: 1, maxValue: 100, lastValue: "60" },
          { type: CapType.COLOR_TEMP_K, isReadable: true, isWritable: true, unit: "K", minValue: 2700, maxValue: 6500, lastValue: "3000" },
        ],
      },
    },
  });

  // Govee Outdoor Lights
  const goveeOutdoor = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: backyard.id,
      integrationId: goveeInt.id,
      vendorDeviceId: "govee-outdoor-001",
      name: "Backyard String Lights",
      type: DeviceType.LIGHT_STRIP,
      vendor: Vendor.GOVEE,
      model: "Govee Outdoor String Lights",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { weatherResistant: true, lengthMeters: 10 },
      capabilities: {
        create: [
          { type: CapType.ON_OFF, isReadable: true, isWritable: true, lastValue: "false" },
          { type: CapType.BRIGHTNESS, isReadable: true, isWritable: true, unit: "%", minValue: 1, maxValue: 100, lastValue: "80" },
          { type: CapType.COLOR_HSB, isReadable: true, isWritable: true, lastValue: '{"h":0,"s":0,"b":80}' },
        ],
      },
    },
  });

  // Kasa Smart Plug (TV)
  const kasaTVPlug = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: livingRoom.id,
      integrationId: kasaInt.id,
      vendorDeviceId: "kasa-plug-001",
      name: "TV & Entertainment",
      type: DeviceType.SMART_PLUG,
      vendor: Vendor.KASA,
      model: "Kasa EP25 Smart Plug",
      isOnline: true,
      lastSeenAt: new Date(),
      isFavorite: true,
      metadata: { energyMonitoring: true },
      capabilities: {
        create: [
          { type: CapType.ON_OFF, isReadable: true, isWritable: true, lastValue: "true" },
          { type: CapType.ENERGY_WATTS, isReadable: true, isWritable: false, unit: "W", lastValue: "145" },
          { type: CapType.ENERGY_KWH, isReadable: true, isWritable: false, unit: "kWh", lastValue: "3.2" },
        ],
      },
    },
  });

  // Kasa Power Strip (Office)
  const kasaOfficeStrip = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: office.id,
      integrationId: kasaInt.id,
      vendorDeviceId: "kasa-strip-001",
      name: "Office Power Strip",
      type: DeviceType.SMART_PLUG,
      vendor: Vendor.KASA,
      model: "Kasa EP40 Outdoor Plug",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { energyMonitoring: true },
      capabilities: {
        create: [
          { type: CapType.ON_OFF, isReadable: true, isWritable: true, lastValue: "true" },
          { type: CapType.ENERGY_WATTS, isReadable: true, isWritable: false, unit: "W", lastValue: "280" },
        ],
      },
    },
  });

  // Kasa Smart Bulb (Kitchen)
  const kasaKitchenLight = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: kitchen.id,
      integrationId: kasaInt.id,
      vendorDeviceId: "kasa-bulb-001",
      name: "Kitchen Pendant Light",
      type: DeviceType.LIGHT_BULB,
      vendor: Vendor.KASA,
      model: "Kasa KL135 Multicolor",
      isOnline: true,
      lastSeenAt: new Date(),
      capabilities: {
        create: [
          { type: CapType.ON_OFF, isReadable: true, isWritable: true, lastValue: "true" },
          { type: CapType.BRIGHTNESS, isReadable: true, isWritable: true, unit: "%", minValue: 1, maxValue: 100, lastValue: "100" },
          { type: CapType.COLOR_TEMP_K, isReadable: true, isWritable: true, unit: "K", minValue: 2500, maxValue: 6500, lastValue: "5000" },
        ],
      },
    },
  });

  // Meraki Temperature sensor (Living Room)
  const merakiLivingTemp = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: livingRoom.id,
      integrationId: merakiInt.id,
      vendorDeviceId: "meraki-mt10-001",
      name: "Living Room Environment",
      type: DeviceType.TEMPERATURE_SENSOR,
      vendor: Vendor.MERAKI,
      model: "Cisco Meraki MT10",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { serialNumber: "Q3AP-XXXX-0001" },
      capabilities: {
        create: [
          { type: CapType.TEMPERATURE, isReadable: true, isWritable: false, unit: "°C", lastValue: "21.3" },
          { type: CapType.HUMIDITY, isReadable: true, isWritable: false, unit: "%", lastValue: "48" },
          { type: CapType.BATTERY_LEVEL, isReadable: true, isWritable: false, unit: "%", lastValue: "85" },
        ],
      },
    },
  });

  // Meraki Temperature sensor (Office)
  const merakiOfficeTemp = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: office.id,
      integrationId: merakiInt.id,
      vendorDeviceId: "meraki-mt10-002",
      name: "Office Environment",
      type: DeviceType.TEMPERATURE_SENSOR,
      vendor: Vendor.MERAKI,
      model: "Cisco Meraki MT10",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { serialNumber: "Q3AP-XXXX-0002" },
      capabilities: {
        create: [
          { type: CapType.TEMPERATURE, isReadable: true, isWritable: false, unit: "°C", lastValue: "23.1" },
          { type: CapType.HUMIDITY, isReadable: true, isWritable: false, unit: "%", lastValue: "42" },
          { type: CapType.BATTERY_LEVEL, isReadable: true, isWritable: false, unit: "%", lastValue: "71" },
        ],
      },
    },
  });

  // Meraki Water leak sensor (Kitchen)
  const merakiLeakSensor = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: kitchen.id,
      integrationId: merakiInt.id,
      vendorDeviceId: "meraki-mt20-001",
      name: "Under-Sink Leak Sensor",
      type: DeviceType.HUMIDITY_SENSOR,
      vendor: Vendor.MERAKI,
      model: "Cisco Meraki MT20",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { serialNumber: "Q3AP-XXXX-0003", hasWaterDetection: true },
      capabilities: {
        create: [
          { type: CapType.HUMIDITY, isReadable: true, isWritable: false, unit: "%", lastValue: "38" },
          { type: CapType.TEMPERATURE, isReadable: true, isWritable: false, unit: "°C", lastValue: "19.8" },
          { type: CapType.BATTERY_LEVEL, isReadable: true, isWritable: false, unit: "%", lastValue: "94" },
        ],
      },
    },
  });

  // Meraki Door sensor (Backyard)
  const merakiDoorSensor = await prisma.device.create({
    data: {
      householdId: household.id,
      roomId: backyard.id,
      integrationId: merakiInt.id,
      vendorDeviceId: "meraki-mt15-001",
      name: "Back Door Sensor",
      type: DeviceType.DOOR_SENSOR,
      vendor: Vendor.MERAKI,
      model: "Cisco Meraki MT15",
      isOnline: true,
      lastSeenAt: new Date(),
      metadata: { serialNumber: "Q3AP-XXXX-0004" },
      capabilities: {
        create: [
          { type: CapType.DOOR_OPEN, isReadable: true, isWritable: false, lastValue: "false" },
          { type: CapType.BATTERY_LEVEL, isReadable: true, isWritable: false, unit: "%", lastValue: "88" },
        ],
      },
    },
  });

  console.log("✅ Devices created");

  // ── Sensor Readings (30 days) ──────────────────────────────────────────────
  const now = new Date();
  const sensorDevices = [
    { device: merakiLivingTemp, tempBase: 21.0, humBase: 48 },
    { device: merakiOfficeTemp, tempBase: 23.0, humBase: 42 },
    { device: merakiLeakSensor, tempBase: 19.5, humBase: 38 },
  ];

  const sensorReadings = [];
  for (const { device, tempBase, humBase } of sensorDevices) {
    for (let day = 30; day >= 0; day--) {
      for (let hour = 0; hour < 24; hour += 3) {
        const recordedAt = new Date(now);
        recordedAt.setDate(recordedAt.getDate() - day);
        recordedAt.setHours(hour, 0, 0, 0);

        const tempVariation = (Math.sin(hour / 4) * 1.5) + (Math.random() * 0.4 - 0.2);
        const humVariation = (Math.sin(hour / 6) * 5) + (Math.random() * 2 - 1);

        sensorReadings.push(
          { deviceId: device.id, type: CapType.TEMPERATURE, value: parseFloat((tempBase + tempVariation).toFixed(1)), unit: "°C", recordedAt },
          { deviceId: device.id, type: CapType.HUMIDITY, value: Math.min(99, Math.max(10, parseFloat((humBase + humVariation).toFixed(0)))), unit: "%", recordedAt },
        );
      }
    }
  }
  await prisma.sensorReading.createMany({ data: sensorReadings });
  console.log(`✅ Created ${sensorReadings.length} sensor readings`);

  // ── Energy Readings (7 days) ───────────────────────────────────────────────
  const energyDevices = [
    { device: kasaTVPlug, baseWatts: 145 },
    { device: kasaOfficeStrip, baseWatts: 280 },
    { device: wyzePlug, baseWatts: 800 },
  ];

  const energyReadings = [];
  for (const { device, baseWatts } of energyDevices) {
    let kwhToday = 0;
    let kwhMonth = 0;
    let currentDay = -1;
    for (let hoursAgo = 7 * 24; hoursAgo >= 0; hoursAgo--) {
      const recordedAt = new Date(now);
      recordedAt.setHours(recordedAt.getHours() - hoursAgo);
      const dayOfReading = recordedAt.getDay();
      if (dayOfReading !== currentDay) {
        kwhToday = 0;
        currentDay = dayOfReading;
      }
      const watts = baseWatts + (Math.random() * baseWatts * 0.3 - baseWatts * 0.15);
      const kwh = watts / 1000;
      kwhToday += kwh;
      kwhMonth += kwh;
      energyReadings.push({
        deviceId: device.id,
        wattsNow: parseFloat(watts.toFixed(1)),
        kwhToday: parseFloat(kwhToday.toFixed(3)),
        kwhMonth: parseFloat(kwhMonth.toFixed(3)),
        costToday: parseFloat((kwhToday * 0.14).toFixed(2)),
        costMonth: parseFloat((kwhMonth * 0.14).toFixed(2)),
        tariffRate: 0.14,
        recordedAt,
      });
    }
  }
  await prisma.energyReading.createMany({ data: energyReadings });
  console.log(`✅ Created ${energyReadings.length} energy readings`);

  // ── Camera Events ──────────────────────────────────────────────────────────
  const cameras = [wyzeFrontCamera, wyzeBackCamera, nestDoorbell];
  const cameraEventTypes = [CameraEventType.MOTION, CameraEventType.PERSON, CameraEventType.PACKAGE];

  for (const camera of cameras) {
    for (let i = 0; i < 8; i++) {
      const hoursAgo = Math.floor(Math.random() * 48);
      const recordedAt = new Date(now);
      recordedAt.setHours(recordedAt.getHours() - hoursAgo);
      const type = cameraEventTypes[Math.floor(Math.random() * cameraEventTypes.length)];
      await prisma.cameraEvent.create({
        data: {
          deviceId: camera.id,
          type,
          thumbnailUrl: `https://placehold.co/320x180/1a1a2e/blue?text=${type}`,
          duration: Math.floor(Math.random() * 30) + 5,
          confidence: parseFloat((0.7 + Math.random() * 0.29).toFixed(2)),
          labels: [type.toLowerCase()],
          recordedAt,
        },
      });
    }
  }
  console.log("✅ Camera events created");

  // ── Alerts ─────────────────────────────────────────────────────────────────
  await prisma.alert.createMany({
    data: [
      {
        householdId: household.id,
        deviceId: merakiLeakSensor.id,
        severity: AlertSeverity.WARNING,
        category: AlertCategory.HUMIDITY_THRESHOLD,
        title: "Humidity Below Normal",
        message: "Kitchen humidity dropped to 28% — consider running a humidifier.",
        isRead: false,
        isAcknowledged: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 30),
      },
      {
        householdId: household.id,
        severity: AlertSeverity.INFO,
        category: AlertCategory.SYSTEM,
        title: "Weekly Energy Report Ready",
        message: "Your household used 42.3 kWh this week — 8% below last week. Great job!",
        isRead: true,
        isAcknowledged: true,
        acknowledgedAt: new Date(Date.now() - 1000 * 60 * 60),
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
      },
      {
        householdId: household.id,
        deviceId: wyzeBackCamera.id,
        severity: AlertSeverity.INFO,
        category: AlertCategory.MOTION_DETECTED,
        title: "Motion Detected — Backyard",
        message: "Motion detected in the backyard at 11:42 PM.",
        isRead: false,
        isAcknowledged: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 90),
      },
      {
        householdId: household.id,
        severity: AlertSeverity.WARNING,
        category: AlertCategory.ENERGY_SPIKE,
        title: "Energy Spike Detected",
        message: "TV & Entertainment plug drew 340W — 135% above normal. Check the device.",
        isRead: false,
        isAcknowledged: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 45),
      },
      {
        householdId: household.id,
        severity: AlertSeverity.INFO,
        category: AlertCategory.SYSTEM,
        title: "Govee Sync Complete",
        message: "Govee integration synced 3 devices successfully.",
        isRead: true,
        isAcknowledged: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      },
      {
        householdId: household.id,
        deviceId: merakiOfficeTemp.id,
        severity: AlertSeverity.WARNING,
        category: AlertCategory.TEMPERATURE_THRESHOLD,
        title: "Office Temperature High",
        message: "Office temperature reached 26°C — above the 25°C threshold.",
        isRead: false,
        isAcknowledged: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 15),
      },
      {
        householdId: household.id,
        severity: AlertSeverity.CRITICAL,
        category: AlertCategory.INTEGRATION_ERROR,
        title: "Nest API Timeout",
        message: "Google Nest API returned a 504 timeout. Retrying in 60 seconds.",
        isRead: false,
        isAcknowledged: false,
        resolvedAt: new Date(Date.now() - 1000 * 60 * 5),
        createdAt: new Date(Date.now() - 1000 * 60 * 10),
      },
      {
        householdId: household.id,
        severity: AlertSeverity.INFO,
        category: AlertCategory.SYSTEM,
        title: "Good Morning — Home Mode Active",
        message: "Morning Routine scene activated. Lights on, thermostat set to 22°C.",
        isRead: true,
        isAcknowledged: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8),
      },
    ],
  });
  console.log("✅ Alerts created");

  // ── Automations ────────────────────────────────────────────────────────────
  await prisma.automation.createMany({
    data: [
      {
        householdId: household.id,
        name: "Leak Alert — Red Light Flash",
        description: "When any leak sensor detects water, send critical alert and flash living room lights red.",
        enabled: true,
        trigger: { type: "SENSOR_THRESHOLD", deviceId: merakiLeakSensor.id, capability: "DOOR_OPEN", operator: "eq", value: true },
        conditions: [],
        actions: [
          { type: "CREATE_ALERT", severity: "CRITICAL", title: "Water Leak Detected!", message: "Leak sensor triggered in Kitchen." },
          { type: "SET_LIGHT_COLOR", deviceId: goveeLivingStrip.id, h: 0, s: 100, b: 100 },
          { type: "SET_LIGHT_ON", deviceId: goveeLivingStrip.id, on: true },
        ],
        runCount: 0,
      },
      {
        householdId: household.id,
        name: "Motion After 11 PM — Exterior Lights",
        description: "When motion is detected after 11 PM, turn on backyard string lights.",
        enabled: true,
        trigger: { type: "MOTION", deviceId: wyzeMotionSensor.id },
        conditions: [{ type: "TIME_RANGE", after: "23:00", before: "06:00" }],
        actions: [
          { type: "SET_LIGHT_ON", deviceId: goveeOutdoor.id, on: true },
          { type: "SET_LIGHT_BRIGHTNESS", deviceId: goveeOutdoor.id, brightness: 100 },
        ],
        runCount: 14,
        lastRunAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      },
      {
        householdId: household.id,
        name: "Everyone Away — Away Mode",
        description: "When home is empty, activate Away mode and turn off selected lights.",
        enabled: true,
        trigger: { type: "HOME_MODE_CHANGE", mode: "AWAY" },
        conditions: [],
        actions: [
          { type: "SET_LIGHT_ON", deviceId: goveeLivingStrip.id, on: false },
          { type: "SET_LIGHT_ON", deviceId: goveeBedBulb.id, on: false },
          { type: "SET_THERMOSTAT_MODE", deviceId: nestThermostat.id, mode: "ECO" },
        ],
        runCount: 31,
        lastRunAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
      },
      {
        householdId: household.id,
        name: "Good Night Scene",
        description: "At 11 PM on weekdays, dim bedroom lights and lower thermostat.",
        enabled: true,
        trigger: { type: "SCHEDULE", cronExpr: "0 23 * * 0-4" },
        conditions: [],
        actions: [
          { type: "SET_LIGHT_BRIGHTNESS", deviceId: goveeBedBulb.id, brightness: 20 },
          { type: "SET_LIGHT_COLOR_TEMP", deviceId: goveeBedBulb.id, kelvin: 2700 },
          { type: "SET_TARGET_TEMP", deviceId: nestThermostat.id, celsius: 19.0 },
        ],
        runCount: 22,
        lastRunAt: new Date(Date.now() - 1000 * 60 * 60 * 18),
      },
      {
        householdId: household.id,
        name: "Energy Spike Alert",
        description: "Alert when any monitored plug exceeds 400W.",
        enabled: true,
        trigger: { type: "SENSOR_THRESHOLD", deviceId: kasaTVPlug.id, capability: "ENERGY_WATTS", operator: "gt", value: 400 },
        conditions: [],
        actions: [
          { type: "CREATE_ALERT", severity: "WARNING", title: "Energy Spike", message: "TV & Entertainment plug exceeded 400W." },
        ],
        runCount: 3,
        lastRunAt: new Date(Date.now() - 1000 * 60 * 45),
      },
    ],
  });
  console.log("✅ Automations created");

  // ── Scenes ─────────────────────────────────────────────────────────────────
  await prisma.scene.createMany({
    data: [
      {
        householdId: household.id,
        name: "Good Night",
        iconKey: "moon",
        color: "#1e40af",
        category: "routine",
        actions: [
          { type: "SET_LIGHT_BRIGHTNESS", deviceId: goveeBedBulb.id, brightness: 15 },
          { type: "SET_LIGHT_COLOR_TEMP", deviceId: goveeBedBulb.id, kelvin: 2700 },
          { type: "SET_LIGHT_ON", deviceId: goveeLivingStrip.id, on: false },
          { type: "SET_TARGET_TEMP", deviceId: nestThermostat.id, celsius: 19.0 },
        ],
      },
      {
        householdId: household.id,
        name: "Leaving Home",
        iconKey: "log-out",
        color: "#f59e0b",
        category: "routine",
        actions: [
          { type: "SET_LIGHT_ON", deviceId: goveeLivingStrip.id, on: false },
          { type: "SET_LIGHT_ON", deviceId: goveeBedBulb.id, on: false },
          { type: "SET_LIGHT_ON", deviceId: kasaKitchenLight.id, on: false },
          { type: "SET_THERMOSTAT_MODE", deviceId: nestThermostat.id, mode: "ECO" },
        ],
      },
      {
        householdId: household.id,
        name: "Movie Time",
        iconKey: "film",
        color: "#7c3aed",
        category: "entertainment",
        actions: [
          { type: "SET_LIGHT_BRIGHTNESS", deviceId: goveeLivingStrip.id, brightness: 20 },
          { type: "SET_LIGHT_COLOR", deviceId: goveeLivingStrip.id, h: 265, s: 100, b: 20 },
          { type: "SET_LIGHT_ON", deviceId: kasaKitchenLight.id, on: false },
          { type: "SET_PLUG_ON", deviceId: kasaTVPlug.id, on: true },
        ],
      },
      {
        householdId: household.id,
        name: "Holiday Evening",
        iconKey: "star",
        color: "#dc2626",
        category: "holiday",
        actions: [
          { type: "SET_LIGHT_COLOR", deviceId: goveeLivingStrip.id, h: 0, s: 100, b: 80 },
          { type: "SET_LIGHT_ON", deviceId: goveeOutdoor.id, on: true },
          { type: "SET_LIGHT_BRIGHTNESS", deviceId: goveeOutdoor.id, brightness: 100 },
        ],
      },
      {
        householdId: household.id,
        name: "Energy Saver",
        iconKey: "zap-off",
        color: "#16a34a",
        category: "energy",
        actions: [
          { type: "SET_LIGHT_BRIGHTNESS", deviceId: goveeLivingStrip.id, brightness: 40 },
          { type: "SET_LIGHT_BRIGHTNESS", deviceId: kasaKitchenLight.id, brightness: 50 },
          { type: "SET_TARGET_TEMP", deviceId: nestThermostat.id, celsius: 20.0 },
        ],
      },
      {
        householdId: household.id,
        name: "Morning Routine",
        iconKey: "sunrise",
        color: "#f97316",
        category: "routine",
        actions: [
          { type: "SET_LIGHT_ON", deviceId: kasaKitchenLight.id, on: true },
          { type: "SET_LIGHT_BRIGHTNESS", deviceId: kasaKitchenLight.id, brightness: 100 },
          { type: "SET_LIGHT_COLOR_TEMP", deviceId: kasaKitchenLight.id, kelvin: 5500 },
          { type: "SET_TARGET_TEMP", deviceId: nestThermostat.id, celsius: 22.0 },
          { type: "SET_PLUG_ON", deviceId: wyzePlug.id, on: true },
        ],
      },
    ],
  });
  console.log("✅ Scenes created");

  // ── Schedules ──────────────────────────────────────────────────────────────
  await prisma.schedule.createMany({
    data: [
      {
        householdId: household.id,
        name: "Sunrise Living Room On",
        deviceIds: [goveeLivingStrip.id],
        enabled: true,
        cronExpr: "0 7 * * *",
        timezone: "America/Chicago",
        actions: [{ type: "SET_LIGHT_ON", on: true }, { type: "SET_LIGHT_BRIGHTNESS", brightness: 80 }],
      },
      {
        householdId: household.id,
        name: "Midnight Lights Off",
        deviceIds: [goveeLivingStrip.id, goveeOutdoor.id, kasaKitchenLight.id],
        enabled: true,
        cronExpr: "0 0 * * *",
        timezone: "America/Chicago",
        actions: [{ type: "SET_LIGHT_ON", on: false }],
      },
      {
        householdId: household.id,
        name: "Coffee Maker — Weekday Morning",
        deviceIds: [wyzePlug.id],
        enabled: true,
        cronExpr: "0 6 30 * * 1-5",
        timezone: "America/Chicago",
        actions: [{ type: "SET_PLUG_ON", on: true }],
      },
      {
        householdId: household.id,
        name: "Backyard Lights — Sunset",
        deviceIds: [goveeOutdoor.id],
        enabled: true,
        cronExpr: "0 20 * * *",
        timezone: "America/Chicago",
        actions: [{ type: "SET_LIGHT_ON", on: true }, { type: "SET_LIGHT_BRIGHTNESS", brightness: 70 }],
      },
      {
        householdId: household.id,
        name: "Weekend Movie Pre-Set",
        deviceIds: [goveeLivingStrip.id, kasaTVPlug.id],
        enabled: false,
        cronExpr: "0 19 * * 6,0",
        timezone: "America/Chicago",
        actions: [{ type: "SET_LIGHT_COLOR", h: 265, s: 100, b: 20 }, { type: "SET_PLUG_ON", on: true }],
      },
    ],
  });
  console.log("✅ Schedules created");

  // ── Recommendations ────────────────────────────────────────────────────────
  await prisma.recommendation.createMany({
    data: [
      {
        householdId: household.id,
        category: RecommendationCategory.HOLIDAY_LIGHTING,
        title: "Independence Day Lighting (July 4th)",
        body: "July 4th is 3 days away! Set your Govee and outdoor lights to red, white, and blue for a festive look.",
        savingsDollars: null,
        isDismissed: false,
        autoApply: false,
        expiresAt: new Date("2026-07-05"),
      },
      {
        householdId: household.id,
        category: RecommendationCategory.ENERGY_SAVING,
        title: "Lower Thermostat Overnight",
        body: "Lowering your thermostat by 2°C while sleeping could save up to $8/month on heating costs.",
        savingsKwh: 45,
        savingsDollars: 8.0,
        isDismissed: false,
        autoApply: false,
      },
      {
        householdId: household.id,
        category: RecommendationCategory.MAINTENANCE,
        title: "Office Sensor Battery Low",
        body: "Meraki MT10 in the Home Office is at 71% battery. Consider replacing within the next 30 days.",
        isDismissed: false,
        autoApply: false,
      },
      {
        householdId: household.id,
        category: RecommendationCategory.AUTOMATION,
        title: "Automate Coffee Maker",
        body: "Your coffee maker plug shows consistent morning usage. Set up a schedule to auto-start at 6:30 AM on weekdays.",
        isDismissed: false,
        autoApply: false,
      },
    ],
  });
  console.log("✅ Recommendations created");

  // ── Audit Logs ─────────────────────────────────────────────────────────────
  const auditActions = [
    { action: "scene.activate", entityType: "Scene", entityId: "morning-routine" },
    { action: "device.command", entityType: "Device", entityId: nestThermostat.id },
    { action: "automation.trigger", entityType: "Automation", entityId: "motion-lights" },
    { action: "alert.acknowledge", entityType: "Alert", entityId: "energy-spike" },
    { action: "integration.sync", entityType: "Integration", entityId: goveeInt.id },
    { action: "scene.activate", entityType: "Scene", entityId: "movie-time" },
    { action: "device.command", entityType: "Device", entityId: goveeLivingStrip.id },
    { action: "schedule.run", entityType: "Schedule", entityId: "midnight-off" },
    { action: "automation.trigger", entityType: "Automation", entityId: "good-night" },
    { action: "device.command", entityType: "Device", entityId: kasaTVPlug.id },
  ];

  for (let i = 0; i < auditActions.length; i++) {
    const hoursAgo = i * 2;
    await prisma.auditLog.create({
      data: {
        householdId: household.id,
        userId: user.id,
        ...auditActions[i],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * hoursAgo),
      },
    });
  }
  console.log("✅ Audit logs created");

  console.log("\n🎉 HomeOps database seeded successfully!");
  console.log(`   Household: ${household.name}`);
  console.log(`   User: ${user.email}`);
  console.log(`   Rooms: 5 | Devices: 15 | Integrations: 5`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
