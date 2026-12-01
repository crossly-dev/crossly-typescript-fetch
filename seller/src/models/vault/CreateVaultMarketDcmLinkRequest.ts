import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketDcmLinkRequest {
  accountRef: string;
  code: string;
  subaccountId?: string;
}

export function CreateVaultMarketDcmLinkRequestFromJSON(json: any): CreateVaultMarketDcmLinkRequest {
  return CreateVaultMarketDcmLinkRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketDcmLinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmLinkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountRef': json['accountRef'],
    'code': json['code'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
  };
}

export function CreateVaultMarketDcmLinkRequestToJSON(value?: CreateVaultMarketDcmLinkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountRef': value.accountRef,
    'code': value.code,
    'subaccountId': value.subaccountId,
  };
}

