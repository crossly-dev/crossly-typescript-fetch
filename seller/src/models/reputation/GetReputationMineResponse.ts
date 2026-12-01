import { exists, mapValues } from '../../runtime.ts';
import {
  GetReputationMineResponseTop,
  GetReputationMineResponseTopFromJSON,
  GetReputationMineResponseTopFromJSONTyped,
  GetReputationMineResponseTopToJSON,
} from './GetReputationMineResponseTop.ts';
import {
  GetReputationMineResponseTracks,
  GetReputationMineResponseTracksFromJSON,
  GetReputationMineResponseTracksFromJSONTyped,
  GetReputationMineResponseTracksToJSON,
} from './GetReputationMineResponseTracks.ts';
import {
  GetReputationMineResponseUnlocks,
  GetReputationMineResponseUnlocksFromJSON,
  GetReputationMineResponseUnlocksFromJSONTyped,
  GetReputationMineResponseUnlocksToJSON,
} from './GetReputationMineResponseUnlocks.ts';

export interface GetReputationMineResponse {
  computedAt?: string | null;
  unlocks: GetReputationMineResponseUnlocks;
  tracks: GetReputationMineResponseTracks;
  top?: GetReputationMineResponseTop | null;
}

export function GetReputationMineResponseFromJSON(json: any): GetReputationMineResponse {
  return GetReputationMineResponseFromJSONTyped(json, false);
}

export function GetReputationMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationMineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'computedAt': !exists(json, 'computedAt') ? undefined : json['computedAt'],
    'unlocks': GetReputationMineResponseUnlocksFromJSON(json['unlocks']),
    'tracks': GetReputationMineResponseTracksFromJSON(json['tracks']),
    'top': !exists(json, 'top') ? undefined : GetReputationMineResponseTopFromJSON(json['top']),
  };
}

export function GetReputationMineResponseToJSON(value?: GetReputationMineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'computedAt': value.computedAt,
    'unlocks': GetReputationMineResponseUnlocksToJSON(value.unlocks),
    'tracks': GetReputationMineResponseTracksToJSON(value.tracks),
    'top': GetReputationMineResponseTopToJSON(value.top),
  };
}

