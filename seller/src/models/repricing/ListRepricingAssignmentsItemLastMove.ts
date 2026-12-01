import { exists, mapValues } from '../../runtime.ts';
/**
 * The newest price this assignment changed.
 */
export interface ListRepricingAssignmentsItemLastMove {
  eventId: string;
  listingId?: string | null;
  platform?: string | null;
  oldPriceCents?: number | null;
  newPriceCents?: number | null;
  at: string;
}

export function ListRepricingAssignmentsItemLastMoveFromJSON(json: any): ListRepricingAssignmentsItemLastMove {
  return ListRepricingAssignmentsItemLastMoveFromJSONTyped(json, false);
}

export function ListRepricingAssignmentsItemLastMoveFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepricingAssignmentsItemLastMove {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eventId': json['eventId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'oldPriceCents': !exists(json, 'oldPriceCents') ? undefined : json['oldPriceCents'],
    'newPriceCents': !exists(json, 'newPriceCents') ? undefined : json['newPriceCents'],
    'at': json['at'],
  };
}

export function ListRepricingAssignmentsItemLastMoveToJSON(value?: ListRepricingAssignmentsItemLastMove | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eventId': value.eventId,
    'listingId': value.listingId,
    'platform': value.platform,
    'oldPriceCents': value.oldPriceCents,
    'newPriceCents': value.newPriceCents,
    'at': value.at,
  };
}

