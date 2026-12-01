import { exists, mapValues } from '../../runtime.ts';
export interface CreatePayoutConnectOnboardResponseData {
  url: string;
  country: string;
  agreement: CreatePayoutConnectOnboardResponseDataAgreementEnum;
  payoutsSupported: boolean;
  accountSource: string;
}

export enum CreatePayoutConnectOnboardResponseDataAgreementEnum {
  Full = 'full',
  Recipient = 'recipient'
}

export function CreatePayoutConnectOnboardResponseDataFromJSON(json: any): CreatePayoutConnectOnboardResponseData {
  return CreatePayoutConnectOnboardResponseDataFromJSONTyped(json, false);
}

export function CreatePayoutConnectOnboardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutConnectOnboardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'country': json['country'],
    'agreement': json['agreement'],
    'payoutsSupported': json['payoutsSupported'],
    'accountSource': json['accountSource'],
  };
}

export function CreatePayoutConnectOnboardResponseDataToJSON(value?: CreatePayoutConnectOnboardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'country': value.country,
    'agreement': value.agreement,
    'payoutsSupported': value.payoutsSupported,
    'accountSource': value.accountSource,
  };
}

