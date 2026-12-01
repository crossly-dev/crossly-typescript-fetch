import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponseGiftShelfItems,
  GetHomeResponseGiftShelfItemsFromJSON,
  GetHomeResponseGiftShelfItemsFromJSONTyped,
  GetHomeResponseGiftShelfItemsToJSON,
} from './GetHomeResponseGiftShelfItems.ts';

/**
 * The owner's registry pieces on their gift shelf, when one stands here (gift-shelf.ts).
 */
export interface GetHomeResponseGiftShelf {
  token: string;
  kind: string;
  items: Array<GetHomeResponseGiftShelfItems>;
}

export function GetHomeResponseGiftShelfFromJSON(json: any): GetHomeResponseGiftShelf {
  return GetHomeResponseGiftShelfFromJSONTyped(json, false);
}

export function GetHomeResponseGiftShelfFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseGiftShelf {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': json['token'],
    'kind': json['kind'],
    'items': ((json['items'] as Array<any>).map(GetHomeResponseGiftShelfItemsFromJSON)),
  };
}

export function GetHomeResponseGiftShelfToJSON(value?: GetHomeResponseGiftShelf | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': value.token,
    'kind': value.kind,
    'items': ((value.items as Array<any>).map(GetHomeResponseGiftShelfItemsToJSON)),
  };
}

