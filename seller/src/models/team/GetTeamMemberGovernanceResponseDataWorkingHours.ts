import { exists, mapValues } from '../../runtime.ts';
export interface GetTeamMemberGovernanceResponseDataWorkingHours {
  /**
   * IANA time zone the hours are in ("America/New_York").
   */
  tz: string;
  /**
   * The days a window STARTS on, sorted, at least one.
   */
  days: Array<any>;
  /**
   * "HH:MM", 24-hour.
   */
  start: string;
  /**
   * "HH:MM", 24-hour; before `start` = the window ends the next day. Never equal to `start`.
   */
  end: string;
}

export function GetTeamMemberGovernanceResponseDataWorkingHoursFromJSON(json: any): GetTeamMemberGovernanceResponseDataWorkingHours {
  return GetTeamMemberGovernanceResponseDataWorkingHoursFromJSONTyped(json, false);
}

export function GetTeamMemberGovernanceResponseDataWorkingHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberGovernanceResponseDataWorkingHours {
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

export function GetTeamMemberGovernanceResponseDataWorkingHoursToJSON(value?: GetTeamMemberGovernanceResponseDataWorkingHours | null): any {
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

