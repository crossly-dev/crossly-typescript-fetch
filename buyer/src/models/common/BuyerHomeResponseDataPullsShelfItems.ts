import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataPullsShelfItems {
  kind: BuyerHomeResponseDataPullsShelfItemsKindEnum;
  title: string;
  imageUrl?: string | null;
  at: string;
  from?: string | null;
}

export enum BuyerHomeResponseDataPullsShelfItemsKindEnum {
  Lot = 'lot',
  Hit = 'hit'
}

export function BuyerHomeResponseDataPullsShelfItemsFromJSON(json: any): BuyerHomeResponseDataPullsShelfItems {
  return BuyerHomeResponseDataPullsShelfItemsFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataPullsShelfItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataPullsShelfItems {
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

export function BuyerHomeResponseDataPullsShelfItemsToJSON(value?: BuyerHomeResponseDataPullsShelfItems | null): any {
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

