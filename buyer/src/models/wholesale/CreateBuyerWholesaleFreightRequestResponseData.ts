import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerWholesaleFreightRequestResponseDataLines,
  CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSON,
  CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSONTyped,
  CreateBuyerWholesaleFreightRequestResponseDataLinesToJSON,
} from './CreateBuyerWholesaleFreightRequestResponseDataLines.ts';

export interface CreateBuyerWholesaleFreightRequestResponseData {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  status: string;
  note?: string | null;
  sellerUserId: string;
  lines: Array<CreateBuyerWholesaleFreightRequestResponseDataLines>;
  buyerUserId: string;
  shipTo?: { [key: string]: any; } | null;
  sellerNote?: string | null;
  quotedCents?: number | null;
  weightLbs?: number | null;
}

export function CreateBuyerWholesaleFreightRequestResponseDataFromJSON(json: any): CreateBuyerWholesaleFreightRequestResponseData {
  return CreateBuyerWholesaleFreightRequestResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleFreightRequestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleFreightRequestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'sellerUserId': json['sellerUserId'],
    'lines': ((json['lines'] as Array<any>).map(CreateBuyerWholesaleFreightRequestResponseDataLinesFromJSON)),
    'buyerUserId': json['buyerUserId'],
    'shipTo': !exists(json, 'shipTo') ? undefined : json['shipTo'],
    'sellerNote': !exists(json, 'sellerNote') ? undefined : json['sellerNote'],
    'quotedCents': !exists(json, 'quotedCents') ? undefined : json['quotedCents'],
    'weightLbs': !exists(json, 'weightLbs') ? undefined : json['weightLbs'],
  };
}

export function CreateBuyerWholesaleFreightRequestResponseDataToJSON(value?: CreateBuyerWholesaleFreightRequestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'status': value.status,
    'note': value.note,
    'sellerUserId': value.sellerUserId,
    'lines': ((value.lines as Array<any>).map(CreateBuyerWholesaleFreightRequestResponseDataLinesToJSON)),
    'buyerUserId': value.buyerUserId,
    'shipTo': value.shipTo,
    'sellerNote': value.sellerNote,
    'quotedCents': value.quotedCents,
    'weightLbs': value.weightLbs,
  };
}

