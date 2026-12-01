import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxAdCreditSpendRequest {
  cents: number;
  externalId: string;
  memo?: string;
}

export function CreateCbxAdCreditSpendRequestFromJSON(json: any): CreateCbxAdCreditSpendRequest {
  return CreateCbxAdCreditSpendRequestFromJSONTyped(json, false);
}

export function CreateCbxAdCreditSpendRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditSpendRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': json['cents'],
    'externalId': json['externalId'],
    'memo': !exists(json, 'memo') ? undefined : json['memo'],
  };
}

export function CreateCbxAdCreditSpendRequestToJSON(value?: CreateCbxAdCreditSpendRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'externalId': value.externalId,
    'memo': value.memo,
  };
}

