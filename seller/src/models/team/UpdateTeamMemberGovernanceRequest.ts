import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateTeamMemberGovernanceRequestWorkingHours,
  UpdateTeamMemberGovernanceRequestWorkingHoursFromJSON,
  UpdateTeamMemberGovernanceRequestWorkingHoursFromJSONTyped,
  UpdateTeamMemberGovernanceRequestWorkingHoursToJSON,
} from './UpdateTeamMemberGovernanceRequestWorkingHours.ts';

export interface UpdateTeamMemberGovernanceRequest {
  /**
   * When their access ends (ISO 8601, in the future); null = no end date.
   */
  accessExpiresAt?: string | null;
  workingHours?: UpdateTeamMemberGovernanceRequestWorkingHours | null;
}

export function UpdateTeamMemberGovernanceRequestFromJSON(json: any): UpdateTeamMemberGovernanceRequest {
  return UpdateTeamMemberGovernanceRequestFromJSONTyped(json, false);
}

export function UpdateTeamMemberGovernanceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamMemberGovernanceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accessExpiresAt': !exists(json, 'accessExpiresAt') ? undefined : json['accessExpiresAt'],
    'workingHours': !exists(json, 'workingHours') ? undefined : UpdateTeamMemberGovernanceRequestWorkingHoursFromJSON(json['workingHours']),
  };
}

export function UpdateTeamMemberGovernanceRequestToJSON(value?: UpdateTeamMemberGovernanceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accessExpiresAt': value.accessExpiresAt,
    'workingHours': UpdateTeamMemberGovernanceRequestWorkingHoursToJSON(value.workingHours),
  };
}

