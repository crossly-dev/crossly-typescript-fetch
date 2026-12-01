import { exists, mapValues } from '../../runtime.ts';
export interface GetDepartmentResponse {
  departments: Array<string>;
}

export function GetDepartmentResponseFromJSON(json: any): GetDepartmentResponse {
  return GetDepartmentResponseFromJSONTyped(json, false);
}

export function GetDepartmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDepartmentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'departments': json['departments'],
  };
}

export function GetDepartmentResponseToJSON(value?: GetDepartmentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'departments': value.departments,
  };
}

