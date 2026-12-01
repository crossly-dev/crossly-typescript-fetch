import { exists, mapValues } from '../../runtime.ts';
export interface DeleteShowroomResponseData {
  archived: boolean;
  showroomId: string;
}

export function DeleteShowroomResponseDataFromJSON(json: any): DeleteShowroomResponseData {
  return DeleteShowroomResponseDataFromJSONTyped(json, false);
}

export function DeleteShowroomResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteShowroomResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'archived': json['archived'],
    'showroomId': json['showroomId'],
  };
}

export function DeleteShowroomResponseDataToJSON(value?: DeleteShowroomResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'archived': value.archived,
    'showroomId': value.showroomId,
  };
}

