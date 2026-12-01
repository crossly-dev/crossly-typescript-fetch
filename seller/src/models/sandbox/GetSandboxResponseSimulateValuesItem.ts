export enum GetSandboxResponseSimulateValuesItem {
  None = 'none',
  RateLimited = 'rate_limited',
  PlatformError = 'platform_error'
}

export function GetSandboxResponseSimulateValuesItemFromJSON(json: any): GetSandboxResponseSimulateValuesItem {
  return GetSandboxResponseSimulateValuesItemFromJSONTyped(json, false);
}

export function GetSandboxResponseSimulateValuesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSandboxResponseSimulateValuesItem {
  return json as GetSandboxResponseSimulateValuesItem;
}

export function GetSandboxResponseSimulateValuesItemToJSON(value?: GetSandboxResponseSimulateValuesItem | null): any {
  return value as any;
}

