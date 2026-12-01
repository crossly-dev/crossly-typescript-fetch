import { exists, mapValues } from '../../runtime.ts';
/**
 * Or a new item, created when its first units are received.
 */
export interface CreateRestockOrderRequestLinesNewItem {
  title: string;
  sku?: string | null;
}

export function CreateRestockOrderRequestLinesNewItemFromJSON(json: any): CreateRestockOrderRequestLinesNewItem {
  return CreateRestockOrderRequestLinesNewItemFromJSONTyped(json, false);
}

export function CreateRestockOrderRequestLinesNewItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderRequestLinesNewItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
  };
}

export function CreateRestockOrderRequestLinesNewItemToJSON(value?: CreateRestockOrderRequestLinesNewItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'sku': value.sku,
  };
}

