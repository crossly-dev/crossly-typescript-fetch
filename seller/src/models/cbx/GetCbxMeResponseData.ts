import { exists, mapValues } from '../../runtime.ts';
import {
  GetCbxMeResponseDataScopesItem,
  GetCbxMeResponseDataScopesItemFromJSON,
  GetCbxMeResponseDataScopesItemFromJSONTyped,
  GetCbxMeResponseDataScopesItemToJSON,
} from './GetCbxMeResponseDataScopesItem.ts';
import {
  GetCbxMeResponseDataTerms,
  GetCbxMeResponseDataTermsFromJSON,
  GetCbxMeResponseDataTermsFromJSONTyped,
  GetCbxMeResponseDataTermsToJSON,
} from './GetCbxMeResponseDataTerms.ts';

export interface GetCbxMeResponseData {
  merchantId: string;
  slug?: string | null;
  name?: string | null;
  status?: string | null;
  scopes: Array<GetCbxMeResponseDataScopesItem>;
  terms: GetCbxMeResponseDataTerms;
}

export function GetCbxMeResponseDataFromJSON(json: any): GetCbxMeResponseData {
  return GetCbxMeResponseDataFromJSONTyped(json, false);
}

export function GetCbxMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxMeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'merchantId': json['merchantId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'scopes': ((json['scopes'] as Array<any>).map(GetCbxMeResponseDataScopesItemFromJSON)),
    'terms': GetCbxMeResponseDataTermsFromJSON(json['terms']),
  };
}

export function GetCbxMeResponseDataToJSON(value?: GetCbxMeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'merchantId': value.merchantId,
    'slug': value.slug,
    'name': value.name,
    'status': value.status,
    'scopes': ((value.scopes as Array<any>).map(GetCbxMeResponseDataScopesItemToJSON)),
    'terms': GetCbxMeResponseDataTermsToJSON(value.terms),
  };
}

