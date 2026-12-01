import { exists } from '../../runtime.ts';
import { CreateBuyerLockonConfirmResponseAlternates, CreateBuyerLockonConfirmResponseAlternatesFromJSON, CreateBuyerLockonConfirmResponseAlternatesToJSON } from '../lockon/CreateBuyerLockonConfirmResponseAlternates.ts';
import { CreateBuyerLockonConfirmResponseCrossly, CreateBuyerLockonConfirmResponseCrosslyFromJSON, CreateBuyerLockonConfirmResponseCrosslyToJSON } from '../lockon/CreateBuyerLockonConfirmResponseCrossly.ts';
import { CreateBuyerLockonConfirmResponseOffsite, CreateBuyerLockonConfirmResponseOffsiteFromJSON, CreateBuyerLockonConfirmResponseOffsiteToJSON } from '../lockon/CreateBuyerLockonConfirmResponseOffsite.ts';
export interface GetBuyerAnywhereResponse {
	verdict: GetBuyerAnywhereResponseVerdictEnum;
	recommended?: GetBuyerAnywhereResponseRecommendedEnum;
	savingCents?: number | null;
	shippingUnknown: boolean;
	crossly?: CreateBuyerLockonConfirmResponseCrossly | null;
	offsite?: CreateBuyerLockonConfirmResponseOffsite | null;
	alternates: Array<CreateBuyerLockonConfirmResponseAlternates>;
}
export enum GetBuyerAnywhereResponseVerdictEnum {
	CrosslyBest = 'crossly_best',
	OffsiteCheaper = 'offsite_cheaper',
	OffsiteOnly = 'offsite_only',
	NoMatch = 'no_match'
}/**
*/
export enum GetBuyerAnywhereResponseRecommendedEnum {
	Crossly = 'crossly',
	Offsite = 'offsite'
}
export function GetBuyerAnywhereResponseFromJSON(json: any): GetBuyerAnywhereResponse {
	return GetBuyerAnywhereResponseFromJSONTyped(json, false);
}
export function GetBuyerAnywhereResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerAnywhereResponse {
	if (json == null) return json;
	return {
		'verdict': json['verdict'],
		'recommended': json['recommended'] ?? undefined,
		'savingCents': json['savingCents'] ?? undefined,
		'shippingUnknown': json['shippingUnknown'],
		'crossly': !exists(json, 'crossly') ? undefined : CreateBuyerLockonConfirmResponseCrosslyFromJSON(json['crossly']),
		'offsite': !exists(json, 'offsite') ? undefined : CreateBuyerLockonConfirmResponseOffsiteFromJSON(json['offsite']),
		'alternates': ((json['alternates'] as Array<any>).map(CreateBuyerLockonConfirmResponseAlternatesFromJSON)),
	};
}
export function GetBuyerAnywhereResponseToJSON(value?: GetBuyerAnywhereResponse | null): any {
	if (value == null) return value;
	return {
		'verdict': value.verdict,
		'recommended': value.recommended,
		'savingCents': value.savingCents,
		'shippingUnknown': value.shippingUnknown,
		'crossly': CreateBuyerLockonConfirmResponseCrosslyToJSON(value.crossly),
		'offsite': CreateBuyerLockonConfirmResponseOffsiteToJSON(value.offsite),
		'alternates': ((value.alternates as Array<any>).map(CreateBuyerLockonConfirmResponseAlternatesToJSON)),
	};
}
