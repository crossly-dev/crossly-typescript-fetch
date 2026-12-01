import { exists, mapValues } from '../../runtime.ts';
import {
  GetSponsoredAdBillingResponseDataAccountRails,
  GetSponsoredAdBillingResponseDataAccountRailsFromJSON,
  GetSponsoredAdBillingResponseDataAccountRailsFromJSONTyped,
  GetSponsoredAdBillingResponseDataAccountRailsToJSON,
} from './GetSponsoredAdBillingResponseDataAccountRails.ts';

export interface GetSponsoredAdBillingResponseDataAccount {
  snapshotAt?: string | null;
  grantedCents?: number | null;
  earnedCents?: number | null;
  /**
   * Total headroom across the effective rails.
   */
  spendableCents: number;
  unbilledCents: number;
  availableCents: number;
  cbxStatus: GetSponsoredAdBillingResponseDataAccountCbxStatusEnum;
  cashBalanceCents: number;
  cashCreditCents: number;
  cbxSpendableCents: number;
  rails: GetSponsoredAdBillingResponseDataAccountRails;
}

export enum GetSponsoredAdBillingResponseDataAccountCbxStatusEnum {
  Live = 'live',
  NotSetUp = 'not_set_up'
}

export function GetSponsoredAdBillingResponseDataAccountFromJSON(json: any): GetSponsoredAdBillingResponseDataAccount {
  return GetSponsoredAdBillingResponseDataAccountFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataAccount {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'snapshotAt': !exists(json, 'snapshotAt') ? undefined : json['snapshotAt'],
    'grantedCents': !exists(json, 'grantedCents') ? undefined : json['grantedCents'],
    'earnedCents': !exists(json, 'earnedCents') ? undefined : json['earnedCents'],
    'spendableCents': json['spendableCents'],
    'unbilledCents': json['unbilledCents'],
    'availableCents': json['availableCents'],
    'cbxStatus': json['cbxStatus'],
    'cashBalanceCents': json['cashBalanceCents'],
    'cashCreditCents': json['cashCreditCents'],
    'cbxSpendableCents': json['cbxSpendableCents'],
    'rails': GetSponsoredAdBillingResponseDataAccountRailsFromJSON(json['rails']),
  };
}

export function GetSponsoredAdBillingResponseDataAccountToJSON(value?: GetSponsoredAdBillingResponseDataAccount | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'snapshotAt': value.snapshotAt,
    'grantedCents': value.grantedCents,
    'earnedCents': value.earnedCents,
    'spendableCents': value.spendableCents,
    'unbilledCents': value.unbilledCents,
    'availableCents': value.availableCents,
    'cbxStatus': value.cbxStatus,
    'cashBalanceCents': value.cashBalanceCents,
    'cashCreditCents': value.cashCreditCents,
    'cbxSpendableCents': value.cbxSpendableCents,
    'rails': GetSponsoredAdBillingResponseDataAccountRailsToJSON(value.rails),
  };
}

