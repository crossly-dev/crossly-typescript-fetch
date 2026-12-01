import { exists, mapValues } from '../../runtime.ts';
import {
  GetCatalogLookupResponseData,
  GetCatalogLookupResponseDataFromJSON,
  GetCatalogLookupResponseDataFromJSONTyped,
  GetCatalogLookupResponseDataToJSON,
} from './GetCatalogLookupResponseData.ts';
import {
  GetCatalogLookupResponseMeta,
  GetCatalogLookupResponseMetaFromJSON,
  GetCatalogLookupResponseMetaFromJSONTyped,
  GetCatalogLookupResponseMetaToJSON,
} from './GetCatalogLookupResponseMeta.ts';

export interface GetCatalogLookupResponse {
  data: GetCatalogLookupResponseData;
  meta: GetCatalogLookupResponseMeta;
}

export function GetCatalogLookupResponseFromJSON(json: any): GetCatalogLookupResponse {
  return GetCatalogLookupResponseFromJSONTyped(json, false);
}

export function GetCatalogLookupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCatalogLookupResponseDataFromJSON(json['data']),
    'meta': GetCatalogLookupResponseMetaFromJSON(json['meta']),
  };
}

export function GetCatalogLookupResponseToJSON(value?: GetCatalogLookupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCatalogLookupResponseDataToJSON(value.data),
    'meta': GetCatalogLookupResponseMetaToJSON(value.meta),
  };
}

