import { exists, mapValues } from '../../runtime.ts';
export interface GetPayoutWalletResponseDataOneOf1Status {
  status: GetPayoutWalletResponseDataOneOf1StatusStatusEnum;
  payoutsEnabled: boolean;
  chargesEnabled: boolean;
  /**
   * `capabilities.transfers === 'active'` — the capability every Crossly payout uses.
   */
  transfersActive: boolean;
  detailsSubmitted: boolean;
  taxReporting1099kReady: boolean;
  /**
   * ISO 3166-1 alpha-2, upper case.
   */
  country?: string | null;
  agreement: GetPayoutWalletResponseDataOneOf1StatusAgreementEnum;
  /**
   * Settlement currency, upper case (USD, GBP, EUR…).
   */
  defaultCurrency?: string | null;
}

export enum GetPayoutWalletResponseDataOneOf1StatusStatusEnum {
  Active = 'active',
  Pending = 'pending',
  Restricted = 'restricted',
  PayoutsUnavailable = 'payouts_unavailable'
}/**
*/
export enum GetPayoutWalletResponseDataOneOf1StatusAgreementEnum {
  Full = 'full',
  Recipient = 'recipient'
}

export function GetPayoutWalletResponseDataOneOf1StatusFromJSON(json: any): GetPayoutWalletResponseDataOneOf1Status {
  return GetPayoutWalletResponseDataOneOf1StatusFromJSONTyped(json, false);
}

export function GetPayoutWalletResponseDataOneOf1StatusFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponseDataOneOf1Status {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'payoutsEnabled': json['payoutsEnabled'],
    'chargesEnabled': json['chargesEnabled'],
    'transfersActive': json['transfersActive'],
    'detailsSubmitted': json['detailsSubmitted'],
    'taxReporting1099kReady': json['taxReporting1099kReady'],
    'country': !exists(json, 'country') ? undefined : json['country'],
    'agreement': json['agreement'],
    'defaultCurrency': !exists(json, 'defaultCurrency') ? undefined : json['defaultCurrency'],
  };
}

export function GetPayoutWalletResponseDataOneOf1StatusToJSON(value?: GetPayoutWalletResponseDataOneOf1Status | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'payoutsEnabled': value.payoutsEnabled,
    'chargesEnabled': value.chargesEnabled,
    'transfersActive': value.transfersActive,
    'detailsSubmitted': value.detailsSubmitted,
    'taxReporting1099kReady': value.taxReporting1099kReady,
    'country': value.country,
    'agreement': value.agreement,
    'defaultCurrency': value.defaultCurrency,
  };
}

