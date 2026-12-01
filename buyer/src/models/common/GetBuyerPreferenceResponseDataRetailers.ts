import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPreferenceResponseDataRetailers {
  host: string;
  looks: number;
}

export function GetBuyerPreferenceResponseDataRetailersFromJSON(json: any): GetBuyerPreferenceResponseDataRetailers {
  return GetBuyerPreferenceResponseDataRetailersFromJSONTyped(json, false);
}

export function GetBuyerPreferenceResponseDataRetailersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponseDataRetailers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'host': json['host'],
    'looks': json['looks'],
  };
}

export function GetBuyerPreferenceResponseDataRetailersToJSON(value?: GetBuyerPreferenceResponseDataRetailers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'host': value.host,
    'looks': value.looks,
  };
}

