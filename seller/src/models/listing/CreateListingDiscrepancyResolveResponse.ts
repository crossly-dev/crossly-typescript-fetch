import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingDiscrepancyResolveResponse {
  ok: boolean;
  bulkJobId?: string | null;
}

export function CreateListingDiscrepancyResolveResponseFromJSON(json: any): CreateListingDiscrepancyResolveResponse {
  return CreateListingDiscrepancyResolveResponseFromJSONTyped(json, false);
}

export function CreateListingDiscrepancyResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDiscrepancyResolveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'bulkJobId': !exists(json, 'bulkJobId') ? undefined : json['bulkJobId'],
  };
}

export function CreateListingDiscrepancyResolveResponseToJSON(value?: CreateListingDiscrepancyResolveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'bulkJobId': value.bulkJobId,
  };
}

