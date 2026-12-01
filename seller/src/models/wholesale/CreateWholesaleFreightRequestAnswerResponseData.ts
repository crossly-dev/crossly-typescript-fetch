import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleFreightRequestAnswerResponseDataLines,
  CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSON,
  CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSONTyped,
  CreateWholesaleFreightRequestAnswerResponseDataLinesToJSON,
} from './CreateWholesaleFreightRequestAnswerResponseDataLines.ts';

export interface CreateWholesaleFreightRequestAnswerResponseData {
  id: string;
  buyerUserId: string;
  sellerUserId: string;
  /**
   * open | quoted | closed
   */
  status: string;
  weightLbs?: number | null;
  lines: Array<CreateWholesaleFreightRequestAnswerResponseDataLines>;
  shipTo?: { [key: string]: any; } | null;
  /**
   * The buyer's note.
   */
  note?: string | null;
  quotedCents?: number | null;
  /**
   * The seller's note with their figure.
   */
  sellerNote?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export function CreateWholesaleFreightRequestAnswerResponseDataFromJSON(json: any): CreateWholesaleFreightRequestAnswerResponseData {
  return CreateWholesaleFreightRequestAnswerResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleFreightRequestAnswerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleFreightRequestAnswerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'buyerUserId': json['buyerUserId'],
    'sellerUserId': json['sellerUserId'],
    'status': json['status'],
    'weightLbs': !exists(json, 'weightLbs') ? undefined : json['weightLbs'],
    'lines': ((json['lines'] as Array<any>).map(CreateWholesaleFreightRequestAnswerResponseDataLinesFromJSON)),
    'shipTo': !exists(json, 'shipTo') ? undefined : json['shipTo'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'quotedCents': !exists(json, 'quotedCents') ? undefined : json['quotedCents'],
    'sellerNote': !exists(json, 'sellerNote') ? undefined : json['sellerNote'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
  };
}

export function CreateWholesaleFreightRequestAnswerResponseDataToJSON(value?: CreateWholesaleFreightRequestAnswerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'buyerUserId': value.buyerUserId,
    'sellerUserId': value.sellerUserId,
    'status': value.status,
    'weightLbs': value.weightLbs,
    'lines': ((value.lines as Array<any>).map(CreateWholesaleFreightRequestAnswerResponseDataLinesToJSON)),
    'shipTo': value.shipTo,
    'note': value.note,
    'quotedCents': value.quotedCents,
    'sellerNote': value.sellerNote,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
  };
}

