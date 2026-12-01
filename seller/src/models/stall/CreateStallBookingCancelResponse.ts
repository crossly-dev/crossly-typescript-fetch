import { exists, mapValues } from '../../runtime.ts';
export interface CreateStallBookingCancelResponse {
  cancelled: boolean;
  refundedCents: number;
  rail: string;
}

export function CreateStallBookingCancelResponseFromJSON(json: any): CreateStallBookingCancelResponse {
  return CreateStallBookingCancelResponseFromJSONTyped(json, false);
}

export function CreateStallBookingCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookingCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cancelled': json['cancelled'],
    'refundedCents': json['refundedCents'],
    'rail': json['rail'],
  };
}

export function CreateStallBookingCancelResponseToJSON(value?: CreateStallBookingCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cancelled': value.cancelled,
    'refundedCents': value.refundedCents,
    'rail': value.rail,
  };
}

