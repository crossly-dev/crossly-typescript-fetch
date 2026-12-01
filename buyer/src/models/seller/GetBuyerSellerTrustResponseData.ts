import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerSellerTrustResponseDataRating,
  GetBuyerSellerTrustResponseDataRatingFromJSON,
  GetBuyerSellerTrustResponseDataRatingFromJSONTyped,
  GetBuyerSellerTrustResponseDataRatingToJSON,
} from './GetBuyerSellerTrustResponseDataRating.ts';

export interface GetBuyerSellerTrustResponseData {
  summary: Array<string>;
  memberSince?: string | null;
  sales: number;
  rating?: GetBuyerSellerTrustResponseDataRating | null;
  handlingDays?: number | null;
  disputeRatePct?: number | null;
  tier: string;
  badges: Array<string>;
  lastActiveDays?: number | null;
}

export function GetBuyerSellerTrustResponseDataFromJSON(json: any): GetBuyerSellerTrustResponseData {
  return GetBuyerSellerTrustResponseDataFromJSONTyped(json, false);
}

export function GetBuyerSellerTrustResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerTrustResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': json['summary'],
    'memberSince': !exists(json, 'memberSince') ? undefined : json['memberSince'],
    'sales': json['sales'],
    'rating': !exists(json, 'rating') ? undefined : GetBuyerSellerTrustResponseDataRatingFromJSON(json['rating']),
    'handlingDays': !exists(json, 'handlingDays') ? undefined : json['handlingDays'],
    'disputeRatePct': !exists(json, 'disputeRatePct') ? undefined : json['disputeRatePct'],
    'tier': json['tier'],
    'badges': json['badges'],
    'lastActiveDays': !exists(json, 'lastActiveDays') ? undefined : json['lastActiveDays'],
  };
}

export function GetBuyerSellerTrustResponseDataToJSON(value?: GetBuyerSellerTrustResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': value.summary,
    'memberSince': value.memberSince,
    'sales': value.sales,
    'rating': GetBuyerSellerTrustResponseDataRatingToJSON(value.rating),
    'handlingDays': value.handlingDays,
    'disputeRatePct': value.disputeRatePct,
    'tier': value.tier,
    'badges': value.badges,
    'lastActiveDays': value.lastActiveDays,
  };
}

