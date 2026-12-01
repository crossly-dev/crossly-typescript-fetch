import { exists, mapValues } from '../../runtime.ts';
export interface CreateConnectionStoreDetachResponseData {
  removed: boolean;
  remaining: number;
}

export function CreateConnectionStoreDetachResponseDataFromJSON(json: any): CreateConnectionStoreDetachResponseData {
  return CreateConnectionStoreDetachResponseDataFromJSONTyped(json, false);
}

export function CreateConnectionStoreDetachResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreDetachResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'removed': json['removed'],
    'remaining': json['remaining'],
  };
}

export function CreateConnectionStoreDetachResponseDataToJSON(value?: CreateConnectionStoreDetachResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'removed': value.removed,
    'remaining': value.remaining,
  };
}

