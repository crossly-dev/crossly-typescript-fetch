import { exists, mapValues } from '../../runtime.ts';
export interface WorldStaffPostingResponseDataAutoApprove {
  /**
   * Approve an applicant whose worker reputation is at least this many tenths of a star (42 = 4.2).
   */
  minRep?: number | null;
  /**
   * Approve the employer's own team members straight away.
   */
  teamMembers?: boolean | null;
  /**
   * Approve people who have worked a shift for this employer before (and were not a no-show).
   */
  previousWorkers?: boolean | null;
}

export function WorldStaffPostingResponseDataAutoApproveFromJSON(json: any): WorldStaffPostingResponseDataAutoApprove {
  return WorldStaffPostingResponseDataAutoApproveFromJSONTyped(json, false);
}

export function WorldStaffPostingResponseDataAutoApproveFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldStaffPostingResponseDataAutoApprove {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minRep': !exists(json, 'minRep') ? undefined : json['minRep'],
    'teamMembers': !exists(json, 'teamMembers') ? undefined : json['teamMembers'],
    'previousWorkers': !exists(json, 'previousWorkers') ? undefined : json['previousWorkers'],
  };
}

export function WorldStaffPostingResponseDataAutoApproveToJSON(value?: WorldStaffPostingResponseDataAutoApprove | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minRep': value.minRep,
    'teamMembers': value.teamMembers,
    'previousWorkers': value.previousWorkers,
  };
}

