import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionResponseUnderlyings,
  GetVaultMarketPredictionResponseUnderlyingsFromJSON,
  GetVaultMarketPredictionResponseUnderlyingsFromJSONTyped,
  GetVaultMarketPredictionResponseUnderlyingsToJSON,
} from './GetVaultMarketPredictionResponseUnderlyings.ts';
import {
  GetVaultMarketPredictionVenueResponse,
  GetVaultMarketPredictionVenueResponseFromJSON,
  GetVaultMarketPredictionVenueResponseFromJSONTyped,
  GetVaultMarketPredictionVenueResponseToJSON,
} from './GetVaultMarketPredictionVenueResponse.ts';
import {
  ListVaultMarketPredictionMarketsItem,
  ListVaultMarketPredictionMarketsItemFromJSON,
  ListVaultMarketPredictionMarketsItemFromJSONTyped,
  ListVaultMarketPredictionMarketsItemToJSON,
} from './ListVaultMarketPredictionMarketsItem.ts';

export interface GetVaultMarketPredictionResponse {
  venue: GetVaultMarketPredictionVenueResponse;
  busiest: Array<ListVaultMarketPredictionMarketsItem>;
  expiringSoon: Array<ListVaultMarketPredictionMarketsItem>;
  underlyings: Array<GetVaultMarketPredictionResponseUnderlyings>;
  myOpenPositions: number;
  riskLine: string;
  practiceLabel: string;
}

export function GetVaultMarketPredictionResponseFromJSON(json: any): GetVaultMarketPredictionResponse {
  return GetVaultMarketPredictionResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venue': GetVaultMarketPredictionVenueResponseFromJSON(json['venue']),
    'busiest': ((json['busiest'] as Array<any>).map(ListVaultMarketPredictionMarketsItemFromJSON)),
    'expiringSoon': ((json['expiringSoon'] as Array<any>).map(ListVaultMarketPredictionMarketsItemFromJSON)),
    'underlyings': ((json['underlyings'] as Array<any>).map(GetVaultMarketPredictionResponseUnderlyingsFromJSON)),
    'myOpenPositions': json['myOpenPositions'],
    'riskLine': json['riskLine'],
    'practiceLabel': json['practiceLabel'],
  };
}

export function GetVaultMarketPredictionResponseToJSON(value?: GetVaultMarketPredictionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venue': GetVaultMarketPredictionVenueResponseToJSON(value.venue),
    'busiest': ((value.busiest as Array<any>).map(ListVaultMarketPredictionMarketsItemToJSON)),
    'expiringSoon': ((value.expiringSoon as Array<any>).map(ListVaultMarketPredictionMarketsItemToJSON)),
    'underlyings': ((value.underlyings as Array<any>).map(GetVaultMarketPredictionResponseUnderlyingsToJSON)),
    'myOpenPositions': value.myOpenPositions,
    'riskLine': value.riskLine,
    'practiceLabel': value.practiceLabel,
  };
}

