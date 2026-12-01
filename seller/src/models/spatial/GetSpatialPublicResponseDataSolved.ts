import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPublicResponseDataSolvedContainers,
  GetSpatialPublicResponseDataSolvedContainersFromJSON,
  GetSpatialPublicResponseDataSolvedContainersFromJSONTyped,
  GetSpatialPublicResponseDataSolvedContainersToJSON,
} from './GetSpatialPublicResponseDataSolvedContainers.ts';
import {
  GetSpatialPublicResponseDataSolvedDividers,
  GetSpatialPublicResponseDataSolvedDividersFromJSON,
  GetSpatialPublicResponseDataSolvedDividersFromJSONTyped,
  GetSpatialPublicResponseDataSolvedDividersToJSON,
} from './GetSpatialPublicResponseDataSolvedDividers.ts';
import {
  GetSpatialPublicResponseDataSolvedPlacements,
  GetSpatialPublicResponseDataSolvedPlacementsFromJSON,
  GetSpatialPublicResponseDataSolvedPlacementsFromJSONTyped,
  GetSpatialPublicResponseDataSolvedPlacementsToJSON,
} from './GetSpatialPublicResponseDataSolvedPlacements.ts';

export interface GetSpatialPublicResponseDataSolved {
  containers: Array<GetSpatialPublicResponseDataSolvedContainers>;
  placements: Array<GetSpatialPublicResponseDataSolvedPlacements>;
  dividers: Array<GetSpatialPublicResponseDataSolvedDividers>;
  /**
   * Items that did not fit anywhere. Surfaced, never silently dropped.
   */
  overflow: Array<string>;
}

export function GetSpatialPublicResponseDataSolvedFromJSON(json: any): GetSpatialPublicResponseDataSolved {
  return GetSpatialPublicResponseDataSolvedFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataSolvedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataSolved {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'containers': ((json['containers'] as Array<any>).map(GetSpatialPublicResponseDataSolvedContainersFromJSON)),
    'placements': ((json['placements'] as Array<any>).map(GetSpatialPublicResponseDataSolvedPlacementsFromJSON)),
    'dividers': ((json['dividers'] as Array<any>).map(GetSpatialPublicResponseDataSolvedDividersFromJSON)),
    'overflow': json['overflow'],
  };
}

export function GetSpatialPublicResponseDataSolvedToJSON(value?: GetSpatialPublicResponseDataSolved | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'containers': ((value.containers as Array<any>).map(GetSpatialPublicResponseDataSolvedContainersToJSON)),
    'placements': ((value.placements as Array<any>).map(GetSpatialPublicResponseDataSolvedPlacementsToJSON)),
    'dividers': ((value.dividers as Array<any>).map(GetSpatialPublicResponseDataSolvedDividersToJSON)),
    'overflow': value.overflow,
  };
}

