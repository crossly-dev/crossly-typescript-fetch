import { exists, mapValues } from '../../runtime.ts';
/**
 * Last camera pose, metres + radians.
 */
export interface SpatialSceneResponseDataSettingsCamera {
  position?: Array<number> | null;
  target?: Array<number> | null;
}

export function SpatialSceneResponseDataSettingsCameraFromJSON(json: any): SpatialSceneResponseDataSettingsCamera {
  return SpatialSceneResponseDataSettingsCameraFromJSONTyped(json, false);
}

export function SpatialSceneResponseDataSettingsCameraFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialSceneResponseDataSettingsCamera {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'position': !exists(json, 'position') ? undefined : json['position'],
    'target': !exists(json, 'target') ? undefined : json['target'],
  };
}

export function SpatialSceneResponseDataSettingsCameraToJSON(value?: SpatialSceneResponseDataSettingsCamera | null): any {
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

