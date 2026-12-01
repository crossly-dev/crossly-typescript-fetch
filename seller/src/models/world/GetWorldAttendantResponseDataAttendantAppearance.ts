import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAttendantResponseDataAttendantAppearanceColours,
  GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSON,
  GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSONTyped,
  GetWorldAttendantResponseDataAttendantAppearanceColoursToJSON,
} from './GetWorldAttendantResponseDataAttendantAppearanceColours.ts';

export interface GetWorldAttendantResponseDataAttendantAppearance {
  avatarModel: string;
  outfit: string;
  colours: GetWorldAttendantResponseDataAttendantAppearanceColours;
}

export function GetWorldAttendantResponseDataAttendantAppearanceFromJSON(json: any): GetWorldAttendantResponseDataAttendantAppearance {
  return GetWorldAttendantResponseDataAttendantAppearanceFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantAppearanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantAppearance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'avatarModel': json['avatarModel'],
    'outfit': json['outfit'],
    'colours': GetWorldAttendantResponseDataAttendantAppearanceColoursFromJSON(json['colours']),
  };
}

export function GetWorldAttendantResponseDataAttendantAppearanceToJSON(value?: GetWorldAttendantResponseDataAttendantAppearance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'avatarModel': value.avatarModel,
    'outfit': value.outfit,
    'colours': GetWorldAttendantResponseDataAttendantAppearanceColoursToJSON(value.colours),
  };
}

