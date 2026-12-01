import { exists, mapValues } from '../../runtime.ts';
export interface CreateStallBookResponseBookingStats {
  visits: number;
  offers: number;
}

export function CreateStallBookResponseBookingStatsFromJSON(json: any): CreateStallBookResponseBookingStats {
  return CreateStallBookResponseBookingStatsFromJSONTyped(json, false);
}

export function CreateStallBookResponseBookingStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponseBookingStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'visits': json['visits'],
    'offers': json['offers'],
  };
}

export function CreateStallBookResponseBookingStatsToJSON(value?: CreateStallBookResponseBookingStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'visits': value.visits,
    'offers': value.offers,
  };
}

