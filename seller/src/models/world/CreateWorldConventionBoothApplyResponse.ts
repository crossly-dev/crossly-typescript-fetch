import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionBoothApplyResponse {
  exhibitorId: string;
  status: CreateWorldConventionBoothApplyResponseStatusEnum;
  boothKey?: string | null;
}

export enum CreateWorldConventionBoothApplyResponseStatusEnum {
  Accepted = 'accepted',
  Declined = 'declined',
  Applied = 'applied',
  Withdrawn = 'withdrawn',
  Invited = 'invited'
}

export function CreateWorldConventionBoothApplyResponseFromJSON(json: any): CreateWorldConventionBoothApplyResponse {
  return CreateWorldConventionBoothApplyResponseFromJSONTyped(json, false);
}

export function CreateWorldConventionBoothApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionBoothApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibitorId': json['exhibitorId'],
    'status': json['status'],
    'boothKey': !exists(json, 'boothKey') ? undefined : json['boothKey'],
  };
}

export function CreateWorldConventionBoothApplyResponseToJSON(value?: CreateWorldConventionBoothApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exhibitorId': value.exhibitorId,
    'status': value.status,
    'boothKey': value.boothKey,
  };
}

