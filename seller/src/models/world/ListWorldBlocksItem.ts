import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldBlocksItem {
  id: string;
  label: string;
  createdAt: string;
}

export function ListWorldBlocksItemFromJSON(json: any): ListWorldBlocksItem {
  return ListWorldBlocksItemFromJSONTyped(json, false);
}

export function ListWorldBlocksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldBlocksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorldBlocksItemToJSON(value?: ListWorldBlocksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'createdAt': value.createdAt,
  };
}

