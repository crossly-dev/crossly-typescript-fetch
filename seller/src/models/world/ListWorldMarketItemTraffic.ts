import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldMarketItemTraffic {
  visitors: number;
  band: ListWorldMarketItemTrafficBandEnum;
}

export enum ListWorldMarketItemTrafficBandEnum {
  Busy = 'busy',
  Steady = 'steady',
  Quiet = 'quiet'
}

export function ListWorldMarketItemTrafficFromJSON(json: any): ListWorldMarketItemTraffic {
  return ListWorldMarketItemTrafficFromJSONTyped(json, false);
}

export function ListWorldMarketItemTrafficFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMarketItemTraffic {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'visitors': json['visitors'],
    'band': json['band'],
  };
}

export function ListWorldMarketItemTrafficToJSON(value?: ListWorldMarketItemTraffic | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'visitors': value.visitors,
    'band': value.band,
  };
}

