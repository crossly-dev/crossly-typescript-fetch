import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldWorkMineResponseDataApplicationsPosting,
  GetWorldWorkMineResponseDataApplicationsPostingFromJSON,
  GetWorldWorkMineResponseDataApplicationsPostingFromJSONTyped,
  GetWorldWorkMineResponseDataApplicationsPostingToJSON,
} from './GetWorldWorkMineResponseDataApplicationsPosting.ts';

export interface GetWorldWorkMineResponseDataApplications {
  id: string;
  status: string;
  appliedAt: string;
  posting: GetWorldWorkMineResponseDataApplicationsPosting;
}

export function GetWorldWorkMineResponseDataApplicationsFromJSON(json: any): GetWorldWorkMineResponseDataApplications {
  return GetWorldWorkMineResponseDataApplicationsFromJSONTyped(json, false);
}

export function GetWorldWorkMineResponseDataApplicationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataApplications {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'appliedAt': json['appliedAt'],
    'posting': GetWorldWorkMineResponseDataApplicationsPostingFromJSON(json['posting']),
  };
}

export function GetWorldWorkMineResponseDataApplicationsToJSON(value?: GetWorldWorkMineResponseDataApplications | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'appliedAt': value.appliedAt,
    'posting': GetWorldWorkMineResponseDataApplicationsPostingToJSON(value.posting),
  };
}

