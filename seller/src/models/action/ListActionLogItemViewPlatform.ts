import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemViewPlatform {
  id: string;
  name: string;
  account?: string | null;
}

export function ListActionLogItemViewPlatformFromJSON(json: any): ListActionLogItemViewPlatform {
  return ListActionLogItemViewPlatformFromJSONTyped(json, false);
}

export function ListActionLogItemViewPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewPlatform {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'account': !exists(json, 'account') ? undefined : json['account'],
  };
}

export function ListActionLogItemViewPlatformToJSON(value?: ListActionLogItemViewPlatform | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'account': value.account,
  };
}

