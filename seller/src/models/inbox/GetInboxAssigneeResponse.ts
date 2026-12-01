import { exists, mapValues } from '../../runtime.ts';
import {
  GetInboxAssigneeResponseAssignees,
  GetInboxAssigneeResponseAssigneesFromJSON,
  GetInboxAssigneeResponseAssigneesFromJSONTyped,
  GetInboxAssigneeResponseAssigneesToJSON,
} from './GetInboxAssigneeResponseAssignees.ts';

export interface GetInboxAssigneeResponse {
  assignees: Array<GetInboxAssigneeResponseAssignees>;
}

export function GetInboxAssigneeResponseFromJSON(json: any): GetInboxAssigneeResponse {
  return GetInboxAssigneeResponseFromJSONTyped(json, false);
}

export function GetInboxAssigneeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxAssigneeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assignees': ((json['assignees'] as Array<any>).map(GetInboxAssigneeResponseAssigneesFromJSON)),
  };
}

export function GetInboxAssigneeResponseToJSON(value?: GetInboxAssigneeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'assignees': ((value.assignees as Array<any>).map(GetInboxAssigneeResponseAssigneesToJSON)),
  };
}

