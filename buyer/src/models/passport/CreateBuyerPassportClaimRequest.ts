import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerPassportClaimRequest {
  tagUid?: string;
  transferCode?: string;
}

export function CreateBuyerPassportClaimRequestFromJSON(json: any): CreateBuyerPassportClaimRequest {
  return CreateBuyerPassportClaimRequestFromJSONTyped(json, false);
}

export function CreateBuyerPassportClaimRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPassportClaimRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tagUid': !exists(json, 'tagUid') ? undefined : json['tagUid'],
    'transferCode': !exists(json, 'transferCode') ? undefined : json['transferCode'],
  };
}

export function CreateBuyerPassportClaimRequestToJSON(value?: CreateBuyerPassportClaimRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tagUid': value.tagUid,
    'transferCode': value.transferCode,
  };
}

