import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerPacksItemChase {
  title?: string | null;
  imageUrl?: string | null;
  valueCents: number;
  tierId: string;
}

export function ListBuyerPacksItemChaseFromJSON(json: any): ListBuyerPacksItemChase {
  return ListBuyerPacksItemChaseFromJSONTyped(json, false);
}

export function ListBuyerPacksItemChaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPacksItemChase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'valueCents': json['valueCents'],
    'tierId': json['tierId'],
  };
}

export function ListBuyerPacksItemChaseToJSON(value?: ListBuyerPacksItemChase | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'imageUrl': value.imageUrl,
    'valueCents': value.valueCents,
    'tierId': value.tierId,
  };
}

