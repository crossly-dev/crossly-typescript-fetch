import { exists, mapValues } from '../../runtime.ts';
export interface ListHomeMineBuildersItem {
  userId: string;
  name: string;
  /**
   * False once the friendship ended: listed so the owner sees it, but powerless.
   */
  friends: boolean;
}

export function ListHomeMineBuildersItemFromJSON(json: any): ListHomeMineBuildersItem {
  return ListHomeMineBuildersItemFromJSONTyped(json, false);
}

export function ListHomeMineBuildersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHomeMineBuildersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'friends': json['friends'],
  };
}

export function ListHomeMineBuildersItemToJSON(value?: ListHomeMineBuildersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'friends': value.friends,
  };
}

