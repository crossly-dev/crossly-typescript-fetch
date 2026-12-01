import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarketModelResponseCallBand {
  lowerCents: number;
  upperCents: number;
}

export function GetVaultMarketMarketModelResponseCallBandFromJSON(json: any): GetVaultMarketMarketModelResponseCallBand {
  return GetVaultMarketMarketModelResponseCallBandFromJSONTyped(json, false);
}

export function GetVaultMarketMarketModelResponseCallBandFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponseCallBand {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lowerCents': json['lowerCents'],
    'upperCents': json['upperCents'],
  };
}

export function GetVaultMarketMarketModelResponseCallBandToJSON(value?: GetVaultMarketMarketModelResponseCallBand | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lowerCents': value.lowerCents,
    'upperCents': value.upperCents,
  };
}

