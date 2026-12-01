import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionMarketTradeResponseItems,
  GetVaultMarketPredictionMarketTradeResponseItemsFromJSON,
  GetVaultMarketPredictionMarketTradeResponseItemsFromJSONTyped,
  GetVaultMarketPredictionMarketTradeResponseItemsToJSON,
} from './GetVaultMarketPredictionMarketTradeResponseItems.ts';

export interface GetVaultMarketPredictionMarketTradeResponse {
  items: Array<GetVaultMarketPredictionMarketTradeResponseItems>;
  nextBefore?: number | null;
}

export function GetVaultMarketPredictionMarketTradeResponseFromJSON(json: any): GetVaultMarketPredictionMarketTradeResponse {
  return GetVaultMarketPredictionMarketTradeResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionMarketTradeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketTradeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetVaultMarketPredictionMarketTradeResponseItemsFromJSON)),
    'nextBefore': !exists(json, 'nextBefore') ? undefined : json['nextBefore'],
  };
}

export function GetVaultMarketPredictionMarketTradeResponseToJSON(value?: GetVaultMarketPredictionMarketTradeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetVaultMarketPredictionMarketTradeResponseItemsToJSON)),
    'nextBefore': value.nextBefore,
  };
}

