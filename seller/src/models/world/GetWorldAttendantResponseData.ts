import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAttendantResponseDataAiKey,
  GetWorldAttendantResponseDataAiKeyFromJSON,
  GetWorldAttendantResponseDataAiKeyFromJSONTyped,
  GetWorldAttendantResponseDataAiKeyToJSON,
} from './GetWorldAttendantResponseDataAiKey.ts';
import {
  GetWorldAttendantResponseDataAttendant,
  GetWorldAttendantResponseDataAttendantFromJSON,
  GetWorldAttendantResponseDataAttendantFromJSONTyped,
  GetWorldAttendantResponseDataAttendantToJSON,
} from './GetWorldAttendantResponseDataAttendant.ts';

export interface GetWorldAttendantResponseData {
  attendant?: GetWorldAttendantResponseDataAttendant | null;
  aiKey: GetWorldAttendantResponseDataAiKey;
}

export function GetWorldAttendantResponseDataFromJSON(json: any): GetWorldAttendantResponseData {
  return GetWorldAttendantResponseDataFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'attendant': !exists(json, 'attendant') ? undefined : GetWorldAttendantResponseDataAttendantFromJSON(json['attendant']),
    'aiKey': GetWorldAttendantResponseDataAiKeyFromJSON(json['aiKey']),
  };
}

export function GetWorldAttendantResponseDataToJSON(value?: GetWorldAttendantResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'attendant': GetWorldAttendantResponseDataAttendantToJSON(value.attendant),
    'aiKey': GetWorldAttendantResponseDataAiKeyToJSON(value.aiKey),
  };
}

