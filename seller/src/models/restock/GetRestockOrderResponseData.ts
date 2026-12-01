import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRestockOrderReceiveResponseDataReceipt,
  CreateRestockOrderReceiveResponseDataReceiptFromJSON,
  CreateRestockOrderReceiveResponseDataReceiptFromJSONTyped,
  CreateRestockOrderReceiveResponseDataReceiptToJSON,
} from './CreateRestockOrderReceiveResponseDataReceipt.ts';
import {
  GetRestockOrderResponseDataLines,
  GetRestockOrderResponseDataLinesFromJSON,
  GetRestockOrderResponseDataLinesFromJSONTyped,
  GetRestockOrderResponseDataLinesToJSON,
} from './GetRestockOrderResponseDataLines.ts';
import {
  ListRestockOrdersItem,
  ListRestockOrdersItemFromJSON,
  ListRestockOrdersItemFromJSONTyped,
  ListRestockOrdersItemToJSON,
} from './ListRestockOrdersItem.ts';

export interface GetRestockOrderResponseData {
  order: ListRestockOrdersItem;
  lines: Array<GetRestockOrderResponseDataLines>;
  receipts: Array<CreateRestockOrderReceiveResponseDataReceipt>;
}

export function GetRestockOrderResponseDataFromJSON(json: any): GetRestockOrderResponseData {
  return GetRestockOrderResponseDataFromJSONTyped(json, false);
}

export function GetRestockOrderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRestockOrderResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'order': ListRestockOrdersItemFromJSON(json['order']),
    'lines': ((json['lines'] as Array<any>).map(GetRestockOrderResponseDataLinesFromJSON)),
    'receipts': ((json['receipts'] as Array<any>).map(CreateRestockOrderReceiveResponseDataReceiptFromJSON)),
  };
}

export function GetRestockOrderResponseDataToJSON(value?: GetRestockOrderResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'order': ListRestockOrdersItemToJSON(value.order),
    'lines': ((value.lines as Array<any>).map(GetRestockOrderResponseDataLinesToJSON)),
    'receipts': ((value.receipts as Array<any>).map(CreateRestockOrderReceiveResponseDataReceiptToJSON)),
  };
}

