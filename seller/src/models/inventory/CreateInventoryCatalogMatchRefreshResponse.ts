import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryCatalogMatchRefreshResponseRun,
  CreateInventoryCatalogMatchRefreshResponseRunFromJSON,
  CreateInventoryCatalogMatchRefreshResponseRunFromJSONTyped,
  CreateInventoryCatalogMatchRefreshResponseRunToJSON,
} from './CreateInventoryCatalogMatchRefreshResponseRun.ts';
import {
  GetInventoryCatalogMatchResponseSuggestions,
  GetInventoryCatalogMatchResponseSuggestionsFromJSON,
  GetInventoryCatalogMatchResponseSuggestionsFromJSONTyped,
  GetInventoryCatalogMatchResponseSuggestionsToJSON,
} from './GetInventoryCatalogMatchResponseSuggestions.ts';

export interface CreateInventoryCatalogMatchRefreshResponse {
  [key: string]: object | any;
  run?: CreateInventoryCatalogMatchRefreshResponseRun;
  boundMarketSkuId?: string | null;
  suggestions?: Array<GetInventoryCatalogMatchResponseSuggestions>;
}

export function CreateInventoryCatalogMatchRefreshResponseFromJSON(json: any): CreateInventoryCatalogMatchRefreshResponse {
  return CreateInventoryCatalogMatchRefreshResponseFromJSONTyped(json, false);
}

export function CreateInventoryCatalogMatchRefreshResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCatalogMatchRefreshResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
      ...json,
    'run': !exists(json, 'run') ? undefined : CreateInventoryCatalogMatchRefreshResponseRunFromJSON(json['run']),
    'boundMarketSkuId': !exists(json, 'boundMarketSkuId') ? undefined : json['boundMarketSkuId'],
    'suggestions': !exists(json, 'suggestions') ? undefined : ((json['suggestions'] as Array<any>).map(GetInventoryCatalogMatchResponseSuggestionsFromJSON)),
  };
}

export function CreateInventoryCatalogMatchRefreshResponseToJSON(value?: CreateInventoryCatalogMatchRefreshResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
      ...value,
    'run': CreateInventoryCatalogMatchRefreshResponseRunToJSON(value.run),
    'boundMarketSkuId': value.boundMarketSkuId,
    'suggestions': value.suggestions === undefined ? undefined : ((value.suggestions as Array<any>).map(GetInventoryCatalogMatchResponseSuggestionsToJSON)),
  };
}

