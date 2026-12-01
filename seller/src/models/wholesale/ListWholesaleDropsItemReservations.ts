import { exists, mapValues } from '../../runtime.ts';
export interface ListWholesaleDropsItemReservations {
  reservations: number;
  buyers: number;
  units: number;
  depositCents: number;
  balanceCents: number;
  awaitingRelease: number;
}

export function ListWholesaleDropsItemReservationsFromJSON(json: any): ListWholesaleDropsItemReservations {
  return ListWholesaleDropsItemReservationsFromJSONTyped(json, false);
}

export function ListWholesaleDropsItemReservationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleDropsItemReservations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reservations': json['reservations'],
    'buyers': json['buyers'],
    'units': json['units'],
    'depositCents': json['depositCents'],
    'balanceCents': json['balanceCents'],
    'awaitingRelease': json['awaitingRelease'],
  };
}

export function ListWholesaleDropsItemReservationsToJSON(value?: ListWholesaleDropsItemReservations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reservations': value.reservations,
    'buyers': value.buyers,
    'units': value.units,
    'depositCents': value.depositCents,
    'balanceCents': value.balanceCents,
    'awaitingRelease': value.awaitingRelease,
  };
}

