import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWidgetMarkResponsePoints {
  day: string;
  cents: number;
}

export function GetVaultMarketWidgetMarkResponsePointsFromJSON(json: any): GetVaultMarketWidgetMarkResponsePoints {
  return GetVaultMarketWidgetMarkResponsePointsFromJSONTyped(json, false);
}

export function GetVaultMarketWidgetMarkResponsePointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetMarkResponsePoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'cents': json['cents'],
  };
}

export function GetVaultMarketWidgetMarkResponsePointsToJSON(value?: GetVaultMarketWidgetMarkResponsePoints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'cents': value.cents,
  };
}

