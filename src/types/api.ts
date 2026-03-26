export interface ApiResponse<T> {
  data: T;
  meta?: {
    total?: number;
    page?: number;
    pageSize?: number;
  };
}

export interface ApiError {
  error: string;
  code: string;
  details?: unknown;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  cursor?: string;
}

export interface DateRangeParams {
  from?: string;
  to?: string;
}

export interface DeviceCommandBody {
  type:
    | "SET_POWER"
    | "SET_BRIGHTNESS"
    | "SET_COLOR"
    | "SET_COLOR_TEMP"
    | "SET_THERMOSTAT_MODE"
    | "SET_TARGET_TEMP"
    | "SET_FAN_MODE"
    | "GET_SNAPSHOT"
    | "START_STREAM"
    | "STOP_STREAM";
  on?: boolean;
  percent?: number;
  h?: number;
  s?: number;
  b?: number;
  kelvin?: number;
  mode?: string;
  celsius?: number;
  fanMode?: string;
}

export interface EnergyGranularity {
  granularity?: "hour" | "day" | "week" | "month";
}
