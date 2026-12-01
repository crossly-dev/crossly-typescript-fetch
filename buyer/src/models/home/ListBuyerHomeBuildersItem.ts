import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerHomeBuildersItem {
  userId: string;
  name: string;
  /**
   * False once the friendship ended: listed so the owner sees it, but powerless.
   */
  friends: boolean;
}

export function ListBuyerHomeBuildersItemFromJSON(json: any): ListBuyerHomeBuildersItem {
  return ListBuyerHomeBuildersItemFromJSONTyped(json, false);
}

export function ListBuyerHomeBuildersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHomeBuildersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'friends': json['friends'],
  };
}

export function ListBuyerHomeBuildersItemToJSON(value?: ListBuyerHomeBuildersItem | null): any {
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

