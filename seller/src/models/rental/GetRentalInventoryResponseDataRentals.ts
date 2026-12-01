import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalInventoryResponseDataRentals {
  id: string;
  status: GetRentalInventoryResponseDataRentalsStatusEnum;
  statusLabel: string;
  startDate: string;
  endDate: string;
  unit: number;
  /**
   * With the renter now: this unit is reserved on the item.
   */
  away: boolean;
}

export enum GetRentalInventoryResponseDataRentalsStatusEnum {
  Expired = 'expired',
  Cancelled = 'cancelled',
  Declined = 'declined',
  Requested = 'requested',
  Out = 'out',
  PendingPayment = 'pending_payment',
  Closed = 'closed',
  Lost = 'lost',
  Delivered = 'delivered',
  Claimed = 'claimed',
  Reserved = 'reserved',
  Returned = 'returned',
  ReturnShipped = 'return_shipped',
  BoughtOut = 'bought_out'
}

export function GetRentalInventoryResponseDataRentalsFromJSON(json: any): GetRentalInventoryResponseDataRentals {
  return GetRentalInventoryResponseDataRentalsFromJSONTyped(json, false);
}

export function GetRentalInventoryResponseDataRentalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalInventoryResponseDataRentals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'statusLabel': json['statusLabel'],
    'startDate': json['startDate'],
    'endDate': json['endDate'],
    'unit': json['unit'],
    'away': json['away'],
  };
}

export function GetRentalInventoryResponseDataRentalsToJSON(value?: GetRentalInventoryResponseDataRentals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'statusLabel': value.statusLabel,
    'startDate': value.startDate,
    'endDate': value.endDate,
    'unit': value.unit,
    'away': value.away,
  };
}

