import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerHomeResponseDataGiftShelfItems,
  BuyerHomeResponseDataGiftShelfItemsFromJSON,
  BuyerHomeResponseDataGiftShelfItemsFromJSONTyped,
  BuyerHomeResponseDataGiftShelfItemsToJSON,
} from './BuyerHomeResponseDataGiftShelfItems.ts';

/**
 * The owner's registry pieces on their gift shelf, when one stands here (gift-shelf.ts).
 */
export interface BuyerHomeResponseDataGiftShelf {
  token: string;
  kind: string;
  items: Array<BuyerHomeResponseDataGiftShelfItems>;
}

export function BuyerHomeResponseDataGiftShelfFromJSON(json: any): BuyerHomeResponseDataGiftShelf {
  return BuyerHomeResponseDataGiftShelfFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataGiftShelfFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataGiftShelf {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'token': json['token'],
    'kind': json['kind'],
    'items': ((json['items'] as Array<any>).map(BuyerHomeResponseDataGiftShelfItemsFromJSON)),
  };
}

export function BuyerHomeResponseDataGiftShelfToJSON(value?: BuyerHomeResponseDataGiftShelf | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'token': value.token,
    'kind': value.kind,
    'items': ((value.items as Array<any>).map(BuyerHomeResponseDataGiftShelfItemsToJSON)),
  };
}

