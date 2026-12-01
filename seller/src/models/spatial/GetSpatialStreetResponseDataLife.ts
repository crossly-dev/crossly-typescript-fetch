import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialStreetResponseDataLifeBuskers,
  GetSpatialStreetResponseDataLifeBuskersFromJSON,
  GetSpatialStreetResponseDataLifeBuskersFromJSONTyped,
  GetSpatialStreetResponseDataLifeBuskersToJSON,
} from './GetSpatialStreetResponseDataLifeBuskers.ts';

/**
 * Billboards and buskers (street-life/read.ts); absent until attached.
 */
export interface GetSpatialStreetResponseDataLife {
  billboards: Array<any>;
  buskers: Array<GetSpatialStreetResponseDataLifeBuskers>;
}

export function GetSpatialStreetResponseDataLifeFromJSON(json: any): GetSpatialStreetResponseDataLife {
  return GetSpatialStreetResponseDataLifeFromJSONTyped(json, false);
}

export function GetSpatialStreetResponseDataLifeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataLife {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'billboards': json['billboards'],
    'buskers': ((json['buskers'] as Array<any>).map(GetSpatialStreetResponseDataLifeBuskersFromJSON)),
  };
}

export function GetSpatialStreetResponseDataLifeToJSON(value?: GetSpatialStreetResponseDataLife | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'billboards': value.billboards,
    'buskers': ((value.buskers as Array<any>).map(GetSpatialStreetResponseDataLifeBuskersToJSON)),
  };
}

