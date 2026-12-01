import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerHomeResponseDataPullsShelfItems,
  BuyerHomeResponseDataPullsShelfItemsFromJSON,
  BuyerHomeResponseDataPullsShelfItemsFromJSONTyped,
  BuyerHomeResponseDataPullsShelfItemsToJSON,
} from './BuyerHomeResponseDataPullsShelfItems.ts';

/**
 * The owner's newest pulls (won lots, break hits) on their pulls shelf, when one stands here (pulls-shelf.ts).
 */
export interface BuyerHomeResponseDataPullsShelf {
  items: Array<BuyerHomeResponseDataPullsShelfItems>;
}

export function BuyerHomeResponseDataPullsShelfFromJSON(json: any): BuyerHomeResponseDataPullsShelf {
  return BuyerHomeResponseDataPullsShelfFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataPullsShelfFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataPullsShelf {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(BuyerHomeResponseDataPullsShelfItemsFromJSON)),
  };
}

export function BuyerHomeResponseDataPullsShelfToJSON(value?: BuyerHomeResponseDataPullsShelf | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(BuyerHomeResponseDataPullsShelfItemsToJSON)),
  };
}

