import { exists, mapValues } from '../../runtime.ts';
import {
  BuyerWholesaleOrderSheetResponseDataLines,
  BuyerWholesaleOrderSheetResponseDataLinesFromJSON,
  BuyerWholesaleOrderSheetResponseDataLinesFromJSONTyped,
  BuyerWholesaleOrderSheetResponseDataLinesToJSON,
} from './BuyerWholesaleOrderSheetResponseDataLines.ts';

export interface BuyerWholesaleOrderSheetResponseData {
  lines: Array<BuyerWholesaleOrderSheetResponseDataLines>;
  /**
   * Sum of today's priced lines (hidden prices count as 0).
   */
  subtotalCents: number;
  id: string;
  name: string;
  sellerUserId?: string | null;
  sellerName?: string | null;
  catalogId?: string | null;
  poReference?: string | null;
  note?: string | null;
  lineCount: number;
  unitCount: number;
  createdAt: string;
  updatedAt: string;
}

export function BuyerWholesaleOrderSheetResponseDataFromJSON(json: any): BuyerWholesaleOrderSheetResponseData {
  return BuyerWholesaleOrderSheetResponseDataFromJSONTyped(json, false);
}

export function BuyerWholesaleOrderSheetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleOrderSheetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': ((json['lines'] as Array<any>).map(BuyerWholesaleOrderSheetResponseDataLinesFromJSON)),
    'subtotalCents': json['subtotalCents'],
    'id': json['id'],
    'name': json['name'],
    'sellerUserId': !exists(json, 'sellerUserId') ? undefined : json['sellerUserId'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
    'catalogId': !exists(json, 'catalogId') ? undefined : json['catalogId'],
    'poReference': !exists(json, 'poReference') ? undefined : json['poReference'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'lineCount': json['lineCount'],
    'unitCount': json['unitCount'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function BuyerWholesaleOrderSheetResponseDataToJSON(value?: BuyerWholesaleOrderSheetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': ((value.lines as Array<any>).map(BuyerWholesaleOrderSheetResponseDataLinesToJSON)),
    'subtotalCents': value.subtotalCents,
    'id': value.id,
    'name': value.name,
    'sellerUserId': value.sellerUserId,
    'sellerName': value.sellerName,
    'catalogId': value.catalogId,
    'poReference': value.poReference,
    'note': value.note,
    'lineCount': value.lineCount,
    'unitCount': value.unitCount,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

