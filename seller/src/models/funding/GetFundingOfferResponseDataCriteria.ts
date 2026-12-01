import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingOfferResponseDataCriteria {
  id: GetFundingOfferResponseDataCriteriaIdEnum;
  label: string;
  status: GetFundingOfferResponseDataCriteriaStatusEnum;
  /**
   * What the seller sees: where they are, and what to do if it fails.
   */
  detail: string;
  /**
   * Where to fix it, when there is a place.
   */
  href?: string | null;
}

export enum GetFundingOfferResponseDataCriteriaIdEnum {
  Sales = 'sales',
  Business = 'business',
  Standing = 'standing',
  AccountAge = 'account_age',
  TaxId = 'tax_id',
  PayoutsEnabled = 'payouts_enabled',
  Disputes = 'disputes',
  Volume = 'volume',
  Pool = 'pool'
}/**
*/
export enum GetFundingOfferResponseDataCriteriaStatusEnum {
  Review = 'review',
  Pass = 'pass',
  Fail = 'fail'
}

export function GetFundingOfferResponseDataCriteriaFromJSON(json: any): GetFundingOfferResponseDataCriteria {
  return GetFundingOfferResponseDataCriteriaFromJSONTyped(json, false);
}

export function GetFundingOfferResponseDataCriteriaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingOfferResponseDataCriteria {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'status': json['status'],
    'detail': json['detail'],
    'href': !exists(json, 'href') ? undefined : json['href'],
  };
}

export function GetFundingOfferResponseDataCriteriaToJSON(value?: GetFundingOfferResponseDataCriteria | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'status': value.status,
    'detail': value.detail,
    'href': value.href,
  };
}

