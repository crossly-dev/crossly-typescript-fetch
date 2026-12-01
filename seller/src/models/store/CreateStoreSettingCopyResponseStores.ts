import { exists, mapValues } from '../../runtime.ts';
export interface CreateStoreSettingCopyResponseStores {
  storefrontId: string;
  storeName: string;
  families: Array<{ [key: string]: any; }>;
}

export function CreateStoreSettingCopyResponseStoresFromJSON(json: any): CreateStoreSettingCopyResponseStores {
  return CreateStoreSettingCopyResponseStoresFromJSONTyped(json, false);
}

export function CreateStoreSettingCopyResponseStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingCopyResponseStores {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': json['storefrontId'],
    'storeName': json['storeName'],
    'families': json['families'],
  };
}

export function CreateStoreSettingCopyResponseStoresToJSON(value?: CreateStoreSettingCopyResponseStores | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'storeName': value.storeName,
    'families': value.families,
  };
}

