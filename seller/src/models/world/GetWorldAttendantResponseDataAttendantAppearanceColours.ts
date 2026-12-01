import { exists, mapValues } from '../../runtime.ts';
/**
 * #rrggbb
 */
export interface GetWorldAttendantResponseDataAttendantAppearanceColours {
  primary: string;
  accent: string;
}

export function GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSON(json: any): GetWorldAttendantResponseDataAttendantAppearanceColours {
  return GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantAppearanceColours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'primary': json['primary'],
    'accent': json['accent'],
  };
}

export function GetWorldAttendantResponseDataAttendantAppearanceColoursToJSON(value?: GetWorldAttendantResponseDataAttendantAppearanceColours | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'primary': value.primary,
    'accent': value.accent,
  };
}

