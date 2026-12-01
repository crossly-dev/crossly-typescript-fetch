import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldSpaceRequestsItem {
  userId: string;
  name?: string | null;
  at: Date;
}

export function ListWorldSpaceRequestsItemFromJSON(json: any): ListWorldSpaceRequestsItem {
  return ListWorldSpaceRequestsItemFromJSONTyped(json, false);
}

export function ListWorldSpaceRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldSpaceRequestsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'at': (new Date(json['at'])),
  };
}

export function ListWorldSpaceRequestsItemToJSON(value?: ListWorldSpaceRequestsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'at': (value.at.toISOString()),
  };
}

