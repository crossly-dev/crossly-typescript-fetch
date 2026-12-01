import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldDmsItemLast,
  ListWorldDmsItemLastFromJSON,
  ListWorldDmsItemLastFromJSONTyped,
  ListWorldDmsItemLastToJSON,
} from './ListWorldDmsItemLast.ts';

export interface ListWorldDmsItem {
  userId: string;
  name: string;
  last?: ListWorldDmsItemLast | null;
  unread: number;
}

export function ListWorldDmsItemFromJSON(json: any): ListWorldDmsItem {
  return ListWorldDmsItemFromJSONTyped(json, false);
}

export function ListWorldDmsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDmsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'last': !exists(json, 'last') ? undefined : ListWorldDmsItemLastFromJSON(json['last']),
    'unread': json['unread'],
  };
}

export function ListWorldDmsItemToJSON(value?: ListWorldDmsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'last': ListWorldDmsItemLastToJSON(value.last),
    'unread': value.unread,
  };
}

