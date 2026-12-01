import { exists, mapValues } from '../../runtime.ts';
export interface GetGenderResponse {
  genders: Array<string>;
}

export function GetGenderResponseFromJSON(json: any): GetGenderResponse {
  return GetGenderResponseFromJSONTyped(json, false);
}

export function GetGenderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGenderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'genders': json['genders'],
  };
}

export function GetGenderResponseToJSON(value?: GetGenderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'genders': value.genders,
  };
}

