import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPublicResponseDataProfile,
  GetSpatialPublicResponseDataProfileFromJSON,
  GetSpatialPublicResponseDataProfileFromJSONTyped,
  GetSpatialPublicResponseDataProfileToJSON,
} from './GetSpatialPublicResponseDataProfile.ts';
import {
  GetSpatialPublicResponseDataSolved,
  GetSpatialPublicResponseDataSolvedFromJSON,
  GetSpatialPublicResponseDataSolvedFromJSONTyped,
  GetSpatialPublicResponseDataSolvedToJSON,
} from './GetSpatialPublicResponseDataSolved.ts';
import {
  GetSpatialPublicResponseDataStands,
  GetSpatialPublicResponseDataStandsFromJSON,
  GetSpatialPublicResponseDataStandsFromJSONTyped,
  GetSpatialPublicResponseDataStandsToJSON,
} from './GetSpatialPublicResponseDataStands.ts';
import {
  GetSpatialSceneResponseDataBreakdowns,
  GetSpatialSceneResponseDataBreakdownsFromJSON,
  GetSpatialSceneResponseDataBreakdownsFromJSONTyped,
  GetSpatialSceneResponseDataBreakdownsToJSON,
} from './GetSpatialSceneResponseDataBreakdowns.ts';
import {
  GetSpatialSceneResponseDataItems,
  GetSpatialSceneResponseDataItemsFromJSON,
  GetSpatialSceneResponseDataItemsFromJSONTyped,
  GetSpatialSceneResponseDataItemsToJSON,
} from './GetSpatialSceneResponseDataItems.ts';
import {
  GetSpatialSceneResponseDataScene,
  GetSpatialSceneResponseDataSceneFromJSON,
  GetSpatialSceneResponseDataSceneFromJSONTyped,
  GetSpatialSceneResponseDataSceneToJSON,
} from './GetSpatialSceneResponseDataScene.ts';
import {
  GetSpatialSceneResponseDataStats,
  GetSpatialSceneResponseDataStatsFromJSON,
  GetSpatialSceneResponseDataStatsFromJSONTyped,
  GetSpatialSceneResponseDataStatsToJSON,
} from './GetSpatialSceneResponseDataStats.ts';

export interface GetSpatialSceneResponseData {
  /**
   * Facets that would actually split this collection, most-dividing first.
   * Drives the breakdown picker — see availableBreakdowns.
   */
  breakdowns: Array<GetSpatialSceneResponseDataBreakdowns>;
  scene: GetSpatialSceneResponseDataScene;
  profile: GetSpatialPublicResponseDataProfile;
  solved: GetSpatialPublicResponseDataSolved;
  items: Array<GetSpatialSceneResponseDataItems>;
  stats: GetSpatialSceneResponseDataStats;
  /**
   * Convention halls only: who is behind which table (conventions/hall.ts).
   */
  stands?: Array<GetSpatialPublicResponseDataStands> | null;
}

export function GetSpatialSceneResponseDataFromJSON(json: any): GetSpatialSceneResponseData {
  return GetSpatialSceneResponseDataFromJSONTyped(json, false);
}

export function GetSpatialSceneResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'breakdowns': ((json['breakdowns'] as Array<any>).map(GetSpatialSceneResponseDataBreakdownsFromJSON)),
    'scene': GetSpatialSceneResponseDataSceneFromJSON(json['scene']),
    'profile': GetSpatialPublicResponseDataProfileFromJSON(json['profile']),
    'solved': GetSpatialPublicResponseDataSolvedFromJSON(json['solved']),
    'items': ((json['items'] as Array<any>).map(GetSpatialSceneResponseDataItemsFromJSON)),
    'stats': GetSpatialSceneResponseDataStatsFromJSON(json['stats']),
    'stands': !exists(json, 'stands') ? undefined : (json['stands'] === null ? null : (json['stands'] as Array<any>).map(GetSpatialPublicResponseDataStandsFromJSON)),
  };
}

export function GetSpatialSceneResponseDataToJSON(value?: GetSpatialSceneResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'breakdowns': ((value.breakdowns as Array<any>).map(GetSpatialSceneResponseDataBreakdownsToJSON)),
    'scene': GetSpatialSceneResponseDataSceneToJSON(value.scene),
    'profile': GetSpatialPublicResponseDataProfileToJSON(value.profile),
    'solved': GetSpatialPublicResponseDataSolvedToJSON(value.solved),
    'items': ((value.items as Array<any>).map(GetSpatialSceneResponseDataItemsToJSON)),
    'stats': GetSpatialSceneResponseDataStatsToJSON(value.stats),
    'stands': value.stands === undefined ? undefined : (value.stands === null ? null : (value.stands as Array<any>).map(GetSpatialPublicResponseDataStandsToJSON)),
  };
}

