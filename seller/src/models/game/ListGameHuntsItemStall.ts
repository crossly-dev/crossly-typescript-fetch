import { exists, mapValues } from '../../runtime.ts';
/**
 * Set when the tokens are at a pop-up stall on that street (the booking), not in a boutique.
 */
export interface ListGameHuntsItemStall {
  bookingId: string;
}

export function ListGameHuntsItemStallFromJSON(json: any): ListGameHuntsItemStall {
  return ListGameHuntsItemStallFromJSONTyped(json, false);
}

export function ListGameHuntsItemStallFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameHuntsItemStall {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookingId': json['bookingId'],
  };
}

export function ListGameHuntsItemStallToJSON(value?: ListGameHuntsItemStall | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookingId': value.bookingId,
  };
}

