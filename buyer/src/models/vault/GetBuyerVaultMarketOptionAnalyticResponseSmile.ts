import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseSmileByStrike,
  GetBuyerVaultMarketOptionAnalyticResponseSmileByStrikeFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseSmileByStrikeFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseSmileByStrikeToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseSmileByStrike.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseSmileFitted,
  GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseSmileFittedToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseSmileFitted.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseSmilePoints,
  GetBuyerVaultMarketOptionAnalyticResponseSmilePointsFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseSmilePointsFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseSmilePointsToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseSmilePoints.ts';

export interface GetBuyerVaultMarketOptionAnalyticResponseSmile {
  expiry: string;
  points: Array<GetBuyerVaultMarketOptionAnalyticResponseSmilePoints>;
  fitted: Array<GetBuyerVaultMarketOptionAnalyticResponseSmileFitted>;
  byStrike: Array<GetBuyerVaultMarketOptionAnalyticResponseSmileByStrike>;
}

export function GetBuyerVaultMarketOptionAnalyticResponseSmileFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseSmile {
  return GetBuyerVaultMarketOptionAnalyticResponseSmileFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseSmileFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseSmile {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'expiry': json['expiry'],
    'points': ((json['points'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSmilePointsFromJSON)),
    'fitted': ((json['fitted'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSON)),
    'byStrike': ((json['byStrike'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSmileByStrikeFromJSON)),
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseSmileToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseSmile | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'expiry': value.expiry,
    'points': ((value.points as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSmilePointsToJSON)),
    'fitted': ((value.fitted as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSmileFittedToJSON)),
    'byStrike': ((value.byStrike as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseSmileByStrikeToJSON)),
  };
}

