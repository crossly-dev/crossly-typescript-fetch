import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoreSettingCopyResponseStores,
  CreateStoreSettingCopyResponseStoresFromJSON,
  CreateStoreSettingCopyResponseStoresFromJSONTyped,
  CreateStoreSettingCopyResponseStoresToJSON,
} from './CreateStoreSettingCopyResponseStores.ts';

export interface CreateStoreSettingCopyResponse {
  mode: CreateStoreSettingCopyResponseModeEnum;
  fromStorefrontId: string;
  stores: Array<CreateStoreSettingCopyResponseStores>;
}

export enum CreateStoreSettingCopyResponseModeEnum {
  Replace = 'replace',
  Merge = 'merge'
}

export function CreateStoreSettingCopyResponseFromJSON(json: any): CreateStoreSettingCopyResponse {
  return CreateStoreSettingCopyResponseFromJSONTyped(json, false);
}

export function CreateStoreSettingCopyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingCopyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'fromStorefrontId': json['fromStorefrontId'],
    'stores': ((json['stores'] as Array<any>).map(CreateStoreSettingCopyResponseStoresFromJSON)),
  };
}

export function CreateStoreSettingCopyResponseToJSON(value?: CreateStoreSettingCopyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'fromStorefrontId': value.fromStorefrontId,
    'stores': ((value.stores as Array<any>).map(CreateStoreSettingCopyResponseStoresToJSON)),
  };
}

