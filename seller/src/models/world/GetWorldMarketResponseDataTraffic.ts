import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldMarketResponseDataTraffic {
  visitors: number;
  band: GetWorldMarketResponseDataTrafficBandEnum;
  days: number;
}

export enum GetWorldMarketResponseDataTrafficBandEnum {
  Busy = 'busy',
  Steady = 'steady',
  Quiet = 'quiet'
}

export function GetWorldMarketResponseDataTrafficFromJSON(json: any): GetWorldMarketResponseDataTraffic {
  return GetWorldMarketResponseDataTrafficFromJSONTyped(json, false);
}

export function GetWorldMarketResponseDataTrafficFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseDataTraffic {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'visitors': json['visitors'],
    'band': json['band'],
    'days': json['days'],
  };
}

export function GetWorldMarketResponseDataTrafficToJSON(value?: GetWorldMarketResponseDataTraffic | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'visitors': value.visitors,
    'band': value.band,
    'days': value.days,
  };
}

