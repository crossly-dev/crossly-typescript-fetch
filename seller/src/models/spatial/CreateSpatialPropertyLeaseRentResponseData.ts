import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialPropertyLeaseRentResponseData {
  requiresAction?: boolean;
  paymentId?: string;
  clientSecret?: string | null;
  paidThrough?: string;
  waived?: boolean;
  paidCents?: number;
}

export function CreateSpatialPropertyLeaseRentResponseDataFromJSON(json: any): CreateSpatialPropertyLeaseRentResponseData {
  return CreateSpatialPropertyLeaseRentResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialPropertyLeaseRentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyLeaseRentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requiresAction': !exists(json, 'requiresAction') ? undefined : json['requiresAction'],
    'paymentId': !exists(json, 'paymentId') ? undefined : json['paymentId'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'waived': !exists(json, 'waived') ? undefined : json['waived'],
    'paidCents': !exists(json, 'paidCents') ? undefined : json['paidCents'],
  };
}

export function CreateSpatialPropertyLeaseRentResponseDataToJSON(value?: CreateSpatialPropertyLeaseRentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requiresAction': value.requiresAction,
    'paymentId': value.paymentId,
    'clientSecret': value.clientSecret,
    'paidThrough': value.paidThrough,
    'waived': value.waived,
    'paidCents': value.paidCents,
  };
}

