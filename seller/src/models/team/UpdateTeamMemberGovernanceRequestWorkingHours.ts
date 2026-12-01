import { exists, mapValues } from '../../runtime.ts';
/**
 * When they may work; null = any time.
 */
export interface UpdateTeamMemberGovernanceRequestWorkingHours {
  /**
   * IANA time zone ("America/New_York").
   */
  tz: string;
  /**
   * 0 = Sunday … 6 = Saturday: the days a window starts on.
   */
  days: Array<number>;
  /**
   * "HH:MM", 24-hour.
   */
  start: string;
  /**
   * "HH:MM", 24-hour; before `start` = an overnight window.
   */
  end: string;
}

export function UpdateTeamMemberGovernanceRequestWorkingHoursFromJSON(json: any): UpdateTeamMemberGovernanceRequestWorkingHours {
  return UpdateTeamMemberGovernanceRequestWorkingHoursFromJSONTyped(json, false);
}

export function UpdateTeamMemberGovernanceRequestWorkingHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamMemberGovernanceRequestWorkingHours {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tz': json['tz'],
    'days': json['days'],
    'start': json['start'],
    'end': json['end'],
  };
}

export function UpdateTeamMemberGovernanceRequestWorkingHoursToJSON(value?: UpdateTeamMemberGovernanceRequestWorkingHours | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tz': value.tz,
    'days': value.days,
    'start': value.start,
    'end': value.end,
  };
}

