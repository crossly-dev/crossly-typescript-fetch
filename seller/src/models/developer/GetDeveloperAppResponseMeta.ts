import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppResponseMetaStores,
  GetDeveloperAppResponseMetaStoresFromJSON,
  GetDeveloperAppResponseMetaStoresFromJSONTyped,
  GetDeveloperAppResponseMetaStoresToJSON,
} from './GetDeveloperAppResponseMetaStores.ts';

export interface GetDeveloperAppResponseMeta {
  stores: Array<GetDeveloperAppResponseMetaStores>;
}

export function GetDeveloperAppResponseMetaFromJSON(json: any): GetDeveloperAppResponseMeta {
  return GetDeveloperAppResponseMetaFromJSONTyped(json, false);
}

export function GetDeveloperAppResponseMetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppResponseMeta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stores': ((json['stores'] as Array<any>).map(GetDeveloperAppResponseMetaStoresFromJSON)),
  };
}

export function GetDeveloperAppResponseMetaToJSON(value?: GetDeveloperAppResponseMeta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stores': ((value.stores as Array<any>).map(GetDeveloperAppResponseMetaStoresToJSON)),
  };
}

