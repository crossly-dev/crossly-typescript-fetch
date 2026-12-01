import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryCatalogMatchRefreshResponseRun {
  outcome?: string;
  boundSkuId?: string | null;
  proposed?: number;
}

export function CreateInventoryCatalogMatchRefreshResponseRunFromJSON(json: any): CreateInventoryCatalogMatchRefreshResponseRun {
  return CreateInventoryCatalogMatchRefreshResponseRunFromJSONTyped(json, false);
}

export function CreateInventoryCatalogMatchRefreshResponseRunFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCatalogMatchRefreshResponseRun {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcome': !exists(json, 'outcome') ? undefined : json['outcome'],
    'boundSkuId': !exists(json, 'boundSkuId') ? undefined : json['boundSkuId'],
    'proposed': !exists(json, 'proposed') ? undefined : json['proposed'],
  };
}

export function CreateInventoryCatalogMatchRefreshResponseRunToJSON(value?: CreateInventoryCatalogMatchRefreshResponseRun | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcome': value.outcome,
    'boundSkuId': value.boundSkuId,
    'proposed': value.proposed,
  };
}

