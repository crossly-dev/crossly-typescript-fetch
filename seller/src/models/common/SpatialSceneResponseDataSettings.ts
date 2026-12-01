import { exists, mapValues } from '../../runtime.ts';
import {
  SpatialSceneResponseDataSettingsCamera,
  SpatialSceneResponseDataSettingsCameraFromJSON,
  SpatialSceneResponseDataSettingsCameraFromJSONTyped,
  SpatialSceneResponseDataSettingsCameraToJSON,
} from './SpatialSceneResponseDataSettingsCamera.ts';

export interface SpatialSceneResponseDataSettings {
  groupBy?: Array<string> | null;
  sortBy?: Array<string> | null;
  /**
   * Visual theme key — 'studio' | 'noir' | 'daylight' | 'vitrine'.
   */
  theme?: string | null;
  camera?: SpatialSceneResponseDataSettingsCamera | null;
  /**
   * Overlay: 'none' | 'aging' | 'value' | 'status'. See the read service —
   * this is the switch that turns a display into a decision.
   */
  overlay?: string | null;
}

export function SpatialSceneResponseDataSettingsFromJSON(json: any): SpatialSceneResponseDataSettings {
  return SpatialSceneResponseDataSettingsFromJSONTyped(json, false);
}

export function SpatialSceneResponseDataSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialSceneResponseDataSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groupBy': !exists(json, 'groupBy') ? undefined : json['groupBy'],
    'sortBy': !exists(json, 'sortBy') ? undefined : json['sortBy'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'camera': !exists(json, 'camera') ? undefined : SpatialSceneResponseDataSettingsCameraFromJSON(json['camera']),
    'overlay': !exists(json, 'overlay') ? undefined : json['overlay'],
  };
}

export function SpatialSceneResponseDataSettingsToJSON(value?: SpatialSceneResponseDataSettings | null): any {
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
    'camera': SpatialSceneResponseDataSettingsCameraToJSON(value.camera),
    'overlay': value.overlay,
  };
}

