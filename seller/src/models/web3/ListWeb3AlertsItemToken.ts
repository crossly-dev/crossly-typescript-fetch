import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3AlertsItemToken {
  name?: string | null;
  imageUrl?: string | null;
}

export function ListWeb3AlertsItemTokenFromJSON(json: any): ListWeb3AlertsItemToken {
  return ListWeb3AlertsItemTokenFromJSONTyped(json, false);
}

export function ListWeb3AlertsItemTokenFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3AlertsItemToken {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function ListWeb3AlertsItemTokenToJSON(value?: ListWeb3AlertsItemToken | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'imageUrl': value.imageUrl,
  };
}

