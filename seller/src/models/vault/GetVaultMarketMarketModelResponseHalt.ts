import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarketModelResponseHalt {
  reason: string;
  until?: Date | null;
}

export function GetVaultMarketMarketModelResponseHaltFromJSON(json: any): GetVaultMarketMarketModelResponseHalt {
  return GetVaultMarketMarketModelResponseHaltFromJSONTyped(json, false);
}

export function GetVaultMarketMarketModelResponseHaltFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponseHalt {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'until': !exists(json, 'until') ? undefined : (json['until'] === null ? null : new Date(json['until'])),
  };
}

export function GetVaultMarketMarketModelResponseHaltToJSON(value?: GetVaultMarketMarketModelResponseHalt | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'until': value.until === undefined ? undefined : (value.until === null ? null : value.until.toISOString()),
  };
}

