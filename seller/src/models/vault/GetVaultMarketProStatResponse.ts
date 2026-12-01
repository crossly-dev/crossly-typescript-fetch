import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketProStatResponse {
  openCents: number;
  lastCents: number;
  highCents?: number | null;
  lowCents?: number | null;
  volumeUnits: number;
  notionalCents: number;
  changeBps?: number | null;
}

export function GetVaultMarketProStatResponseFromJSON(json: any): GetVaultMarketProStatResponse {
  return GetVaultMarketProStatResponseFromJSONTyped(json, false);
}

export function GetVaultMarketProStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProStatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'openCents': json['openCents'],
    'lastCents': json['lastCents'],
    'highCents': !exists(json, 'highCents') ? undefined : json['highCents'],
    'lowCents': !exists(json, 'lowCents') ? undefined : json['lowCents'],
    'volumeUnits': json['volumeUnits'],
    'notionalCents': json['notionalCents'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
  };
}

export function GetVaultMarketProStatResponseToJSON(value?: GetVaultMarketProStatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'openCents': value.openCents,
    'lastCents': value.lastCents,
    'highCents': value.highCents,
    'lowCents': value.lowCents,
    'volumeUnits': value.volumeUnits,
    'notionalCents': value.notionalCents,
    'changeBps': value.changeBps,
  };
}

