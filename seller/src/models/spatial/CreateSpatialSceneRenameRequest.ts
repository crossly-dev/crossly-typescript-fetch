import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneRenameRequest {
  name: string;
}

export function CreateSpatialSceneRenameRequestFromJSON(json: any): CreateSpatialSceneRenameRequest {
  return CreateSpatialSceneRenameRequestFromJSONTyped(json, false);
}

export function CreateSpatialSceneRenameRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneRenameRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
  };
}

export function CreateSpatialSceneRenameRequestToJSON(value?: CreateSpatialSceneRenameRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
  };
}

