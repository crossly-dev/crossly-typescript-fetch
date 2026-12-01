import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPlaceBundlesItem {
  name?: string | null;
  minItems: number;
  percent: number;
  itemIds?: Array<string> | null;
}

export function ListWorldPlaceBundlesItemFromJSON(json: any): ListWorldPlaceBundlesItem {
  return ListWorldPlaceBundlesItemFromJSONTyped(json, false);
}

export function ListWorldPlaceBundlesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceBundlesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'minItems': json['minItems'],
    'percent': json['percent'],
    'itemIds': !exists(json, 'itemIds') ? undefined : json['itemIds'],
  };
}

export function ListWorldPlaceBundlesItemToJSON(value?: ListWorldPlaceBundlesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'minItems': value.minItems,
    'percent': value.percent,
    'itemIds': value.itemIds,
  };
}

