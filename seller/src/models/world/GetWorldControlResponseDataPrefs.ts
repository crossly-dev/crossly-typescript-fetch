import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldControlResponseDataPrefs {
  /**
   * Multiplies the look rate (drag to look). 0.5 - 2.
   */
  lookSensitivity: number;
  /**
   * Drag up looks down (both axes flip, as the orbit camera turns as one).
   */
  invertLook: boolean;
  stickSize: GetWorldControlResponseDataPrefsStickSizeEnum;
  /**
   * The stick on the right thumb, look on the left.
   */
  leftHanded: boolean;
  /**
   * How far the camera sits behind you by default (walls still pull it in).
   */
  cameraDistance: GetWorldControlResponseDataPrefsCameraDistanceEnum;
  /**
   * No look inertia, no auto-recentre swing, gentler zoom: for motion sensitivity.
   */
  reduceCameraMotion: boolean;
  /**
   * Tap the floor to walk there.
   */
  tapToWalk: boolean;
  /**
   * Short vibrations on arrival and interactions, where the device has them.
   */
  haptics: boolean;
}

export enum GetWorldControlResponseDataPrefsStickSizeEnum {
  Small = 'small',
  Large = 'large',
  Medium = 'medium'
}/**
*/
export enum GetWorldControlResponseDataPrefsCameraDistanceEnum {
  Close = 'close',
  Normal = 'normal',
  Far = 'far'
}

export function GetWorldControlResponseDataPrefsFromJSON(json: any): GetWorldControlResponseDataPrefs {
  return GetWorldControlResponseDataPrefsFromJSONTyped(json, false);
}

export function GetWorldControlResponseDataPrefsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldControlResponseDataPrefs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lookSensitivity': json['lookSensitivity'],
    'invertLook': json['invertLook'],
    'stickSize': json['stickSize'],
    'leftHanded': json['leftHanded'],
    'cameraDistance': json['cameraDistance'],
    'reduceCameraMotion': json['reduceCameraMotion'],
    'tapToWalk': json['tapToWalk'],
    'haptics': json['haptics'],
  };
}

export function GetWorldControlResponseDataPrefsToJSON(value?: GetWorldControlResponseDataPrefs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lookSensitivity': value.lookSensitivity,
    'invertLook': value.invertLook,
    'stickSize': value.stickSize,
    'leftHanded': value.leftHanded,
    'cameraDistance': value.cameraDistance,
    'reduceCameraMotion': value.reduceCameraMotion,
    'tapToWalk': value.tapToWalk,
    'haptics': value.haptics,
  };
}

