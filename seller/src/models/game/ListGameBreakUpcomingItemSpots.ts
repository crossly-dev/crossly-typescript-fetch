import { exists, mapValues } from '../../runtime.ts';
export interface ListGameBreakUpcomingItemSpots {
  id: string;
  label: string;
  taken: boolean;
  buyer?: string | null;
}

export function ListGameBreakUpcomingItemSpotsFromJSON(json: any): ListGameBreakUpcomingItemSpots {
  return ListGameBreakUpcomingItemSpotsFromJSONTyped(json, false);
}

export function ListGameBreakUpcomingItemSpotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameBreakUpcomingItemSpots {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'taken': json['taken'],
    'buyer': !exists(json, 'buyer') ? undefined : json['buyer'],
  };
}

export function ListGameBreakUpcomingItemSpotsToJSON(value?: ListGameBreakUpcomingItemSpots | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'taken': value.taken,
    'buyer': value.buyer,
  };
}

