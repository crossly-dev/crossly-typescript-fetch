import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldVenueBookingCancelResponse {
  cancelled: boolean;
  refundedCents: number;
  fullRefundUntil: string;
}

export function CreateWorldVenueBookingCancelResponseFromJSON(json: any): CreateWorldVenueBookingCancelResponse {
  return CreateWorldVenueBookingCancelResponseFromJSONTyped(json, false);
}

export function CreateWorldVenueBookingCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldVenueBookingCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cancelled': json['cancelled'],
    'refundedCents': json['refundedCents'],
    'fullRefundUntil': json['fullRefundUntil'],
  };
}

export function CreateWorldVenueBookingCancelResponseToJSON(value?: CreateWorldVenueBookingCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cancelled': value.cancelled,
    'refundedCents': value.refundedCents,
    'fullRefundUntil': value.fullRefundUntil,
  };
}

