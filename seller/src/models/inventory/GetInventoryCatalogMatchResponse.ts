import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryCatalogMatchResponseSuggestions,
  GetInventoryCatalogMatchResponseSuggestionsFromJSON,
  GetInventoryCatalogMatchResponseSuggestionsFromJSONTyped,
  GetInventoryCatalogMatchResponseSuggestionsToJSON,
} from './GetInventoryCatalogMatchResponseSuggestions.ts';

export interface GetInventoryCatalogMatchResponse {
  inventoryItemId?: string;
  boundMarketSkuId?: string | null;
  bound?: { [key: string]: object; } | null;
  suggestions?: Array<GetInventoryCatalogMatchResponseSuggestions>;
}

export function GetInventoryCatalogMatchResponseFromJSON(json: any): GetInventoryCatalogMatchResponse {
  return GetInventoryCatalogMatchResponseFromJSONTyped(json, false);
}

export function GetInventoryCatalogMatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryCatalogMatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'boundMarketSkuId': !exists(json, 'boundMarketSkuId') ? undefined : json['boundMarketSkuId'],
    'bound': !exists(json, 'bound') ? undefined : json['bound'],
    'suggestions': !exists(json, 'suggestions') ? undefined : ((json['suggestions'] as Array<any>).map(GetInventoryCatalogMatchResponseSuggestionsFromJSON)),
  };
}

export function GetInventoryCatalogMatchResponseToJSON(value?: GetInventoryCatalogMatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'boundMarketSkuId': value.boundMarketSkuId,
    'bound': value.bound,
    'suggestions': value.suggestions === undefined ? undefined : ((value.suggestions as Array<any>).map(GetInventoryCatalogMatchResponseSuggestionsToJSON)),
  };
}

