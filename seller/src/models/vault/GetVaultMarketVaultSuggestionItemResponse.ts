import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketVaultSuggestionItemResponseSuggestion,
  GetVaultMarketVaultSuggestionItemResponseSuggestionFromJSON,
  GetVaultMarketVaultSuggestionItemResponseSuggestionFromJSONTyped,
  GetVaultMarketVaultSuggestionItemResponseSuggestionToJSON,
} from './GetVaultMarketVaultSuggestionItemResponseSuggestion.ts';

export interface GetVaultMarketVaultSuggestionItemResponse {
  inventoryItemId: string;
  status: GetVaultMarketVaultSuggestionItemResponseStatusEnum;
  /**
   * Plain words: why it is or is not suggested.
   */
  message: string;
  suggestion?: GetVaultMarketVaultSuggestionItemResponseSuggestion | null;
}

export enum GetVaultMarketVaultSuggestionItemResponseStatusEnum {
  NotFound = 'not_found',
  Suggested = 'suggested',
  InVault = 'in_vault',
  NoStock = 'no_stock',
  NotMatched = 'not_matched',
  NoMarket = 'no_market'
}

export function GetVaultMarketVaultSuggestionItemResponseFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponse {
  return GetVaultMarketVaultSuggestionItemResponseFromJSONTyped(json, false);
}

export function GetVaultMarketVaultSuggestionItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'status': json['status'],
    'message': json['message'],
    'suggestion': !exists(json, 'suggestion') ? undefined : GetVaultMarketVaultSuggestionItemResponseSuggestionFromJSON(json['suggestion']),
  };
}

export function GetVaultMarketVaultSuggestionItemResponseToJSON(value?: GetVaultMarketVaultSuggestionItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'status': value.status,
    'message': value.message,
    'suggestion': GetVaultMarketVaultSuggestionItemResponseSuggestionToJSON(value.suggestion),
  };
}

