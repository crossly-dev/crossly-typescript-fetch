import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRestockOrderRequestLines,
  CreateRestockOrderRequestLinesFromJSON,
  CreateRestockOrderRequestLinesFromJSONTyped,
  CreateRestockOrderRequestLinesToJSON,
} from './CreateRestockOrderRequestLines.ts';

export interface CreateRestockOrderRequest {
  lines: Array<CreateRestockOrderRequestLines>;
  supplierName: string;
  /**
   * Create it already sent to the supplier. Default draft.
   */
  status?: CreateRestockOrderRequestStatusEnum;
  /**
   * The supplier's Crossly account (a wholesaler that accepts Crossly Funding).
   */
  supplierUserId?: string | null;
  reference?: string | null;
  shippingCents?: number;
  note?: string | null;
  expectedAt?: string | null;
}

export enum CreateRestockOrderRequestStatusEnum {
  Draft = 'draft',
  Ordered = 'ordered'
}

export function CreateRestockOrderRequestFromJSON(json: any): CreateRestockOrderRequest {
  return CreateRestockOrderRequestFromJSONTyped(json, false);
}

export function CreateRestockOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': ((json['lines'] as Array<any>).map(CreateRestockOrderRequestLinesFromJSON)),
    'supplierName': json['supplierName'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'supplierUserId': !exists(json, 'supplierUserId') ? undefined : json['supplierUserId'],
    'reference': !exists(json, 'reference') ? undefined : json['reference'],
    'shippingCents': !exists(json, 'shippingCents') ? undefined : json['shippingCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'expectedAt': !exists(json, 'expectedAt') ? undefined : json['expectedAt'],
  };
}

export function CreateRestockOrderRequestToJSON(value?: CreateRestockOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': ((value.lines as Array<any>).map(CreateRestockOrderRequestLinesToJSON)),
    'supplierName': value.supplierName,
    'status': value.status,
    'supplierUserId': value.supplierUserId,
    'reference': value.reference,
    'shippingCents': value.shippingCents,
    'note': value.note,
    'expectedAt': value.expectedAt,
  };
}

