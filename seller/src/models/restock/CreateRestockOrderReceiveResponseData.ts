import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRestockOrderReceiveResponseDataItems,
  CreateRestockOrderReceiveResponseDataItemsFromJSON,
  CreateRestockOrderReceiveResponseDataItemsFromJSONTyped,
  CreateRestockOrderReceiveResponseDataItemsToJSON,
} from './CreateRestockOrderReceiveResponseDataItems.ts';
import {
  CreateRestockOrderReceiveResponseDataReceipt,
  CreateRestockOrderReceiveResponseDataReceiptFromJSON,
  CreateRestockOrderReceiveResponseDataReceiptFromJSONTyped,
  CreateRestockOrderReceiveResponseDataReceiptToJSON,
} from './CreateRestockOrderReceiveResponseDataReceipt.ts';
import {
  ListRestockOrdersItem,
  ListRestockOrdersItemFromJSON,
  ListRestockOrdersItemFromJSONTyped,
  ListRestockOrdersItemToJSON,
} from './ListRestockOrdersItem.ts';

export interface CreateRestockOrderReceiveResponseData {
  order: ListRestockOrdersItem;
  receipt: CreateRestockOrderReceiveResponseDataReceipt;
  /**
   * Each item that came in: its new Available and unit cost.
   */
  items: Array<CreateRestockOrderReceiveResponseDataItems>;
  /**
   * The receipt's Inventory purchases expense was recorded in Books.
   */
  booksPosted: boolean;
}

export function CreateRestockOrderReceiveResponseDataFromJSON(json: any): CreateRestockOrderReceiveResponseData {
  return CreateRestockOrderReceiveResponseDataFromJSONTyped(json, false);
}

export function CreateRestockOrderReceiveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': ListRestockOrdersItemFromJSON(json['order']),
    'receipt': CreateRestockOrderReceiveResponseDataReceiptFromJSON(json['receipt']),
    'items': ((json['items'] as Array<any>).map(CreateRestockOrderReceiveResponseDataItemsFromJSON)),
    'booksPosted': json['booksPosted'],
  };
}

export function CreateRestockOrderReceiveResponseDataToJSON(value?: CreateRestockOrderReceiveResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': ListRestockOrdersItemToJSON(value.order),
    'receipt': CreateRestockOrderReceiveResponseDataReceiptToJSON(value.receipt),
    'items': ((value.items as Array<any>).map(CreateRestockOrderReceiveResponseDataItemsToJSON)),
    'booksPosted': value.booksPosted,
  };
}

