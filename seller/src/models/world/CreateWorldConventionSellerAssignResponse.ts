import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionSellerAssignResponse {
  exhibitorId: string;
  boothKey?: string | null;
}

export function CreateWorldConventionSellerAssignResponseFromJSON(json: any): CreateWorldConventionSellerAssignResponse {
  return CreateWorldConventionSellerAssignResponseFromJSONTyped(json, false);
}

export function CreateWorldConventionSellerAssignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionSellerAssignResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibitorId': json['exhibitorId'],
    'boothKey': !exists(json, 'boothKey') ? undefined : json['boothKey'],
  };
}

export function CreateWorldConventionSellerAssignResponseToJSON(value?: CreateWorldConventionSellerAssignResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exhibitorId': value.exhibitorId,
    'boothKey': value.boothKey,
  };
}

