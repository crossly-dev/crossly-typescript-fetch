import { exists } from '../../runtime.ts';
import { GetVaultMarketOptionRiskResponseBetaWeighted, GetVaultMarketOptionRiskResponseBetaWeightedFromJSON, GetVaultMarketOptionRiskResponseBetaWeightedToJSON } from './GetVaultMarketOptionRiskResponseBetaWeighted.ts';
import { GetVaultMarketOptionRiskResponseByUnderlying, GetVaultMarketOptionRiskResponseByUnderlyingFromJSON, GetVaultMarketOptionRiskResponseByUnderlyingToJSON } from './GetVaultMarketOptionRiskResponseByUnderlying.ts';
import { GetVaultMarketOptionRiskResponseScenario, GetVaultMarketOptionRiskResponseScenarioFromJSON, GetVaultMarketOptionRiskResponseScenarioToJSON } from './GetVaultMarketOptionRiskResponseScenario.ts';
import { GetVaultMarketOptionRiskResponseTotal, GetVaultMarketOptionRiskResponseTotalFromJSON, GetVaultMarketOptionRiskResponseTotalToJSON } from './GetVaultMarketOptionRiskResponseTotal.ts';
export interface GetVaultMarketOptionRiskResponse {
	book: string;
	positions: number;
	total: GetVaultMarketOptionRiskResponseTotal;
	byUnderlying: Array<GetVaultMarketOptionRiskResponseByUnderlying>;
	scenario: GetVaultMarketOptionRiskResponseScenario;
	betaWeighted?: GetVaultMarketOptionRiskResponseBetaWeighted | null;
	label: string;
}
export function GetVaultMarketOptionRiskResponseFromJSON(json: any): GetVaultMarketOptionRiskResponse {
	return GetVaultMarketOptionRiskResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionRiskResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionRiskResponse {
	if (json == null) return json;
	return {
		'book': json['book'],
		'positions': json['positions'],
		'total': GetVaultMarketOptionRiskResponseTotalFromJSON(json['total']),
		'byUnderlying': ((json['byUnderlying'] as Array<any>).map(GetVaultMarketOptionRiskResponseByUnderlyingFromJSON)),
		'scenario': GetVaultMarketOptionRiskResponseScenarioFromJSON(json['scenario']),
		'betaWeighted': !exists(json, 'betaWeighted') ? undefined : GetVaultMarketOptionRiskResponseBetaWeightedFromJSON(json['betaWeighted']),
		'label': json['label'],
	};
}
export function GetVaultMarketOptionRiskResponseToJSON(value?: GetVaultMarketOptionRiskResponse | null): any {
	if (value == null) return value;
	return {
		'book': value.book,
		'positions': value.positions,
		'total': GetVaultMarketOptionRiskResponseTotalToJSON(value.total),
		'byUnderlying': ((value.byUnderlying as Array<any>).map(GetVaultMarketOptionRiskResponseByUnderlyingToJSON)),
		'scenario': GetVaultMarketOptionRiskResponseScenarioToJSON(value.scenario),
		'betaWeighted': GetVaultMarketOptionRiskResponseBetaWeightedToJSON(value.betaWeighted),
		'label': value.label,
	};
}
