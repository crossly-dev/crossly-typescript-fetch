import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldConventionExhibitResponseConvention,
  GetWorldConventionExhibitResponseConventionFromJSON,
  GetWorldConventionExhibitResponseConventionFromJSONTyped,
  GetWorldConventionExhibitResponseConventionToJSON,
} from './GetWorldConventionExhibitResponseConvention.ts';
import {
  GetWorldConventionExhibitResponseMine,
  GetWorldConventionExhibitResponseMineFromJSON,
  GetWorldConventionExhibitResponseMineFromJSONTyped,
  GetWorldConventionExhibitResponseMineToJSON,
} from './GetWorldConventionExhibitResponseMine.ts';
import {
  GetWorldConventionExhibitResponseRails,
  GetWorldConventionExhibitResponseRailsFromJSON,
  GetWorldConventionExhibitResponseRailsFromJSONTyped,
  GetWorldConventionExhibitResponseRailsToJSON,
} from './GetWorldConventionExhibitResponseRails.ts';
import {
  GetWorldConventionExhibitResponseTiers,
  GetWorldConventionExhibitResponseTiersFromJSON,
  GetWorldConventionExhibitResponseTiersFromJSONTyped,
  GetWorldConventionExhibitResponseTiersToJSON,
} from './GetWorldConventionExhibitResponseTiers.ts';
import {
  GetWorldConventionManageResponseWalkIn,
  GetWorldConventionManageResponseWalkInFromJSON,
  GetWorldConventionManageResponseWalkInFromJSONTyped,
  GetWorldConventionManageResponseWalkInToJSON,
} from './GetWorldConventionManageResponseWalkIn.ts';

export interface GetWorldConventionExhibitResponse {
  convention: GetWorldConventionExhibitResponseConvention;
  tiers: Array<GetWorldConventionExhibitResponseTiers>;
  walkIn?: GetWorldConventionManageResponseWalkIn | null;
  rails: GetWorldConventionExhibitResponseRails;
  mine?: GetWorldConventionExhibitResponseMine | null;
}

export function GetWorldConventionExhibitResponseFromJSON(json: any): GetWorldConventionExhibitResponse {
  return GetWorldConventionExhibitResponseFromJSONTyped(json, false);
}

export function GetWorldConventionExhibitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionExhibitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'convention': GetWorldConventionExhibitResponseConventionFromJSON(json['convention']),
    'tiers': ((json['tiers'] as Array<any>).map(GetWorldConventionExhibitResponseTiersFromJSON)),
    'walkIn': !exists(json, 'walkIn') ? undefined : GetWorldConventionManageResponseWalkInFromJSON(json['walkIn']),
    'rails': GetWorldConventionExhibitResponseRailsFromJSON(json['rails']),
    'mine': !exists(json, 'mine') ? undefined : GetWorldConventionExhibitResponseMineFromJSON(json['mine']),
  };
}

export function GetWorldConventionExhibitResponseToJSON(value?: GetWorldConventionExhibitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'convention': GetWorldConventionExhibitResponseConventionToJSON(value.convention),
    'tiers': ((value.tiers as Array<any>).map(GetWorldConventionExhibitResponseTiersToJSON)),
    'walkIn': GetWorldConventionManageResponseWalkInToJSON(value.walkIn),
    'rails': GetWorldConventionExhibitResponseRailsToJSON(value.rails),
    'mine': GetWorldConventionExhibitResponseMineToJSON(value.mine),
  };
}

