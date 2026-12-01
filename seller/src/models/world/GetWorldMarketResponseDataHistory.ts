import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldMarketResponseDataHistory {
  soldAt: string;
  priceCents: number;
  rail: GetWorldMarketResponseDataHistoryRailEnum;
}

export enum GetWorldMarketResponseDataHistoryRailEnum {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function GetWorldMarketResponseDataHistoryFromJSON(json: any): GetWorldMarketResponseDataHistory {
  return GetWorldMarketResponseDataHistoryFromJSONTyped(json, false);
}

export function GetWorldMarketResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMarketResponseDataHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'soldAt': json['soldAt'],
    'priceCents': json['priceCents'],
    'rail': json['rail'],
  };
}

export function GetWorldMarketResponseDataHistoryToJSON(value?: GetWorldMarketResponseDataHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'soldAt': value.soldAt,
    'priceCents': value.priceCents,
    'rail': value.rail,
  };
}

