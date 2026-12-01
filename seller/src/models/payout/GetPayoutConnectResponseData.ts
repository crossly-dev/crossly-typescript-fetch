import { exists, mapValues } from '../../runtime.ts';
export interface GetPayoutConnectResponseData {
  status: string;
  defaultCountry?: string;
  accountSource: string;
  payoutsEnabled?: boolean;
  chargesEnabled?: boolean;
  /**
   * `capabilities.transfers === 'active'` — the capability every Crossly payout uses.
   */
  transfersActive?: boolean;
  detailsSubmitted?: boolean;
  taxReporting1099kReady?: boolean;
  /**
   * ISO 3166-1 alpha-2, upper case.
   */
  country?: string | null;
  agreement?: GetPayoutConnectResponseDataAgreementEnum;
  /**
   * Settlement currency, upper case (USD, GBP, EUR…).
   */
  defaultCurrency?: string | null;
  accountId?: string;
  payoutsSupported?: boolean;
  message?: string | null;
}

export enum GetPayoutConnectResponseDataAgreementEnum {
  Full = 'full',
  Recipient = 'recipient'
}

export function GetPayoutConnectResponseDataFromJSON(json: any): GetPayoutConnectResponseData {
  return GetPayoutConnectResponseDataFromJSONTyped(json, false);
}

export function GetPayoutConnectResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutConnectResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'defaultCountry': !exists(json, 'defaultCountry') ? undefined : json['defaultCountry'],
    'accountSource': json['accountSource'],
    'payoutsEnabled': !exists(json, 'payoutsEnabled') ? undefined : json['payoutsEnabled'],
    'chargesEnabled': !exists(json, 'chargesEnabled') ? undefined : json['chargesEnabled'],
    'transfersActive': !exists(json, 'transfersActive') ? undefined : json['transfersActive'],
    'detailsSubmitted': !exists(json, 'detailsSubmitted') ? undefined : json['detailsSubmitted'],
    'taxReporting1099kReady': !exists(json, 'taxReporting1099kReady') ? undefined : json['taxReporting1099kReady'],
    'country': !exists(json, 'country') ? undefined : json['country'],
    'agreement': !exists(json, 'agreement') ? undefined : json['agreement'],
    'defaultCurrency': !exists(json, 'defaultCurrency') ? undefined : json['defaultCurrency'],
    'accountId': !exists(json, 'accountId') ? undefined : json['accountId'],
    'payoutsSupported': !exists(json, 'payoutsSupported') ? undefined : json['payoutsSupported'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function GetPayoutConnectResponseDataToJSON(value?: GetPayoutConnectResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'defaultCountry': value.defaultCountry,
    'accountSource': value.accountSource,
    'payoutsEnabled': value.payoutsEnabled,
    'chargesEnabled': value.chargesEnabled,
    'transfersActive': value.transfersActive,
    'detailsSubmitted': value.detailsSubmitted,
    'taxReporting1099kReady': value.taxReporting1099kReady,
    'country': value.country,
    'agreement': value.agreement,
    'defaultCurrency': value.defaultCurrency,
    'accountId': value.accountId,
    'payoutsSupported': value.payoutsSupported,
    'message': value.message,
  };
}

