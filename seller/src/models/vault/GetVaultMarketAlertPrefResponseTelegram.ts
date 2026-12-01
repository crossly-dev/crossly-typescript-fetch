import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAlertPrefResponseTelegram {
  linked: boolean;
  on: boolean;
}

export function GetVaultMarketAlertPrefResponseTelegramFromJSON(json: any): GetVaultMarketAlertPrefResponseTelegram {
  return GetVaultMarketAlertPrefResponseTelegramFromJSONTyped(json, false);
}

export function GetVaultMarketAlertPrefResponseTelegramFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAlertPrefResponseTelegram {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'linked': json['linked'],
    'on': json['on'],
  };
}

export function GetVaultMarketAlertPrefResponseTelegramToJSON(value?: GetVaultMarketAlertPrefResponseTelegram | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'linked': value.linked,
    'on': value.on,
  };
}

