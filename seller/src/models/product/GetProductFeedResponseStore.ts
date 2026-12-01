import { exists, mapValues } from '../../runtime.ts';
export interface GetProductFeedResponseStore {
  id?: string | null;
  name?: string | null;
  isDefault: boolean;
  domain?: string | null;
  url: string;
}

export function GetProductFeedResponseStoreFromJSON(json: any): GetProductFeedResponseStore {
  return GetProductFeedResponseStoreFromJSONTyped(json, false);
}

export function GetProductFeedResponseStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedResponseStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'isDefault': json['isDefault'],
    'domain': !exists(json, 'domain') ? undefined : json['domain'],
    'url': json['url'],
  };
}

export function GetProductFeedResponseStoreToJSON(value?: GetProductFeedResponseStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'isDefault': value.isDefault,
    'domain': value.domain,
    'url': value.url,
  };
}

