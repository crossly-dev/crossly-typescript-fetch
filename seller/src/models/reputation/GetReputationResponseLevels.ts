import { exists, mapValues } from '../../runtime.ts';
export interface GetReputationResponseLevels {
  host: number;
  seller: number;
  trader: number;
  collector: number;
}

export function GetReputationResponseLevelsFromJSON(json: any): GetReputationResponseLevels {
  return GetReputationResponseLevelsFromJSONTyped(json, false);
}

export function GetReputationResponseLevelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationResponseLevels {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'host': json['host'],
    'seller': json['seller'],
    'trader': json['trader'],
    'collector': json['collector'],
  };
}

export function GetReputationResponseLevelsToJSON(value?: GetReputationResponseLevels | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'host': value.host,
    'seller': value.seller,
    'trader': value.trader,
    'collector': value.collector,
  };
}

