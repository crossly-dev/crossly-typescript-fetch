import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponsePullsShelfItems,
  GetHomeResponsePullsShelfItemsFromJSON,
  GetHomeResponsePullsShelfItemsFromJSONTyped,
  GetHomeResponsePullsShelfItemsToJSON,
} from './GetHomeResponsePullsShelfItems.ts';

/**
 * The owner's newest pulls (won lots, break hits) on their pulls shelf, when one stands here (pulls-shelf.ts).
 */
export interface GetHomeResponsePullsShelf {
  items: Array<GetHomeResponsePullsShelfItems>;
}

export function GetHomeResponsePullsShelfFromJSON(json: any): GetHomeResponsePullsShelf {
  return GetHomeResponsePullsShelfFromJSONTyped(json, false);
}

export function GetHomeResponsePullsShelfFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponsePullsShelf {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(GetHomeResponsePullsShelfItemsFromJSON)),
  };
}

export function GetHomeResponsePullsShelfToJSON(value?: GetHomeResponsePullsShelf | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(GetHomeResponsePullsShelfItemsToJSON)),
  };
}

