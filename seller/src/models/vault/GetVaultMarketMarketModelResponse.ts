import { exists } from '../../runtime.ts';
import { GetVaultMarketMarketModelResponseCall, GetVaultMarketMarketModelResponseCallFromJSON, GetVaultMarketMarketModelResponseCallToJSON } from './GetVaultMarketMarketModelResponseCall.ts';
import { GetVaultMarketMarketModelResponseHalt, GetVaultMarketMarketModelResponseHaltFromJSON, GetVaultMarketMarketModelResponseHaltToJSON } from './GetVaultMarketMarketModelResponseHalt.ts';
import { GetVaultMarketMarketModelResponseLuld, GetVaultMarketMarketModelResponseLuldFromJSON, GetVaultMarketMarketModelResponseLuldToJSON } from './GetVaultMarketMarketModelResponseLuld.ts';
import { GetVaultMarketMarketModelResponseNextCall, GetVaultMarketMarketModelResponseNextCallFromJSON, GetVaultMarketMarketModelResponseNextCallToJSON } from './GetVaultMarketMarketModelResponseNextCall.ts';
import { GetVaultMarketMarketModelResponseRisk, GetVaultMarketMarketModelResponseRiskFromJSON, GetVaultMarketMarketModelResponseRiskToJSON } from './GetVaultMarketMarketModelResponseRisk.ts';
import { GetVaultMarketMarketModelResponseUpcoming, GetVaultMarketMarketModelResponseUpcomingFromJSON, GetVaultMarketMarketModelResponseUpcomingToJSON } from './GetVaultMarketMarketModelResponseUpcoming.ts';
export interface GetVaultMarketMarketModelResponse {
	bookKey: string;
	tier: GetVaultMarketMarketModelResponseTierEnum;
	label: string;
	explainer: string;
	score?: number | null;
	tierSince: string;
	risk: GetVaultMarketMarketModelResponseRisk;
	mode: GetVaultMarketMarketModelResponseModeEnum;
	call?: GetVaultMarketMarketModelResponseCall | null;
	upcoming: Array<GetVaultMarketMarketModelResponseUpcoming>;
	nextCall?: GetVaultMarketMarketModelResponseNextCall | null;
	luld?: GetVaultMarketMarketModelResponseLuld | null;
	halt?: GetVaultMarketMarketModelResponseHalt | null;
}
export enum GetVaultMarketMarketModelResponseTierEnum {
	C = 'C',
	A = 'A',
	B = 'B',
	D = 'D'
}/**
*/
export enum GetVaultMarketMarketModelResponseModeEnum {
	Call = 'call',
	Continuous = 'continuous'
}
export function GetVaultMarketMarketModelResponseFromJSON(json: any): GetVaultMarketMarketModelResponse {
	return GetVaultMarketMarketModelResponseFromJSONTyped(json, false);
}
export function GetVaultMarketMarketModelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'tier': json['tier'],
		'label': json['label'],
		'explainer': json['explainer'],
		'score': json['score'] ?? undefined,
		'tierSince': json['tierSince'],
		'risk': GetVaultMarketMarketModelResponseRiskFromJSON(json['risk']),
		'mode': json['mode'],
		'call': !exists(json, 'call') ? undefined : GetVaultMarketMarketModelResponseCallFromJSON(json['call']),
		'upcoming': ((json['upcoming'] as Array<any>).map(GetVaultMarketMarketModelResponseUpcomingFromJSON)),
		'nextCall': !exists(json, 'nextCall') ? undefined : GetVaultMarketMarketModelResponseNextCallFromJSON(json['nextCall']),
		'luld': !exists(json, 'luld') ? undefined : GetVaultMarketMarketModelResponseLuldFromJSON(json['luld']),
		'halt': !exists(json, 'halt') ? undefined : GetVaultMarketMarketModelResponseHaltFromJSON(json['halt']),
	};
}
export function GetVaultMarketMarketModelResponseToJSON(value?: GetVaultMarketMarketModelResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'tier': value.tier,
		'label': value.label,
		'explainer': value.explainer,
		'score': value.score,
		'tierSince': value.tierSince,
		'risk': GetVaultMarketMarketModelResponseRiskToJSON(value.risk),
		'mode': value.mode,
		'call': GetVaultMarketMarketModelResponseCallToJSON(value.call),
		'upcoming': ((value.upcoming as Array<any>).map(GetVaultMarketMarketModelResponseUpcomingToJSON)),
		'nextCall': GetVaultMarketMarketModelResponseNextCallToJSON(value.nextCall),
		'luld': GetVaultMarketMarketModelResponseLuldToJSON(value.luld),
		'halt': GetVaultMarketMarketModelResponseHaltToJSON(value.halt),
	};
}
