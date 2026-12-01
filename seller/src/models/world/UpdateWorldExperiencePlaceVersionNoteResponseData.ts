import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperiencePlaceVersionNoteResponseData {
  id: string;
  number: number;
  notes: string;
}

export function UpdateWorldExperiencePlaceVersionNoteResponseDataFromJSON(json: any): UpdateWorldExperiencePlaceVersionNoteResponseData {
  return UpdateWorldExperiencePlaceVersionNoteResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePlaceVersionNoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceVersionNoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'number': json['number'],
    'notes': json['notes'],
  };
}

export function UpdateWorldExperiencePlaceVersionNoteResponseDataToJSON(value?: UpdateWorldExperiencePlaceVersionNoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'number': value.number,
    'notes': value.notes,
  };
}

