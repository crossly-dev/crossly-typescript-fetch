import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSpatialSceneSettingRequestCamera {
  position?: Array<number>;
  target?: Array<number>;
}

export function UpdateSpatialSceneSettingRequestCameraFromJSON(json: any): UpdateSpatialSceneSettingRequestCamera {
  return UpdateSpatialSceneSettingRequestCameraFromJSONTyped(json, false);
}

export function UpdateSpatialSceneSettingRequestCameraFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneSettingRequestCamera {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'position': !exists(json, 'position') ? undefined : json['position'],
    'target': !exists(json, 'target') ? undefined : json['target'],
  };
}

export function UpdateSpatialSceneSettingRequestCameraToJSON(value?: UpdateSpatialSceneSettingRequestCamera | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'position': value.position,
    'target': value.target,
  };
}

