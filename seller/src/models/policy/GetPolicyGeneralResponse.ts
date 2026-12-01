import { exists, mapValues } from '../../runtime.ts';
import {
  GetPolicyGeneralResponseVacation,
  GetPolicyGeneralResponseVacationFromJSON,
  GetPolicyGeneralResponseVacationFromJSONTyped,
  GetPolicyGeneralResponseVacationToJSON,
} from './GetPolicyGeneralResponseVacation.ts';

export interface GetPolicyGeneralResponse {
  vacation: GetPolicyGeneralResponseVacation;
}

export function GetPolicyGeneralResponseFromJSON(json: any): GetPolicyGeneralResponse {
  return GetPolicyGeneralResponseFromJSONTyped(json, false);
}

export function GetPolicyGeneralResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyGeneralResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vacation': GetPolicyGeneralResponseVacationFromJSON(json['vacation']),
  };
}

export function GetPolicyGeneralResponseToJSON(value?: GetPolicyGeneralResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vacation': GetPolicyGeneralResponseVacationToJSON(value.vacation),
  };
}

