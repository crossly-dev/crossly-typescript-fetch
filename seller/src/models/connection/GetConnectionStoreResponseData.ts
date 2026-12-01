import { exists, mapValues } from '../../runtime.ts';
import {
  GetConnectionStoreResponseDataAttachments,
  GetConnectionStoreResponseDataAttachmentsFromJSON,
  GetConnectionStoreResponseDataAttachmentsFromJSONTyped,
  GetConnectionStoreResponseDataAttachmentsToJSON,
} from './GetConnectionStoreResponseDataAttachments.ts';
import {
  GetConnectionStoreResponseDataStores,
  GetConnectionStoreResponseDataStoresFromJSON,
  GetConnectionStoreResponseDataStoresFromJSONTyped,
  GetConnectionStoreResponseDataStoresToJSON,
} from './GetConnectionStoreResponseDataStores.ts';

export interface GetConnectionStoreResponseData {
  stores: Array<GetConnectionStoreResponseDataStores>;
  attachments: Array<GetConnectionStoreResponseDataAttachments>;
}

export function GetConnectionStoreResponseDataFromJSON(json: any): GetConnectionStoreResponseData {
  return GetConnectionStoreResponseDataFromJSONTyped(json, false);
}

export function GetConnectionStoreResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionStoreResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'stores': ((json['stores'] as Array<any>).map(GetConnectionStoreResponseDataStoresFromJSON)),
    'attachments': ((json['attachments'] as Array<any>).map(GetConnectionStoreResponseDataAttachmentsFromJSON)),
  };
}

export function GetConnectionStoreResponseDataToJSON(value?: GetConnectionStoreResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'stores': ((value.stores as Array<any>).map(GetConnectionStoreResponseDataStoresToJSON)),
    'attachments': ((value.attachments as Array<any>).map(GetConnectionStoreResponseDataAttachmentsToJSON)),
  };
}

