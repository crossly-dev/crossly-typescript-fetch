import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3PhygitalResponsePhygitalItem {
  id: string;
  title?: string | null;
  imageUrl?: string | null;
}

export function CreateWeb3PhygitalResponsePhygitalItemFromJSON(json: any): CreateWeb3PhygitalResponsePhygitalItem {
  return CreateWeb3PhygitalResponsePhygitalItemFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalResponsePhygitalItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalResponsePhygitalItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function CreateWeb3PhygitalResponsePhygitalItemToJSON(value?: CreateWeb3PhygitalResponsePhygitalItem | null): any {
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
  };
}

