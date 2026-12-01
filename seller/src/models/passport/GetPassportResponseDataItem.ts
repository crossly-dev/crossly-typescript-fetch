import { exists, mapValues } from '../../runtime.ts';
export interface GetPassportResponseDataItem {
  id?: string | null;
  title?: string | null;
  imageUrl?: string | null;
  condition?: string | null;
}

export function GetPassportResponseDataItemFromJSON(json: any): GetPassportResponseDataItem {
  return GetPassportResponseDataItemFromJSONTyped(json, false);
}

export function GetPassportResponseDataItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportResponseDataItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
  };
}

export function GetPassportResponseDataItemToJSON(value?: GetPassportResponseDataItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'condition': value.condition,
  };
}

