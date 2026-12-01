import { exists } from '../../runtime.ts';
import { CreateBuyerLockonConfirmResponseAlternates, CreateBuyerLockonConfirmResponseAlternatesFromJSON, CreateBuyerLockonConfirmResponseAlternatesToJSON } from './CreateBuyerLockonConfirmResponseAlternates.ts';
import { CreateBuyerLockonConfirmResponseCandidates, CreateBuyerLockonConfirmResponseCandidatesFromJSON, CreateBuyerLockonConfirmResponseCandidatesToJSON } from './CreateBuyerLockonConfirmResponseCandidates.ts';
import { CreateBuyerLockonConfirmResponseCoupon, CreateBuyerLockonConfirmResponseCouponFromJSON, CreateBuyerLockonConfirmResponseCouponToJSON } from './CreateBuyerLockonConfirmResponseCoupon.ts';
import { CreateBuyerLockonConfirmResponseCrossly, CreateBuyerLockonConfirmResponseCrosslyFromJSON, CreateBuyerLockonConfirmResponseCrosslyToJSON } from './CreateBuyerLockonConfirmResponseCrossly.ts';
import { CreateBuyerLockonConfirmResponseHud, CreateBuyerLockonConfirmResponseHudFromJSON, CreateBuyerLockonConfirmResponseHudToJSON } from './CreateBuyerLockonConfirmResponseHud.ts';
import { CreateBuyerLockonConfirmResponseIdentifier, CreateBuyerLockonConfirmResponseIdentifierFromJSON, CreateBuyerLockonConfirmResponseIdentifierToJSON } from './CreateBuyerLockonConfirmResponseIdentifier.ts';
import { CreateBuyerLockonConfirmResponseOffsite, CreateBuyerLockonConfirmResponseOffsiteFromJSON, CreateBuyerLockonConfirmResponseOffsiteToJSON } from './CreateBuyerLockonConfirmResponseOffsite.ts';
export interface CreateBuyerLockonConfirmResponse {
	lockonId: string;
	status: string;
	identifier?: CreateBuyerLockonConfirmResponseIdentifier | null;
	/** How we know. `confirmed` means a human picked it. */
	identitySource?: CreateBuyerLockonConfirmResponseIdentitySourceEnum;
	/**
	 * Present when we could not settle it alone. Show them; a pinch on one is
	 * the cheapest, strongest disambiguation available.
	 */
	candidates: Array<CreateBuyerLockonConfirmResponseCandidates>;
	observationCount: number;
	visionCalls: number;
	visionQuotaExhausted: boolean;
	verdict: CreateBuyerLockonConfirmResponseVerdictEnum;
	crossly?: CreateBuyerLockonConfirmResponseCrossly | null;
	offsite?: CreateBuyerLockonConfirmResponseOffsite | null;
	alternates: Array<CreateBuyerLockonConfirmResponseAlternates>;
	savingCents?: number | null;
	shippingUnknown: boolean;
	coupon?: CreateBuyerLockonConfirmResponseCoupon | null;
	hud: CreateBuyerLockonConfirmResponseHud;
}
export enum CreateBuyerLockonConfirmResponseIdentitySourceEnum {
	Confirmed = 'confirmed',
	Barcode = 'barcode',
	Visual = 'visual',
	Ocr = 'ocr'
}/**
*/
export enum CreateBuyerLockonConfirmResponseVerdictEnum {
	CrosslyBest = 'crossly_best',
	OffsiteCheaper = 'offsite_cheaper',
	OffsiteOnly = 'offsite_only',
	NoMatch = 'no_match'
}
export function CreateBuyerLockonConfirmResponseFromJSON(json: any): CreateBuyerLockonConfirmResponse {
	return CreateBuyerLockonConfirmResponseFromJSONTyped(json, false);
}
export function CreateBuyerLockonConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponse {
	if (json == null) return json;
	return {
		'lockonId': json['lockonId'],
		'status': json['status'],
		'identifier': !exists(json, 'identifier') ? undefined : CreateBuyerLockonConfirmResponseIdentifierFromJSON(json['identifier']),
		'identitySource': json['identitySource'] ?? undefined,
		'candidates': ((json['candidates'] as Array<any>).map(CreateBuyerLockonConfirmResponseCandidatesFromJSON)),
		'observationCount': json['observationCount'],
		'visionCalls': json['visionCalls'],
		'visionQuotaExhausted': json['visionQuotaExhausted'],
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
export function CreateBuyerLockonConfirmResponseToJSON(value?: CreateBuyerLockonConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'lockonId': value.lockonId,
		'status': value.status,
		'identifier': CreateBuyerLockonConfirmResponseIdentifierToJSON(value.identifier),
		'identitySource': value.identitySource,
		'candidates': ((value.candidates as Array<any>).map(CreateBuyerLockonConfirmResponseCandidatesToJSON)),
		'observationCount': value.observationCount,
		'visionCalls': value.visionCalls,
		'visionQuotaExhausted': value.visionQuotaExhausted,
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
