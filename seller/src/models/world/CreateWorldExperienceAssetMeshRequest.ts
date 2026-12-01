import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceAssetMeshRequest {
  glbBase64: string;
  name?: string;
  fileName?: string;
  collision?: CreateWorldExperienceAssetMeshRequestCollisionEnum;
  /**
   * Insert into this place server-side (through its co-editing session).
   */
  placeId?: string;
  /**
   * Parent node id in that place (default Workspace).
   */
  parentId?: string;
  position?: Array<number>;
}

export enum CreateWorldExperienceAssetMeshRequestCollisionEnum {
  Box = 'Box',
  Hull = 'Hull'
}

export function CreateWorldExperienceAssetMeshRequestFromJSON(json: any): CreateWorldExperienceAssetMeshRequest {
  return CreateWorldExperienceAssetMeshRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceAssetMeshRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'glbBase64': json['glbBase64'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'fileName': !exists(json, 'fileName') ? undefined : json['fileName'],
    'collision': !exists(json, 'collision') ? undefined : json['collision'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'position': !exists(json, 'position') ? undefined : json['position'],
  };
}

export function CreateWorldExperienceAssetMeshRequestToJSON(value?: CreateWorldExperienceAssetMeshRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'glbBase64': value.glbBase64,
    'name': value.name,
    'fileName': value.fileName,
    'collision': value.collision,
    'placeId': value.placeId,
    'parentId': value.parentId,
    'position': value.position,
  };
}

