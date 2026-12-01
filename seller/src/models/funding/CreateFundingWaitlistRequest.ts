import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingWaitlistRequest {
  requestedAmountCents?: number | null;
}

export function CreateFundingWaitlistRequestFromJSON(json: any): CreateFundingWaitlistRequest {
  return CreateFundingWaitlistRequestFromJSONTyped(json, false);
}

export function CreateFundingWaitlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingWaitlistRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requestedAmountCents': !exists(json, 'requestedAmountCents') ? undefined : json['requestedAmountCents'],
  };
}

export function CreateFundingWaitlistRequestToJSON(value?: CreateFundingWaitlistRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requestedAmountCents': value.requestedAmountCents,
  };
}

