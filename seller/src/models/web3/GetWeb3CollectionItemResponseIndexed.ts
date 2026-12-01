import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionItemResponseIndexed {
  status: GetWeb3CollectionItemResponseIndexedStatusEnum;
  count: number;
}

export enum GetWeb3CollectionItemResponseIndexedStatusEnum {
  None = 'none',
  Running = 'running',
  Done = 'done'
}

export function GetWeb3CollectionItemResponseIndexedFromJSON(json: any): GetWeb3CollectionItemResponseIndexed {
  return GetWeb3CollectionItemResponseIndexedFromJSONTyped(json, false);
}

export function GetWeb3CollectionItemResponseIndexedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionItemResponseIndexed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'count': json['count'],
  };
}

export function GetWeb3CollectionItemResponseIndexedToJSON(value?: GetWeb3CollectionItemResponseIndexed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'count': value.count,
  };
}

