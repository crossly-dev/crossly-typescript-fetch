import { exists, mapValues } from '../../runtime.ts';
export interface CreateToolboxAssetUseRequest {
  experienceId: string;
  placeId: string;
  parentId?: string;
  insert?: boolean;
}

export function CreateToolboxAssetUseRequestFromJSON(json: any): CreateToolboxAssetUseRequest {
  return CreateToolboxAssetUseRequestFromJSONTyped(json, false);
}

export function CreateToolboxAssetUseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'placeId': json['placeId'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'insert': !exists(json, 'insert') ? undefined : json['insert'],
  };
}

export function CreateToolboxAssetUseRequestToJSON(value?: CreateToolboxAssetUseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'placeId': value.placeId,
    'parentId': value.parentId,
    'insert': value.insert,
  };
}

