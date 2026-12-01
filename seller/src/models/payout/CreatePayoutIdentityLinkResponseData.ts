import { exists, mapValues } from '../../runtime.ts';
export interface CreatePayoutIdentityLinkResponseData {
  url: string;
  type: CreatePayoutIdentityLinkResponseDataTypeEnum;
  expiresAt: string;
  accountSource: CreatePayoutIdentityLinkResponseDataAccountSourceEnum;
}

export enum CreatePayoutIdentityLinkResponseDataTypeEnum {
  Onboarding = 'account_onboarding',
  Update = 'account_update'
}/**
*/
export enum CreatePayoutIdentityLinkResponseDataAccountSourceEnum {
  Store = 'store',
  Owner = 'owner'
}

export function CreatePayoutIdentityLinkResponseDataFromJSON(json: any): CreatePayoutIdentityLinkResponseData {
  return CreatePayoutIdentityLinkResponseDataFromJSONTyped(json, false);
}

export function CreatePayoutIdentityLinkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutIdentityLinkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'type': json['type'],
    'expiresAt': json['expiresAt'],
    'accountSource': json['accountSource'],
  };
}

export function CreatePayoutIdentityLinkResponseDataToJSON(value?: CreatePayoutIdentityLinkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'type': value.type,
    'expiresAt': value.expiresAt,
    'accountSource': value.accountSource,
  };
}

