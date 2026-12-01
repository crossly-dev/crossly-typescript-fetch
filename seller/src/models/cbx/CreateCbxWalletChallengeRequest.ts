import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxWalletChallengeRequest {
  subjectId: string;
  address: string;
}

export function CreateCbxWalletChallengeRequestFromJSON(json: any): CreateCbxWalletChallengeRequest {
  return CreateCbxWalletChallengeRequestFromJSONTyped(json, false);
}

export function CreateCbxWalletChallengeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletChallengeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'address': json['address'],
  };
}

export function CreateCbxWalletChallengeRequestToJSON(value?: CreateCbxWalletChallengeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'address': value.address,
  };
}

