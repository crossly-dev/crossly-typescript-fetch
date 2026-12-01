import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceAssetMeshCheckRequest {
  glbBase64: string;
}

export function CreateWorldExperienceAssetMeshCheckRequestFromJSON(json: any): CreateWorldExperienceAssetMeshCheckRequest {
  return CreateWorldExperienceAssetMeshCheckRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceAssetMeshCheckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshCheckRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'glbBase64': json['glbBase64'],
  };
}

export function CreateWorldExperienceAssetMeshCheckRequestToJSON(value?: CreateWorldExperienceAssetMeshCheckRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'glbBase64': value.glbBase64,
  };
}

