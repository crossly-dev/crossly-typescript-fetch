import { exists, mapValues } from '../../runtime.ts';
import {
  CreateSpatialSceneNodeResponseDataTransform,
  CreateSpatialSceneNodeResponseDataTransformFromJSON,
  CreateSpatialSceneNodeResponseDataTransformFromJSONTyped,
  CreateSpatialSceneNodeResponseDataTransformToJSON,
} from './CreateSpatialSceneNodeResponseDataTransform.ts';

export interface CreateSpatialSceneNodeResponseData {
  transform: CreateSpatialSceneNodeResponseDataTransform;
  id: string;
  createdAt: Date;
  updatedAt: Date;
  label?: string | null;
  sort: number;
  parentId?: string | null;
  sceneId: string;
  unitKey: string;
  segment?: string | null;
}

export function CreateSpatialSceneNodeResponseDataFromJSON(json: any): CreateSpatialSceneNodeResponseData {
  return CreateSpatialSceneNodeResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialSceneNodeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneNodeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'transform': CreateSpatialSceneNodeResponseDataTransformFromJSON(json['transform']),
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'label': !exists(json, 'label') ? undefined : json['label'],
    'sort': json['sort'],
    'parentId': !exists(json, 'parentId') ? undefined : json['parentId'],
    'sceneId': json['sceneId'],
    'unitKey': json['unitKey'],
    'segment': !exists(json, 'segment') ? undefined : json['segment'],
  };
}

export function CreateSpatialSceneNodeResponseDataToJSON(value?: CreateSpatialSceneNodeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'transform': CreateSpatialSceneNodeResponseDataTransformToJSON(value.transform),
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'label': value.label,
    'sort': value.sort,
    'parentId': value.parentId,
    'sceneId': value.sceneId,
    'unitKey': value.unitKey,
    'segment': value.segment,
  };
}

