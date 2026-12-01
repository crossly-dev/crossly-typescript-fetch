import { exists, mapValues } from '../../runtime.ts';
import {
  FundingPoolResponseDataWaitlist,
  FundingPoolResponseDataWaitlistFromJSON,
  FundingPoolResponseDataWaitlistFromJSONTyped,
  FundingPoolResponseDataWaitlistToJSON,
} from '../common/FundingPoolResponseDataWaitlist.ts';
import {
  GetFundingOfferResponseDataCriteria,
  GetFundingOfferResponseDataCriteriaFromJSON,
  GetFundingOfferResponseDataCriteriaFromJSONTyped,
  GetFundingOfferResponseDataCriteriaToJSON,
} from './GetFundingOfferResponseDataCriteria.ts';
import {
  GetFundingOfferResponseDataLatestApplication,
  GetFundingOfferResponseDataLatestApplicationFromJSON,
  GetFundingOfferResponseDataLatestApplicationFromJSONTyped,
  GetFundingOfferResponseDataLatestApplicationToJSON,
} from './GetFundingOfferResponseDataLatestApplication.ts';

export interface GetFundingOfferResponseData {
  hasLine: boolean;
  lineStatus?: string | null;
  latestApplication?: GetFundingOfferResponseDataLatestApplication | null;
  waitlist?: FundingPoolResponseDataWaitlist | null;
  termsVersion: string;
  criteria: Array<GetFundingOfferResponseDataCriteria>;
  decision: GetFundingOfferResponseDataDecisionEnum;
  /**
   * Plain-language reasons for anything not passing.
   */
  reasons: Array<string>;
  previewLimitCents: number;
  previewRateBps: number;
  /**
   * "EIN on file with Stripe" (never the number).
   */
  taxIdOnFile: boolean;
}

export enum GetFundingOfferResponseDataDecisionEnum {
  Declined = 'declined',
  Approved = 'approved',
  NeedsReview = 'needs_review',
  Waitlisted = 'waitlisted'
}

export function GetFundingOfferResponseDataFromJSON(json: any): GetFundingOfferResponseData {
  return GetFundingOfferResponseDataFromJSONTyped(json, false);
}

export function GetFundingOfferResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingOfferResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hasLine': json['hasLine'],
    'lineStatus': !exists(json, 'lineStatus') ? undefined : json['lineStatus'],
    'latestApplication': !exists(json, 'latestApplication') ? undefined : GetFundingOfferResponseDataLatestApplicationFromJSON(json['latestApplication']),
    'waitlist': !exists(json, 'waitlist') ? undefined : FundingPoolResponseDataWaitlistFromJSON(json['waitlist']),
    'termsVersion': json['termsVersion'],
    'criteria': ((json['criteria'] as Array<any>).map(GetFundingOfferResponseDataCriteriaFromJSON)),
    'decision': json['decision'],
    'reasons': json['reasons'],
    'previewLimitCents': json['previewLimitCents'],
    'previewRateBps': json['previewRateBps'],
    'taxIdOnFile': json['taxIdOnFile'],
  };
}

export function GetFundingOfferResponseDataToJSON(value?: GetFundingOfferResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hasLine': value.hasLine,
    'lineStatus': value.lineStatus,
    'latestApplication': GetFundingOfferResponseDataLatestApplicationToJSON(value.latestApplication),
    'waitlist': FundingPoolResponseDataWaitlistToJSON(value.waitlist),
    'termsVersion': value.termsVersion,
    'criteria': ((value.criteria as Array<any>).map(GetFundingOfferResponseDataCriteriaToJSON)),
    'decision': value.decision,
    'reasons': value.reasons,
    'previewLimitCents': value.previewLimitCents,
    'previewRateBps': value.previewRateBps,
    'taxIdOnFile': value.taxIdOnFile,
  };
}

