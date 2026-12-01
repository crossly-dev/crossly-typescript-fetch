import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerWholesaleOrderSheetResponseDataLines,
  BuyerWholesaleOrderSheetResponseDataLinesFromJSON,
  BuyerWholesaleOrderSheetResponseDataLinesFromJSONTyped,
  BuyerWholesaleOrderSheetResponseDataLinesToJSON,
} from '../common/BuyerWholesaleOrderSheetResponseDataLines.ts';

export interface GetBuyerWholesaleReorderResponseData {
  purchaseId: string;
  sellerUserId: string;
  sellerName?: string | null;
  lines: Array<BuyerWholesaleOrderSheetResponseDataLines>;
  subtotalCents: number;
}

export function GetBuyerWholesaleReorderResponseDataFromJSON(json: any): GetBuyerWholesaleReorderResponseData {
  return GetBuyerWholesaleReorderResponseDataFromJSONTyped(json, false);
}

export function GetBuyerWholesaleReorderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleReorderResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purchaseId': json['purchaseId'],
    'sellerUserId': json['sellerUserId'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
    'lines': ((json['lines'] as Array<any>).map(BuyerWholesaleOrderSheetResponseDataLinesFromJSON)),
    'subtotalCents': json['subtotalCents'],
  };
}

export function GetBuyerWholesaleReorderResponseDataToJSON(value?: GetBuyerWholesaleReorderResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purchaseId': value.purchaseId,
    'sellerUserId': value.sellerUserId,
    'sellerName': value.sellerName,
    'lines': ((value.lines as Array<any>).map(BuyerWholesaleOrderSheetResponseDataLinesToJSON)),
    'subtotalCents': value.subtotalCents,
  };
}

