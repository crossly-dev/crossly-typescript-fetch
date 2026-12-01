import { exists, mapValues } from '../../runtime.ts';
import {
  GetGameHuntBuildResponseDataDocObjects,
  GetGameHuntBuildResponseDataDocObjectsFromJSON,
  GetGameHuntBuildResponseDataDocObjectsFromJSONTyped,
  GetGameHuntBuildResponseDataDocObjectsToJSON,
} from './GetGameHuntBuildResponseDataDocObjects.ts';

export interface GetGameHuntBuildResponseDataDoc {
  target: string;
  /**
   * Optimistic concurrency: the version the builder loaded (game_hunts.build_version).
   */
  version: string;
  objects: Array<GetGameHuntBuildResponseDataDocObjects>;
}

export function GetGameHuntBuildResponseDataDocFromJSON(json: any): GetGameHuntBuildResponseDataDoc {
  return GetGameHuntBuildResponseDataDocFromJSONTyped(json, false);
}

export function GetGameHuntBuildResponseDataDocFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameHuntBuildResponseDataDoc {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'target': json['target'],
    'version': json['version'],
    'objects': ((json['objects'] as Array<any>).map(GetGameHuntBuildResponseDataDocObjectsFromJSON)),
  };
}

export function GetGameHuntBuildResponseDataDocToJSON(value?: GetGameHuntBuildResponseDataDoc | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'target': value.target,
    'version': value.version,
    'objects': ((value.objects as Array<any>).map(GetGameHuntBuildResponseDataDocObjectsToJSON)),
  };
}

