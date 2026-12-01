import { exists, mapValues } from '../../runtime.ts';
export interface ListCustomFieldsItem {
  id: string;
  key: string;
  label: string;
  type: ListCustomFieldsItemTypeEnum;
  options: Array<string>;
  showInGrid: boolean;
  position: number;
  storefrontId: string;
  createdAt: string;
  updatedAt: string;
}

export enum ListCustomFieldsItemTypeEnum {
  Number = 'number',
  Date = 'date',
  Select = 'select',
  Text = 'text'
}

export function ListCustomFieldsItemFromJSON(json: any): ListCustomFieldsItem {
  return ListCustomFieldsItemFromJSONTyped(json, false);
}

export function ListCustomFieldsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCustomFieldsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'key': json['key'],
    'label': json['label'],
    'type': json['type'],
    'options': json['options'],
    'showInGrid': json['showInGrid'],
    'position': json['position'],
    'storefrontId': json['storefrontId'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListCustomFieldsItemToJSON(value?: ListCustomFieldsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'key': value.key,
    'label': value.label,
    'type': value.type,
    'options': value.options,
    'showInGrid': value.showInGrid,
    'position': value.position,
    'storefrontId': value.storefrontId,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

