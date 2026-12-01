import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialSceneNodeRequest {
  unitKey: string;
  parentId?: string | null;
  segment?: string | null;
  label?: string | null;
  sort?: number;
}

export function CreateSpatialSceneNodeRequestFromJSON(json: any): CreateSpatialSceneNodeRequest {
  return CreateSpatialSceneNodeRequestFromJSONTyped(json, false);
}

export function CreateSpatialSceneNodeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneNodeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitKey': json['unitKey'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'segment': !exists(json, 'segment') ? undefined : json['segment'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'sort': !exists(json, 'sort') ? undefined : json['sort'],
  };
}

export function CreateSpatialSceneNodeRequestToJSON(value?: CreateSpatialSceneNodeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitKey': value.unitKey,
    'parentId': value.parentId,
    'segment': value.segment,
    'label': value.label,
    'sort': value.sort,
  };
}

