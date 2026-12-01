import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleFreightRequestAnswerResponseDataLines,
  CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSON,
  CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSONTyped,
  CreateWholesaleFreightRequestAnswerResponseDataLinesToJSON,
} from './CreateWholesaleFreightRequestAnswerResponseDataLines.ts';

export interface ListWholesaleFreightRequestsItem {
  buyerName?: string | null;
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: string;
  note?: string | null;
  sellerUserId: string;
  lines: Array<CreateWholesaleFreightRequestAnswerResponseDataLines>;
  buyerUserId: string;
  shipTo?: { [key: string]: any; } | null;
  sellerNote?: string | null;
  quotedCents?: number | null;
  weightLbs?: number | null;
}

export function ListWholesaleFreightRequestsItemFromJSON(json: any): ListWholesaleFreightRequestsItem {
  return ListWholesaleFreightRequestsItemFromJSONTyped(json, false);
}

export function ListWholesaleFreightRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleFreightRequestsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerName': !exists(json, 'buyerName') ? undefined : json['buyerName'],
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'sellerUserId': json['sellerUserId'],
    'lines': ((json['lines'] as Array<any>).map(CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSON)),
    'buyerUserId': json['buyerUserId'],
    'shipTo': !exists(json, 'shipTo') ? undefined : json['shipTo'],
    'sellerNote': !exists(json, 'sellerNote') ? undefined : json['sellerNote'],
    'quotedCents': !exists(json, 'quotedCents') ? undefined : json['quotedCents'],
    'weightLbs': !exists(json, 'weightLbs') ? undefined : json['weightLbs'],
  };
}

export function ListWholesaleFreightRequestsItemToJSON(value?: ListWholesaleFreightRequestsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerName': value.buyerName,
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'status': value.status,
    'note': value.note,
    'sellerUserId': value.sellerUserId,
    'lines': ((value.lines as Array<any>).map(CreateWholesaleFreightRequestAnswerResponseDataLinesToJSON)),
    'buyerUserId': value.buyerUserId,
    'shipTo': value.shipTo,
    'sellerNote': value.sellerNote,
    'quotedCents': value.quotedCents,
    'weightLbs': value.weightLbs,
  };
}

