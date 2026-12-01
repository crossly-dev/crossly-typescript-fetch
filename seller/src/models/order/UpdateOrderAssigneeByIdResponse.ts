import { exists, mapValues } from '../../runtime.ts';
export interface UpdateOrderAssigneeByIdResponse {
  id: string;
  assigneeMemberId?: string | null;
  changed: boolean;
}

export function UpdateOrderAssigneeByIdResponseFromJSON(json: any): UpdateOrderAssigneeByIdResponse {
  return UpdateOrderAssigneeByIdResponseFromJSONTyped(json, false);
}

export function UpdateOrderAssigneeByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOrderAssigneeByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'assigneeMemberId': !exists(json, 'assigneeMemberId') ? undefined : json['assigneeMemberId'],
    'changed': json['changed'],
  };
}

export function UpdateOrderAssigneeByIdResponseToJSON(value?: UpdateOrderAssigneeByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'assigneeMemberId': value.assigneeMemberId,
    'changed': value.changed,
  };
}

