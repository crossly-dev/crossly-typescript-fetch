import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerSizeMemoryPromptsItem {
  purchaseId: string;
  title: string;
  brand?: string | null;
  size?: string | null;
  imageUrl: string;
}

export function ListBuyerSizeMemoryPromptsItemFromJSON(json: any): ListBuyerSizeMemoryPromptsItem {
  return ListBuyerSizeMemoryPromptsItemFromJSONTyped(json, false);
}

export function ListBuyerSizeMemoryPromptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerSizeMemoryPromptsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purchaseId': json['purchaseId'],
    'title': json['title'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'imageUrl': json['imageUrl'],
  };
}

export function ListBuyerSizeMemoryPromptsItemToJSON(value?: ListBuyerSizeMemoryPromptsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purchaseId': value.purchaseId,
    'title': value.title,
    'brand': value.brand,
    'size': value.size,
    'imageUrl': value.imageUrl,
  };
}

