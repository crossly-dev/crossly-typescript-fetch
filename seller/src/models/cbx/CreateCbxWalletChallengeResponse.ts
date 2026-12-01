import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxWalletChallengeResponseData,
  CreateCbxWalletChallengeResponseDataFromJSON,
  CreateCbxWalletChallengeResponseDataFromJSONTyped,
  CreateCbxWalletChallengeResponseDataToJSON,
} from './CreateCbxWalletChallengeResponseData.ts';

export interface CreateCbxWalletChallengeResponse {
  data: CreateCbxWalletChallengeResponseData;
}

export function CreateCbxWalletChallengeResponseFromJSON(json: any): CreateCbxWalletChallengeResponse {
  return CreateCbxWalletChallengeResponseFromJSONTyped(json, false);
}

export function CreateCbxWalletChallengeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletChallengeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxWalletChallengeResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxWalletChallengeResponseToJSON(value?: CreateCbxWalletChallengeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxWalletChallengeResponseDataToJSON(value.data),
  };
}

