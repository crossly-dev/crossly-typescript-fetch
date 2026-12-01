import { exists, mapValues } from '../../runtime.ts';
/**
 * Offered for lease: the weekly rent and the offer to accept.
 */
export interface GetSpatialStreetResponseDataPlotsLease {
  id: string;
  rentWeeklyCents: number;
}

export function GetSpatialStreetResponseDataPlotsLeaseFromJSON(json: any): GetSpatialStreetResponseDataPlotsLease {
  return GetSpatialStreetResponseDataPlotsLeaseFromJSONTyped(json, false);
}

export function GetSpatialStreetResponseDataPlotsLeaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataPlotsLease {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'rentWeeklyCents': json['rentWeeklyCents'],
  };
}

export function GetSpatialStreetResponseDataPlotsLeaseToJSON(value?: GetSpatialStreetResponseDataPlotsLease | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'rentWeeklyCents': value.rentWeeklyCents,
  };
}

