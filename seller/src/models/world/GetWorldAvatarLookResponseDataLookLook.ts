import { exists, mapValues } from '../../runtime.ts';
/**
 * The handle they chose; null when they chose to stay anonymous.
 */
export interface GetWorldAvatarLookResponseDataLookLook {
  /**
   * Index into `PRESENCE_TONES`.
   */
  tone: number;
  /**
   * Index into `PRESENCE_ROLES`.
   */
  role: number;
}

export function GetWorldAvatarLookResponseDataLookLookFromJSON(json: any): GetWorldAvatarLookResponseDataLookLook {
  return GetWorldAvatarLookResponseDataLookLookFromJSONTyped(json, false);
}

export function GetWorldAvatarLookResponseDataLookLookFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLookResponseDataLookLook {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tone': json['tone'],
    'role': json['role'],
  };
}

export function GetWorldAvatarLookResponseDataLookLookToJSON(value?: GetWorldAvatarLookResponseDataLookLook | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tone': value.tone,
    'role': value.role,
  };
}

