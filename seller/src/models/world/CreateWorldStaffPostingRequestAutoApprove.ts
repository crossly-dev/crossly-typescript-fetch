import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffPostingRequestAutoApprove {
  minRep?: number | null;
  teamMembers?: boolean;
  previousWorkers?: boolean;
}

export function CreateWorldStaffPostingRequestAutoApproveFromJSON(json: any): CreateWorldStaffPostingRequestAutoApprove {
  return CreateWorldStaffPostingRequestAutoApproveFromJSONTyped(json, false);
}

export function CreateWorldStaffPostingRequestAutoApproveFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequestAutoApprove {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minRep': !exists(json, 'minRep') ? undefined : json['minRep'],
    'teamMembers': !exists(json, 'teamMembers') ? undefined : json['teamMembers'],
    'previousWorkers': !exists(json, 'previousWorkers') ? undefined : json['previousWorkers'],
  };
}

export function CreateWorldStaffPostingRequestAutoApproveToJSON(value?: CreateWorldStaffPostingRequestAutoApprove | null): any {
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

