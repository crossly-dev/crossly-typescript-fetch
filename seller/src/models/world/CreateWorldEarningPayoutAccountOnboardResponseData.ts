import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldEarningPayoutAccountOnboardResponseData {
  url: string;
  country: string;
  agreement: CreateWorldEarningPayoutAccountOnboardResponseDataAgreementEnum;
  payoutsSupported: boolean;
}

export enum CreateWorldEarningPayoutAccountOnboardResponseDataAgreementEnum {
  Full = 'full',
  Recipient = 'recipient'
}

export function CreateWorldEarningPayoutAccountOnboardResponseDataFromJSON(json: any): CreateWorldEarningPayoutAccountOnboardResponseData {
  return CreateWorldEarningPayoutAccountOnboardResponseDataFromJSONTyped(json, false);
}

export function CreateWorldEarningPayoutAccountOnboardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldEarningPayoutAccountOnboardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'country': json['country'],
    'agreement': json['agreement'],
    'payoutsSupported': json['payoutsSupported'],
  };
}

export function CreateWorldEarningPayoutAccountOnboardResponseDataToJSON(value?: CreateWorldEarningPayoutAccountOnboardResponseData | null): any {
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
  };
}

