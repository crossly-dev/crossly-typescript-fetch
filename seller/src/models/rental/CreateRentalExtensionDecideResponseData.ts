import { exists, mapValues } from '../../runtime.ts';
export interface CreateRentalExtensionDecideResponseData {
  id: string;
  rentalId: string;
  days: number;
  cents: number;
  /**
   * Days of it a loyalty perk gave free (rental_free_extension; `cents` is for the rest). Migration 1521.
   */
  freeDays?: number | null;
  /**
   * 'requested' (waiting on the seller) | 'approved' (waiting on payment) | 'paid' | 'declined' | 'expired'.
   */
  status: string;
  stripePaymentIntentId?: string | null;
  createdAt: Date;
  decidedAt?: Date | null;
}

export function CreateRentalExtensionDecideResponseDataFromJSON(json: any): CreateRentalExtensionDecideResponseData {
  return CreateRentalExtensionDecideResponseDataFromJSONTyped(json, false);
}

export function CreateRentalExtensionDecideResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalExtensionDecideResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'rentalId': json['rentalId'],
    'days': json['days'],
    'cents': json['cents'],
    'freeDays': !exists(json, 'freeDays') ? undefined : json['freeDays'],
    'status': json['status'],
    'stripePaymentIntentId': !exists(json, 'stripePaymentIntentId') ? undefined : json['stripePaymentIntentId'],
    'createdAt': (new Date(json['createdAt'])),
    'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
  };
}

export function CreateRentalExtensionDecideResponseDataToJSON(value?: CreateRentalExtensionDecideResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'rentalId': value.rentalId,
    'days': value.days,
    'cents': value.cents,
    'freeDays': value.freeDays,
    'status': value.status,
    'stripePaymentIntentId': value.stripePaymentIntentId,
    'createdAt': (value.createdAt.toISOString()),
    'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
  };
}

