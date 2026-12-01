import { exists } from '../../runtime.ts';
import { CreateBuyerLockonConfirmResponseAlternates, CreateBuyerLockonConfirmResponseAlternatesFromJSON, CreateBuyerLockonConfirmResponseAlternatesToJSON } from '../lockon/CreateBuyerLockonConfirmResponseAlternates.ts';
import { CreateBuyerLockonConfirmResponseCoupon, CreateBuyerLockonConfirmResponseCouponFromJSON, CreateBuyerLockonConfirmResponseCouponToJSON } from '../lockon/CreateBuyerLockonConfirmResponseCoupon.ts';
import { CreateBuyerLockonConfirmResponseCrossly, CreateBuyerLockonConfirmResponseCrosslyFromJSON, CreateBuyerLockonConfirmResponseCrosslyToJSON } from '../lockon/CreateBuyerLockonConfirmResponseCrossly.ts';
import { CreateBuyerLockonConfirmResponseOffsite, CreateBuyerLockonConfirmResponseOffsiteFromJSON, CreateBuyerLockonConfirmResponseOffsiteToJSON } from '../lockon/CreateBuyerLockonConfirmResponseOffsite.ts';
import { NsValue, NsValueFromJSON, NsValueToJSON } from '../common/NsValue.ts';
export interface CreateBuyerScanResponse {
	verdict: CreateBuyerScanResponseVerdictEnum;
	recommended?: CreateBuyerScanResponseRecommendedEnum;
	crossly?: CreateBuyerLockonConfirmResponseCrossly | null;
	offsite?: CreateBuyerLockonConfirmResponseOffsite | null;
	alternates: Array<CreateBuyerLockonConfirmResponseAlternates>;
	savingCents?: number | null;
	shippingUnknown: boolean;
	coupon?: CreateBuyerLockonConfirmResponseCoupon | null;
	matchMethod: string;
	comparable: boolean;
	confidence: number;
	identifier: NsValue;
	visualMatches: Array<any>;
}
export enum CreateBuyerScanResponseVerdictEnum {
	CrosslyBest = 'crossly_best',
	OffsiteCheaper = 'offsite_cheaper',
	OffsiteOnly = 'offsite_only',
	NoMatch = 'no_match'
}/**
*/
export enum CreateBuyerScanResponseRecommendedEnum {
	Crossly = 'crossly',
	Offsite = 'offsite'
}
export function CreateBuyerScanResponseFromJSON(json: any): CreateBuyerScanResponse {
	return CreateBuyerScanResponseFromJSONTyped(json, false);
}
export function CreateBuyerScanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanResponse {
	if (json == null) return json;
	return {
		'verdict': json['verdict'],
		'recommended': json['recommended'] ?? undefined,
		'crossly': !exists(json, 'crossly') ? undefined : CreateBuyerLockonConfirmResponseCrosslyFromJSON(json['crossly']),
		'offsite': !exists(json, 'offsite') ? undefined : CreateBuyerLockonConfirmResponseOffsiteFromJSON(json['offsite']),
		'alternates': ((json['alternates'] as Array<any>).map(CreateBuyerLockonConfirmResponseAlternatesFromJSON)),
		'savingCents': json['savingCents'] ?? undefined,
		'shippingUnknown': json['shippingUnknown'],
		'coupon': !exists(json, 'coupon') ? undefined : CreateBuyerLockonConfirmResponseCouponFromJSON(json['coupon']),
		'matchMethod': json['matchMethod'],
		'comparable': json['comparable'],
		'confidence': json['confidence'],
		'identifier': NsValueFromJSON(json['identifier']),
		'visualMatches': json['visualMatches'],
	};
}
export function CreateBuyerScanResponseToJSON(value?: CreateBuyerScanResponse | null): any {
	if (value == null) return value;
	return {
		'verdict': value.verdict,
		'recommended': value.recommended,
		'crossly': CreateBuyerLockonConfirmResponseCrosslyToJSON(value.crossly),
		'offsite': CreateBuyerLockonConfirmResponseOffsiteToJSON(value.offsite),
		'alternates': ((value.alternates as Array<any>).map(CreateBuyerLockonConfirmResponseAlternatesToJSON)),
		'savingCents': value.savingCents,
		'shippingUnknown': value.shippingUnknown,
		'coupon': CreateBuyerLockonConfirmResponseCouponToJSON(value.coupon),
		'matchMethod': value.matchMethod,
		'comparable': value.comparable,
		'confidence': value.confidence,
		'identifier': NsValueToJSON(value.identifier),
		'visualMatches': value.visualMatches,
	};
}
