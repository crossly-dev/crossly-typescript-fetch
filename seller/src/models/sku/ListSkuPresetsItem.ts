import { exists, mapValues } from '../../runtime.ts';
export interface ListSkuPresetsItem {
  id: string;
  name: string;
  template: string;
  isDefault: boolean;
  storefrontId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export function ListSkuPresetsItemFromJSON(json: any): ListSkuPresetsItem {
  return ListSkuPresetsItemFromJSONTyped(json, false);
}

export function ListSkuPresetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSkuPresetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'template': json['template'],
    'isDefault': json['isDefault'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListSkuPresetsItemToJSON(value?: ListSkuPresetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'template': value.template,
    'isDefault': value.isDefault,
    'storefrontId': value.storefrontId,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

