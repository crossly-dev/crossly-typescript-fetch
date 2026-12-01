import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialSceneSettingRequestCamera,
  UpdateSpatialSceneSettingRequestCameraFromJSON,
  UpdateSpatialSceneSettingRequestCameraFromJSONTyped,
  UpdateSpatialSceneSettingRequestCameraToJSON,
} from './UpdateSpatialSceneSettingRequestCamera.ts';

export interface UpdateSpatialSceneSettingRequest {
  groupBy?: Array<string>;
  sortBy?: Array<string>;
  theme?: string;
  overlay?: string;
  camera?: UpdateSpatialSceneSettingRequestCamera;
}

export function UpdateSpatialSceneSettingRequestFromJSON(json: any): UpdateSpatialSceneSettingRequest {
  return UpdateSpatialSceneSettingRequestFromJSONTyped(json, false);
}

export function UpdateSpatialSceneSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groupBy': !exists(json, 'groupBy') ? undefined : json['groupBy'],
    'sortBy': !exists(json, 'sortBy') ? undefined : json['sortBy'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'overlay': !exists(json, 'overlay') ? undefined : json['overlay'],
    'camera': !exists(json, 'camera') ? undefined : UpdateSpatialSceneSettingRequestCameraFromJSON(json['camera']),
  };
}

export function UpdateSpatialSceneSettingRequestToJSON(value?: UpdateSpatialSceneSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'groupBy': value.groupBy,
    'sortBy': value.sortBy,
    'theme': value.theme,
    'overlay': value.overlay,
    'camera': UpdateSpatialSceneSettingRequestCameraToJSON(value.camera),
  };
}

