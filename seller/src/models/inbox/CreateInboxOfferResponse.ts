import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxOfferResponse {
  jobId: string;
}

export function CreateInboxOfferResponseFromJSON(json: any): CreateInboxOfferResponse {
  return CreateInboxOfferResponseFromJSONTyped(json, false);
}

export function CreateInboxOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jobId': json['jobId'],
  };
}

export function CreateInboxOfferResponseToJSON(value?: CreateInboxOfferResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'jobId': value.jobId,
  };
}

