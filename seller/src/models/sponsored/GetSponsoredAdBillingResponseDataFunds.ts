import { exists, mapValues } from '../../runtime.ts';
import {
  GetSponsoredAdBillingResponseDataFundsCash,
  GetSponsoredAdBillingResponseDataFundsCashFromJSON,
  GetSponsoredAdBillingResponseDataFundsCashFromJSONTyped,
  GetSponsoredAdBillingResponseDataFundsCashToJSON,
} from './GetSponsoredAdBillingResponseDataFundsCash.ts';
import {
  GetSponsoredAdBillingResponseDataFundsCbx,
  GetSponsoredAdBillingResponseDataFundsCbxFromJSON,
  GetSponsoredAdBillingResponseDataFundsCbxFromJSONTyped,
  GetSponsoredAdBillingResponseDataFundsCbxToJSON,
} from './GetSponsoredAdBillingResponseDataFundsCbx.ts';
import {
  GetSponsoredAdBillingResponseDataFundsRails,
  GetSponsoredAdBillingResponseDataFundsRailsFromJSON,
  GetSponsoredAdBillingResponseDataFundsRailsFromJSONTyped,
  GetSponsoredAdBillingResponseDataFundsRailsToJSON,
} from './GetSponsoredAdBillingResponseDataFundsRails.ts';

export interface GetSponsoredAdBillingResponseDataFunds {
  rails: GetSponsoredAdBillingResponseDataFundsRails;
  cash?: GetSponsoredAdBillingResponseDataFundsCash | null;
  cbx?: GetSponsoredAdBillingResponseDataFundsCbx | null;
  unbilledCents: number;
  availableCents: number;
  snapshotAt?: string | null;
  campaignsWaitingForFunds: number;
  boostFeesCents: number;
}

export function GetSponsoredAdBillingResponseDataFundsFromJSON(json: any): GetSponsoredAdBillingResponseDataFunds {
  return GetSponsoredAdBillingResponseDataFundsFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingResponseDataFundsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFunds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rails': GetSponsoredAdBillingResponseDataFundsRailsFromJSON(json['rails']),
    'cash': !exists(json, 'cash') ? undefined : GetSponsoredAdBillingResponseDataFundsCashFromJSON(json['cash']),
    'cbx': !exists(json, 'cbx') ? undefined : GetSponsoredAdBillingResponseDataFundsCbxFromJSON(json['cbx']),
    'unbilledCents': json['unbilledCents'],
    'availableCents': json['availableCents'],
    'snapshotAt': !exists(json, 'snapshotAt') ? undefined : json['snapshotAt'],
    'campaignsWaitingForFunds': json['campaignsWaitingForFunds'],
    'boostFeesCents': json['boostFeesCents'],
  };
}

export function GetSponsoredAdBillingResponseDataFundsToJSON(value?: GetSponsoredAdBillingResponseDataFunds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rails': GetSponsoredAdBillingResponseDataFundsRailsToJSON(value.rails),
    'cash': GetSponsoredAdBillingResponseDataFundsCashToJSON(value.cash),
    'cbx': GetSponsoredAdBillingResponseDataFundsCbxToJSON(value.cbx),
    'unbilledCents': value.unbilledCents,
    'availableCents': value.availableCents,
    'snapshotAt': value.snapshotAt,
    'campaignsWaitingForFunds': value.campaignsWaitingForFunds,
    'boostFeesCents': value.boostFeesCents,
  };
}

