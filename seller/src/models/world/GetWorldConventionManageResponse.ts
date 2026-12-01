import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldConventionManageResponseConvention,
  GetWorldConventionManageResponseConventionFromJSON,
  GetWorldConventionManageResponseConventionFromJSONTyped,
  GetWorldConventionManageResponseConventionToJSON,
} from './GetWorldConventionManageResponseConvention.ts';
import {
  GetWorldConventionManageResponseSellers,
  GetWorldConventionManageResponseSellersFromJSON,
  GetWorldConventionManageResponseSellersFromJSONTyped,
  GetWorldConventionManageResponseSellersToJSON,
} from './GetWorldConventionManageResponseSellers.ts';
import {
  GetWorldConventionManageResponseTiers,
  GetWorldConventionManageResponseTiersFromJSON,
  GetWorldConventionManageResponseTiersFromJSONTyped,
  GetWorldConventionManageResponseTiersToJSON,
} from './GetWorldConventionManageResponseTiers.ts';
import {
  GetWorldConventionManageResponseVenue,
  GetWorldConventionManageResponseVenueFromJSON,
  GetWorldConventionManageResponseVenueFromJSONTyped,
  GetWorldConventionManageResponseVenueToJSON,
} from './GetWorldConventionManageResponseVenue.ts';
import {
  GetWorldConventionManageResponseWalkIn,
  GetWorldConventionManageResponseWalkInFromJSON,
  GetWorldConventionManageResponseWalkInFromJSONTyped,
  GetWorldConventionManageResponseWalkInToJSON,
} from './GetWorldConventionManageResponseWalkIn.ts';

export interface GetWorldConventionManageResponse {
  convention: GetWorldConventionManageResponseConvention;
  tiers: Array<GetWorldConventionManageResponseTiers>;
  walkIn?: GetWorldConventionManageResponseWalkIn | null;
  sellers: Array<GetWorldConventionManageResponseSellers>;
  venue?: GetWorldConventionManageResponseVenue | null;
}

export function GetWorldConventionManageResponseFromJSON(json: any): GetWorldConventionManageResponse {
  return GetWorldConventionManageResponseFromJSONTyped(json, false);
}

export function GetWorldConventionManageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'convention': GetWorldConventionManageResponseConventionFromJSON(json['convention']),
    'tiers': ((json['tiers'] as Array<any>).map(GetWorldConventionManageResponseTiersFromJSON)),
    'walkIn': !exists(json, 'walkIn') ? undefined : GetWorldConventionManageResponseWalkInFromJSON(json['walkIn']),
    'sellers': ((json['sellers'] as Array<any>).map(GetWorldConventionManageResponseSellersFromJSON)),
    'venue': !exists(json, 'venue') ? undefined : GetWorldConventionManageResponseVenueFromJSON(json['venue']),
  };
}

export function GetWorldConventionManageResponseToJSON(value?: GetWorldConventionManageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'convention': GetWorldConventionManageResponseConventionToJSON(value.convention),
    'tiers': ((value.tiers as Array<any>).map(GetWorldConventionManageResponseTiersToJSON)),
    'walkIn': GetWorldConventionManageResponseWalkInToJSON(value.walkIn),
    'sellers': ((value.sellers as Array<any>).map(GetWorldConventionManageResponseSellersToJSON)),
    'venue': GetWorldConventionManageResponseVenueToJSON(value.venue),
  };
}

