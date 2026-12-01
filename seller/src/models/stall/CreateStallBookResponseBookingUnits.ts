import { exists, mapValues } from '../../runtime.ts';
export interface CreateStallBookResponseBookingUnits {
  key: string;
  startsAt: string;
  endsAt: string;
  cents: number;
  /**
   * CBX only: the spend's external id for this unit (one spend per unit).
   */
  externalId?: string | null;
  /**
   * CBX only, booked since gap 6: this unit's world_payments row (refunds go through refundWorld).
   */
  paymentId?: string | null;
}

export function CreateStallBookResponseBookingUnitsFromJSON(json: any): CreateStallBookResponseBookingUnits {
  return CreateStallBookResponseBookingUnitsFromJSONTyped(json, false);
}

export function CreateStallBookResponseBookingUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponseBookingUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'cents': json['cents'],
    'externalId': !exists(json, 'externalId') ? undefined : json['externalId'],
    'paymentId': !exists(json, 'paymentId') ? undefined : json['paymentId'],
  };
}

export function CreateStallBookResponseBookingUnitsToJSON(value?: CreateStallBookResponseBookingUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'cents': value.cents,
    'externalId': value.externalId,
    'paymentId': value.paymentId,
  };
}

