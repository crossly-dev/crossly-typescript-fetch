import { exists } from '../../runtime.ts';
import { GetBuyerSellerTrustResponseDataRating, GetBuyerSellerTrustResponseDataRatingFromJSON, GetBuyerSellerTrustResponseDataRatingToJSON } from './GetBuyerSellerTrustResponseDataRating.ts';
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
	if (json == null) return json;
	return {
		'summary': json['summary'],
		'memberSince': json['memberSince'] ?? undefined,
		'sales': json['sales'],
		'rating': !exists(json, 'rating') ? undefined : GetBuyerSellerTrustResponseDataRatingFromJSON(json['rating']),
		'handlingDays': json['handlingDays'] ?? undefined,
		'disputeRatePct': json['disputeRatePct'] ?? undefined,
		'tier': json['tier'],
		'badges': json['badges'],
		'lastActiveDays': json['lastActiveDays'] ?? undefined,
	};
}
export function GetBuyerSellerTrustResponseDataToJSON(value?: GetBuyerSellerTrustResponseData | null): any {
	if (value == null) return value;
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
