import { exists, mapValues } from '../../runtime.ts';
import {
  CreateRestockOrderRequestLines,
  CreateRestockOrderRequestLinesFromJSON,
  CreateRestockOrderRequestLinesFromJSONTyped,
  CreateRestockOrderRequestLinesToJSON,
} from './CreateRestockOrderRequestLines.ts';

export interface UpdateRestockOrderRequest {
  supplierName?: string;
  supplierUserId?: string | null;
  reference?: string | null;
  shippingCents?: number;
  note?: string | null;
  expectedAt?: string | null;
  /**
   * Replaces every line (a draft only).
   */
  lines?: Array<CreateRestockOrderRequestLines>;
  /**
   * ordered (send it) or closed (finish it, received in part or not at all).
   */
  status?: UpdateRestockOrderRequestStatusEnum;
}

export enum UpdateRestockOrderRequestStatusEnum {
  Closed = 'closed',
  Ordered = 'ordered'
}

export function UpdateRestockOrderRequestFromJSON(json: any): UpdateRestockOrderRequest {
  return UpdateRestockOrderRequestFromJSONTyped(json, false);
}

export function UpdateRestockOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRestockOrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'supplierName': !exists(json, 'supplierName') ? undefined : json['supplierName'],
    'supplierUserId': !exists(json, 'supplierUserId') ? undefined : json['supplierUserId'],
    'reference': !exists(json, 'reference') ? undefined : json['reference'],
    'shippingCents': !exists(json, 'shippingCents') ? undefined : json['shippingCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'expectedAt': !exists(json, 'expectedAt') ? undefined : json['expectedAt'],
    'lines': !exists(json, 'lines') ? undefined : ((json['lines'] as Array<any>).map(CreateRestockOrderRequestLinesFromJSON)),
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function UpdateRestockOrderRequestToJSON(value?: UpdateRestockOrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'supplierName': value.supplierName,
    'supplierUserId': value.supplierUserId,
    'reference': value.reference,
    'shippingCents': value.shippingCents,
    'note': value.note,
    'expectedAt': value.expectedAt,
    'lines': value.lines === undefined ? undefined : ((value.lines as Array<any>).map(CreateRestockOrderRequestLinesToJSON)),
    'status': value.status,
  };
}

