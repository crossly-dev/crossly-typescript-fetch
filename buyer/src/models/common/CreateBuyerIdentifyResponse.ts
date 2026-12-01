import { exists } from '../../runtime.ts';
import { CreateBuyerIdentifyResponseVisualMatches, CreateBuyerIdentifyResponseVisualMatchesFromJSON, CreateBuyerIdentifyResponseVisualMatchesToJSON } from './CreateBuyerIdentifyResponseVisualMatches.ts';
import { CreateBuyerLockonConfirmResponseAlternates, CreateBuyerLockonConfirmResponseAlternatesFromJSON, CreateBuyerLockonConfirmResponseAlternatesToJSON } from '../lockon/CreateBuyerLockonConfirmResponseAlternates.ts';
import { CreateBuyerLockonConfirmResponseCandidates, CreateBuyerLockonConfirmResponseCandidatesFromJSON, CreateBuyerLockonConfirmResponseCandidatesToJSON } from '../lockon/CreateBuyerLockonConfirmResponseCandidates.ts';
import { CreateBuyerLockonConfirmResponseCoupon, CreateBuyerLockonConfirmResponseCouponFromJSON, CreateBuyerLockonConfirmResponseCouponToJSON } from '../lockon/CreateBuyerLockonConfirmResponseCoupon.ts';
import { CreateBuyerLockonConfirmResponseCrossly, CreateBuyerLockonConfirmResponseCrosslyFromJSON, CreateBuyerLockonConfirmResponseCrosslyToJSON } from '../lockon/CreateBuyerLockonConfirmResponseCrossly.ts';
import { CreateBuyerLockonConfirmResponseHud, CreateBuyerLockonConfirmResponseHudFromJSON, CreateBuyerLockonConfirmResponseHudToJSON } from '../lockon/CreateBuyerLockonConfirmResponseHud.ts';
import { CreateBuyerLockonConfirmResponseIdentifier, CreateBuyerLockonConfirmResponseIdentifierFromJSON, CreateBuyerLockonConfirmResponseIdentifierToJSON } from '../lockon/CreateBuyerLockonConfirmResponseIdentifier.ts';
import { CreateBuyerLockonConfirmResponseOffsite, CreateBuyerLockonConfirmResponseOffsiteFromJSON, CreateBuyerLockonConfirmResponseOffsiteToJSON } from '../lockon/CreateBuyerLockonConfirmResponseOffsite.ts';
export interface CreateBuyerIdentifyResponse {
	tier: CreateBuyerIdentifyResponseTierEnum;
	confidence: number;
	identifier?: CreateBuyerLockonConfirmResponseIdentifier | null;
	visionLabel?: string | null;
	/**
	 * Surfaced rather than hidden: "we could not look harder" and "we
	 * looked and found nothing" are different answers, and a client that
	 * cannot tell them apart shows the wrong message on both.
	 */
	visionQuotaExhausted: boolean;
	visualMatches: Array<CreateBuyerIdentifyResponseVisualMatches>;
	/**
	 * Retailer products whose PHOTO matches the buyer's, for an object
	 * that showed us no barcode and no tag — which is most objects.
	 * 
	 * Returned as candidates rather than folded into `identifier`
	 * because a visual match is a resemblance, and `docs/IDENTIFIER-FIRST.md`
	 * permits that only where it is never asserted as an identity. Confirm
	 * one (`hud.confirm`) and re-run the comparison through
	 * `POST /v1/buyer/anywhere` with its identifier to get a price verdict
	 * that is actually about the item in their hand.
	 */
	candidates: Array<CreateBuyerLockonConfirmResponseCandidates>;
	verdict: CreateBuyerIdentifyResponseVerdictEnum;
	crossly?: CreateBuyerLockonConfirmResponseCrossly | null;
	offsite?: CreateBuyerLockonConfirmResponseOffsite | null;
	alternates: Array<CreateBuyerLockonConfirmResponseAlternates>;
	savingCents?: number | null;
	shippingUnknown: boolean;
	coupon?: CreateBuyerLockonConfirmResponseCoupon | null;
	hud: CreateBuyerLockonConfirmResponseHud;
}
export enum CreateBuyerIdentifyResponseTierEnum {
	Vision = 'vision',
	None = 'none',
	Identifier = 'identifier',
	Visual = 'visual'
}/**
*/
export enum CreateBuyerIdentifyResponseVerdictEnum {
	CrosslyBest = 'crossly_best',
	OffsiteCheaper = 'offsite_cheaper',
	OffsiteOnly = 'offsite_only',
	NoMatch = 'no_match'
}
export function CreateBuyerIdentifyResponseFromJSON(json: any): CreateBuyerIdentifyResponse {
	return CreateBuyerIdentifyResponseFromJSONTyped(json, false);
}
export function CreateBuyerIdentifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerIdentifyResponse {
	if (json == null) return json;
	return {
		'tier': json['tier'],
		'confidence': json['confidence'],
		'identifier': !exists(json, 'identifier') ? undefined : CreateBuyerLockonConfirmResponseIdentifierFromJSON(json['identifier']),
		'visionLabel': json['visionLabel'] ?? undefined,
		'visionQuotaExhausted': json['visionQuotaExhausted'],
		'visualMatches': ((json['visualMatches'] as Array<any>).map(CreateBuyerIdentifyResponseVisualMatchesFromJSON)),
		'candidates': ((json['candidates'] as Array<any>).map(CreateBuyerLockonConfirmResponseCandidatesFromJSON)),
		'verdict': json['verdict'],
		'crossly': !exists(json, 'crossly') ? undefined : CreateBuyerLockonConfirmResponseCrosslyFromJSON(json['crossly']),
		'offsite': !exists(json, 'offsite') ? undefined : CreateBuyerLockonConfirmResponseOffsiteFromJSON(json['offsite']),
		'alternates': ((json['alternates'] as Array<any>).map(CreateBuyerLockonConfirmResponseAlternatesFromJSON)),
		'savingCents': json['savingCents'] ?? undefined,
		'shippingUnknown': json['shippingUnknown'],
		'coupon': !exists(json, 'coupon') ? undefined : CreateBuyerLockonConfirmResponseCouponFromJSON(json['coupon']),
		'hud': CreateBuyerLockonConfirmResponseHudFromJSON(json['hud']),
	};
}
export function CreateBuyerIdentifyResponseToJSON(value?: CreateBuyerIdentifyResponse | null): any {
	if (value == null) return value;
	return {
		'tier': value.tier,
		'confidence': value.confidence,
		'identifier': CreateBuyerLockonConfirmResponseIdentifierToJSON(value.identifier),
		'visionLabel': value.visionLabel,
		'visionQuotaExhausted': value.visionQuotaExhausted,
		'visualMatches': ((value.visualMatches as Array<any>).map(CreateBuyerIdentifyResponseVisualMatchesToJSON)),
		'candidates': ((value.candidates as Array<any>).map(CreateBuyerLockonConfirmResponseCandidatesToJSON)),
		'verdict': value.verdict,
		'crossly': CreateBuyerLockonConfirmResponseCrosslyToJSON(value.crossly),
		'offsite': CreateBuyerLockonConfirmResponseOffsiteToJSON(value.offsite),
		'alternates': ((value.alternates as Array<any>).map(CreateBuyerLockonConfirmResponseAlternatesToJSON)),
		'savingCents': value.savingCents,
		'shippingUnknown': value.shippingUnknown,
		'coupon': CreateBuyerLockonConfirmResponseCouponToJSON(value.coupon),
		'hud': CreateBuyerLockonConfirmResponseHudToJSON(value.hud),
	};
}
