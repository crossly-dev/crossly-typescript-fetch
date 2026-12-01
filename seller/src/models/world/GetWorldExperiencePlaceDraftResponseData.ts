import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceDraftResponseDataProject,
  GetWorldExperiencePlaceDraftResponseDataProjectFromJSON,
  GetWorldExperiencePlaceDraftResponseDataProjectFromJSONTyped,
  GetWorldExperiencePlaceDraftResponseDataProjectToJSON,
} from './GetWorldExperiencePlaceDraftResponseDataProject.ts';

export interface GetWorldExperiencePlaceDraftResponseData {
  placeId: string;
  experienceId: string;
  project: GetWorldExperiencePlaceDraftResponseDataProject;
  revision: number;
  bytes: number;
  updatedAt?: string | null;
  /**
   * Where this draft came from when it was never saved: the current version, or nothing yet.
   */
  source: GetWorldExperiencePlaceDraftResponseDataSourceEnum;
}

export enum GetWorldExperiencePlaceDraftResponseDataSourceEnum {
  Draft = 'draft',
  Version = 'version',
  Empty = 'empty'
}

export function GetWorldExperiencePlaceDraftResponseDataFromJSON(json: any): GetWorldExperiencePlaceDraftResponseData {
  return GetWorldExperiencePlaceDraftResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceDraftResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceDraftResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'placeId': json['placeId'],
    'experienceId': json['experienceId'],
    'project': GetWorldExperiencePlaceDraftResponseDataProjectFromJSON(json['project']),
    'revision': json['revision'],
    'bytes': json['bytes'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'source': json['source'],
  };
}

export function GetWorldExperiencePlaceDraftResponseDataToJSON(value?: GetWorldExperiencePlaceDraftResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'placeId': value.placeId,
    'experienceId': value.experienceId,
    'project': GetWorldExperiencePlaceDraftResponseDataProjectToJSON(value.project),
    'revision': value.revision,
    'bytes': value.bytes,
    'updatedAt': value.updatedAt,
    'source': value.source,
  };
}

