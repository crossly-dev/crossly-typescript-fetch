import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionSellerAssignRequest {
  exhibitorId: string;
  boothKey: string;
}

export function CreateWorldConventionSellerAssignRequestFromJSON(json: any): CreateWorldConventionSellerAssignRequest {
  return CreateWorldConventionSellerAssignRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionSellerAssignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionSellerAssignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibitorId': json['exhibitorId'],
    'boothKey': json['boothKey'],
  };
}

export function CreateWorldConventionSellerAssignRequestToJSON(value?: CreateWorldConventionSellerAssignRequest | null): any {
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

