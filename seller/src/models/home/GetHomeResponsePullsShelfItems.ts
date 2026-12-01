import { exists, mapValues } from '../../runtime.ts';
export interface GetHomeResponsePullsShelfItems {
  kind: GetHomeResponsePullsShelfItemsKindEnum;
  title: string;
  imageUrl?: string | null;
  at: string;
  from?: string | null;
}

export enum GetHomeResponsePullsShelfItemsKindEnum {
  Lot = 'lot',
  Hit = 'hit'
}

export function GetHomeResponsePullsShelfItemsFromJSON(json: any): GetHomeResponsePullsShelfItems {
  return GetHomeResponsePullsShelfItemsFromJSONTyped(json, false);
}

export function GetHomeResponsePullsShelfItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponsePullsShelfItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'at': json['at'],
    'from': !exists(json, 'from') ? undefined : json['from'],
  };
}

export function GetHomeResponsePullsShelfItemsToJSON(value?: GetHomeResponsePullsShelfItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'at': value.at,
    'from': value.from,
  };
}

