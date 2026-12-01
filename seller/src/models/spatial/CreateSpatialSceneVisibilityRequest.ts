import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneVisibilityRequest {
  visibility: CreateSpatialSceneVisibilityRequestVisibilityEnum;
}

export enum CreateSpatialSceneVisibilityRequestVisibilityEnum {
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public'
}

export function CreateSpatialSceneVisibilityRequestFromJSON(json: any): CreateSpatialSceneVisibilityRequest {
  return CreateSpatialSceneVisibilityRequestFromJSONTyped(json, false);
}

export function CreateSpatialSceneVisibilityRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneVisibilityRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'visibility': json['visibility'],
  };
}

export function CreateSpatialSceneVisibilityRequestToJSON(value?: CreateSpatialSceneVisibilityRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'visibility': value.visibility,
  };
}

