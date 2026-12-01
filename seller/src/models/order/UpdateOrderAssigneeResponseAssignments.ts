import { exists, mapValues } from '../../runtime.ts';
export interface UpdateOrderAssigneeResponseAssignments {
  id: string;
  assigneeMemberId?: string | null;
}

export function UpdateOrderAssigneeResponseAssignmentsFromJSON(json: any): UpdateOrderAssigneeResponseAssignments {
  return UpdateOrderAssigneeResponseAssignmentsFromJSONTyped(json, false);
}

export function UpdateOrderAssigneeResponseAssignmentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOrderAssigneeResponseAssignments {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'assigneeMemberId': !exists(json, 'assigneeMemberId') ? undefined : json['assigneeMemberId'],
  };
}

export function UpdateOrderAssigneeResponseAssignmentsToJSON(value?: UpdateOrderAssigneeResponseAssignments | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'assigneeMemberId': value.assigneeMemberId,
  };
}

