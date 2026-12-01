import { exists, mapValues } from '../../runtime.ts';
import {
  UpdatePolicyPresetApplicationRequestApplications,
  UpdatePolicyPresetApplicationRequestApplicationsFromJSON,
  UpdatePolicyPresetApplicationRequestApplicationsFromJSONTyped,
  UpdatePolicyPresetApplicationRequestApplicationsToJSON,
} from './UpdatePolicyPresetApplicationRequestApplications.ts';

export interface UpdatePolicyPresetApplicationRequest {
  applications: Array<UpdatePolicyPresetApplicationRequestApplications>;
}

export function UpdatePolicyPresetApplicationRequestFromJSON(json: any): UpdatePolicyPresetApplicationRequest {
  return UpdatePolicyPresetApplicationRequestFromJSONTyped(json, false);
}

export function UpdatePolicyPresetApplicationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyPresetApplicationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'applications': ((json['applications'] as Array<any>).map(UpdatePolicyPresetApplicationRequestApplicationsFromJSON)),
  };
}

export function UpdatePolicyPresetApplicationRequestToJSON(value?: UpdatePolicyPresetApplicationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'applications': ((value.applications as Array<any>).map(UpdatePolicyPresetApplicationRequestApplicationsToJSON)),
  };
}

