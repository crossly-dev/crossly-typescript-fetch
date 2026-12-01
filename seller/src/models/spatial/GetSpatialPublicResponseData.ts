import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPublicResponseDataItems,
  GetSpatialPublicResponseDataItemsFromJSON,
  GetSpatialPublicResponseDataItemsFromJSONTyped,
  GetSpatialPublicResponseDataItemsToJSON,
} from './GetSpatialPublicResponseDataItems.ts';
import {
  GetSpatialPublicResponseDataProfile,
  GetSpatialPublicResponseDataProfileFromJSON,
  GetSpatialPublicResponseDataProfileFromJSONTyped,
  GetSpatialPublicResponseDataProfileToJSON,
} from './GetSpatialPublicResponseDataProfile.ts';
import {
  GetSpatialPublicResponseDataScene,
  GetSpatialPublicResponseDataSceneFromJSON,
  GetSpatialPublicResponseDataSceneFromJSONTyped,
  GetSpatialPublicResponseDataSceneToJSON,
} from './GetSpatialPublicResponseDataScene.ts';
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
  GetSpatialPublicResponseDataStats,
  GetSpatialPublicResponseDataStatsFromJSON,
  GetSpatialPublicResponseDataStatsFromJSONTyped,
  GetSpatialPublicResponseDataStatsToJSON,
} from './GetSpatialPublicResponseDataStats.ts';

export interface GetSpatialPublicResponseData {
  scene: GetSpatialPublicResponseDataScene;
  profile: GetSpatialPublicResponseDataProfile;
  solved: GetSpatialPublicResponseDataSolved;
  /**
   * Enough to draw an object and label it. No cost, no location, no status.
   */
  items: Array<GetSpatialPublicResponseDataItems>;
  stats: GetSpatialPublicResponseDataStats;
  /**
   * Convention halls: public handles per table, never account ids.
   */
  stands?: Array<GetSpatialPublicResponseDataStands> | null;
}

export function GetSpatialPublicResponseDataFromJSON(json: any): GetSpatialPublicResponseData {
  return GetSpatialPublicResponseDataFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scene': GetSpatialPublicResponseDataSceneFromJSON(json['scene']),
    'profile': GetSpatialPublicResponseDataProfileFromJSON(json['profile']),
    'solved': GetSpatialPublicResponseDataSolvedFromJSON(json['solved']),
    'items': ((json['items'] as Array<any>).map(GetSpatialPublicResponseDataItemsFromJSON)),
    'stats': GetSpatialPublicResponseDataStatsFromJSON(json['stats']),
    'stands': !exists(json, 'stands') ? undefined : (json['stands'] === null ? null : (json['stands'] as Array<any>).map(GetSpatialPublicResponseDataStandsFromJSON)),
  };
}

export function GetSpatialPublicResponseDataToJSON(value?: GetSpatialPublicResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scene': GetSpatialPublicResponseDataSceneToJSON(value.scene),
    'profile': GetSpatialPublicResponseDataProfileToJSON(value.profile),
    'solved': GetSpatialPublicResponseDataSolvedToJSON(value.solved),
    'items': ((value.items as Array<any>).map(GetSpatialPublicResponseDataItemsToJSON)),
    'stats': GetSpatialPublicResponseDataStatsToJSON(value.stats),
    'stands': value.stands === undefined ? undefined : (value.stands === null ? null : (value.stands as Array<any>).map(GetSpatialPublicResponseDataStandsToJSON)),
  };
}

