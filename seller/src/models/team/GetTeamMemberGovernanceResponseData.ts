import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamMemberGovernanceResponseDataWorkingHours,
  GetTeamMemberGovernanceResponseDataWorkingHoursFromJSON,
  GetTeamMemberGovernanceResponseDataWorkingHoursFromJSONTyped,
  GetTeamMemberGovernanceResponseDataWorkingHoursToJSON,
} from './GetTeamMemberGovernanceResponseDataWorkingHours.ts';

export interface GetTeamMemberGovernanceResponseData {
  /**
   * ISO; null = no end date.
   */
  accessExpiresAt?: string | null;
  workingHours?: GetTeamMemberGovernanceResponseDataWorkingHours | null;
  /**
   * "Ends Dec 3, 2026" / "No end date".
   */
  accessSummary: string;
  /**
   * "Mon–Fri, 09:00–17:00 (America/New_York)" / "Any time".
   */
  hoursSummary: string;
  /**
   * Right now, by the seat's own rules (the business's two-step rule is on the security page).
   */
  state: GetTeamMemberGovernanceResponseDataStateEnum;
  /**
   * Only the owner changes them.
   */
  canManage: boolean;
}

export enum GetTeamMemberGovernanceResponseDataStateEnum {
  Active = 'active',
  AccessExpired = 'access_expired',
  OutsideWorkingHours = 'outside_working_hours'
}

export function GetTeamMemberGovernanceResponseDataFromJSON(json: any): GetTeamMemberGovernanceResponseData {
  return GetTeamMemberGovernanceResponseDataFromJSONTyped(json, false);
}

export function GetTeamMemberGovernanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberGovernanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accessExpiresAt': !exists(json, 'accessExpiresAt') ? undefined : json['accessExpiresAt'],
    'workingHours': !exists(json, 'workingHours') ? undefined : GetTeamMemberGovernanceResponseDataWorkingHoursFromJSON(json['workingHours']),
    'accessSummary': json['accessSummary'],
    'hoursSummary': json['hoursSummary'],
    'state': json['state'],
    'canManage': json['canManage'],
  };
}

export function GetTeamMemberGovernanceResponseDataToJSON(value?: GetTeamMemberGovernanceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accessExpiresAt': value.accessExpiresAt,
    'workingHours': GetTeamMemberGovernanceResponseDataWorkingHoursToJSON(value.workingHours),
    'accessSummary': value.accessSummary,
    'hoursSummary': value.hoursSummary,
    'state': value.state,
    'canManage': value.canManage,
  };
}

