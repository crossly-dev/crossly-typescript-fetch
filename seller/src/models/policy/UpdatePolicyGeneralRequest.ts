import { exists, mapValues } from '../../runtime.ts';
import {
  UpdatePolicyGeneralRequestVacation,
  UpdatePolicyGeneralRequestVacationFromJSON,
  UpdatePolicyGeneralRequestVacationFromJSONTyped,
  UpdatePolicyGeneralRequestVacationToJSON,
} from './UpdatePolicyGeneralRequestVacation.ts';

export interface UpdatePolicyGeneralRequest {
  vacation: UpdatePolicyGeneralRequestVacation;
}

export function UpdatePolicyGeneralRequestFromJSON(json: any): UpdatePolicyGeneralRequest {
  return UpdatePolicyGeneralRequestFromJSONTyped(json, false);
}

export function UpdatePolicyGeneralRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyGeneralRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vacation': UpdatePolicyGeneralRequestVacationFromJSON(json['vacation']),
  };
}

export function UpdatePolicyGeneralRequestToJSON(value?: UpdatePolicyGeneralRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vacation': UpdatePolicyGeneralRequestVacationToJSON(value.vacation),
  };
}

