import { exists, mapValues } from '../../runtime.ts';
export interface CreateCatalogMatchConfirmResponse {
  ok?: boolean;
  inventoryItemId?: string;
  marketSkuId?: string;
}

export function CreateCatalogMatchConfirmResponseFromJSON(json: any): CreateCatalogMatchConfirmResponse {
  return CreateCatalogMatchConfirmResponseFromJSONTyped(json, false);
}

export function CreateCatalogMatchConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCatalogMatchConfirmResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': !exists(json, 'ok') ? undefined : json['ok'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'marketSkuId': !exists(json, 'marketSkuId') ? undefined : json['marketSkuId'],
  };
}

export function CreateCatalogMatchConfirmResponseToJSON(value?: CreateCatalogMatchConfirmResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'inventoryItemId': value.inventoryItemId,
    'marketSkuId': value.marketSkuId,
  };
}

