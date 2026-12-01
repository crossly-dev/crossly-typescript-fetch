import { exists, mapValues } from '../../runtime.ts';
import {
  GetSponsoredAdBillingStatementResponseDataCharges,
  GetSponsoredAdBillingStatementResponseDataChargesFromJSON,
  GetSponsoredAdBillingStatementResponseDataChargesFromJSONTyped,
  GetSponsoredAdBillingStatementResponseDataChargesToJSON,
} from './GetSponsoredAdBillingStatementResponseDataCharges.ts';
import {
  GetSponsoredAdBillingStatementResponseDataSpendByCampaign,
  GetSponsoredAdBillingStatementResponseDataSpendByCampaignFromJSON,
  GetSponsoredAdBillingStatementResponseDataSpendByCampaignFromJSONTyped,
  GetSponsoredAdBillingStatementResponseDataSpendByCampaignToJSON,
} from './GetSponsoredAdBillingStatementResponseDataSpendByCampaign.ts';
import {
  GetSponsoredAdBillingStatementResponseDataTopups,
  GetSponsoredAdBillingStatementResponseDataTopupsFromJSON,
  GetSponsoredAdBillingStatementResponseDataTopupsFromJSONTyped,
  GetSponsoredAdBillingStatementResponseDataTopupsToJSON,
} from './GetSponsoredAdBillingStatementResponseDataTopups.ts';

export interface GetSponsoredAdBillingStatementResponseData {
  number: string;
  month: string;
  openingCents: number;
  closingCents: number;
  topups: Array<GetSponsoredAdBillingStatementResponseDataTopups>;
  spendByCampaign: Array<GetSponsoredAdBillingStatementResponseDataSpendByCampaign>;
  charges: GetSponsoredAdBillingStatementResponseDataCharges;
  creditsCents: number;
  refundsCents: number;
  boostFeesCents: number;
}

export function GetSponsoredAdBillingStatementResponseDataFromJSON(json: any): GetSponsoredAdBillingStatementResponseData {
  return GetSponsoredAdBillingStatementResponseDataFromJSONTyped(json, false);
}

export function GetSponsoredAdBillingStatementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingStatementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'number': json['number'],
    'month': json['month'],
    'openingCents': json['openingCents'],
    'closingCents': json['closingCents'],
    'topups': ((json['topups'] as Array<any>).map(GetSponsoredAdBillingStatementResponseDataTopupsFromJSON)),
    'spendByCampaign': ((json['spendByCampaign'] as Array<any>).map(GetSponsoredAdBillingStatementResponseDataSpendByCampaignFromJSON)),
    'charges': GetSponsoredAdBillingStatementResponseDataChargesFromJSON(json['charges']),
    'creditsCents': json['creditsCents'],
    'refundsCents': json['refundsCents'],
    'boostFeesCents': json['boostFeesCents'],
  };
}

export function GetSponsoredAdBillingStatementResponseDataToJSON(value?: GetSponsoredAdBillingStatementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'number': value.number,
    'month': value.month,
    'openingCents': value.openingCents,
    'closingCents': value.closingCents,
    'topups': ((value.topups as Array<any>).map(GetSponsoredAdBillingStatementResponseDataTopupsToJSON)),
    'spendByCampaign': ((value.spendByCampaign as Array<any>).map(GetSponsoredAdBillingStatementResponseDataSpendByCampaignToJSON)),
    'charges': GetSponsoredAdBillingStatementResponseDataChargesToJSON(value.charges),
    'creditsCents': value.creditsCents,
    'refundsCents': value.refundsCents,
    'boostFeesCents': value.boostFeesCents,
  };
}

