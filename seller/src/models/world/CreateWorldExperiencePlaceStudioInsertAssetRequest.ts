import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceStudioInsertAssetRequest {
  assetId: string;
  parentPath?: string;
}

export function CreateWorldExperiencePlaceStudioInsertAssetRequestFromJSON(json: any): CreateWorldExperiencePlaceStudioInsertAssetRequest {
  return CreateWorldExperiencePlaceStudioInsertAssetRequestFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioInsertAssetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioInsertAssetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assetId': json['assetId'],
    'parentPath': !exists(json, 'parentPath') ? undefined : json['parentPath'],
  };
}

export function CreateWorldExperiencePlaceStudioInsertAssetRequestToJSON(value?: CreateWorldExperiencePlaceStudioInsertAssetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'assetId': value.assetId,
    'parentPath': value.parentPath,
  };
}

