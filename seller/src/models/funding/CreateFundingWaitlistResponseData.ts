import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingWaitlistResponseData {
  joinedAt: string;
  requestedAmountCents?: number | null;
  notifiedAt?: string | null;
}

export function CreateFundingWaitlistResponseDataFromJSON(json: any): CreateFundingWaitlistResponseData {
  return CreateFundingWaitlistResponseDataFromJSONTyped(json, false);
}

export function CreateFundingWaitlistResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingWaitlistResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'joinedAt': json['joinedAt'],
    'requestedAmountCents': !exists(json, 'requestedAmountCents') ? undefined : json['requestedAmountCents'],
    'notifiedAt': !exists(json, 'notifiedAt') ? undefined : json['notifiedAt'],
  };
}

export function CreateFundingWaitlistResponseDataToJSON(value?: CreateFundingWaitlistResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'joinedAt': value.joinedAt,
    'requestedAmountCents': value.requestedAmountCents,
    'notifiedAt': value.notifiedAt,
  };
}

