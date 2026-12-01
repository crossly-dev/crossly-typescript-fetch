import { exists } from '../../runtime.ts';
import { CreateInventoryCatalogMatchRefreshResponseRun, CreateInventoryCatalogMatchRefreshResponseRunFromJSON, CreateInventoryCatalogMatchRefreshResponseRunToJSON } from './CreateInventoryCatalogMatchRefreshResponseRun.ts';
import { GetInventoryCatalogMatchResponseSuggestions, GetInventoryCatalogMatchResponseSuggestionsFromJSON, GetInventoryCatalogMatchResponseSuggestionsToJSON } from './GetInventoryCatalogMatchResponseSuggestions.ts';
export interface CreateInventoryCatalogMatchRefreshResponse {
	[key: string]: object | any;
	run?: CreateInventoryCatalogMatchRefreshResponseRun;
	boundMarketSkuId?: string | null;
	suggestions?: Array<GetInventoryCatalogMatchResponseSuggestions>;
}
export function CreateInventoryCatalogMatchRefreshResponseFromJSON(json: any): CreateInventoryCatalogMatchRefreshResponse {
	return CreateInventoryCatalogMatchRefreshResponseFromJSONTyped(json, false);
}
export function CreateInventoryCatalogMatchRefreshResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCatalogMatchRefreshResponse {
	if (json == null) return json;
	return {
			...json,
		'run': !exists(json, 'run') ? undefined : CreateInventoryCatalogMatchRefreshResponseRunFromJSON(json['run']),
		'boundMarketSkuId': json['boundMarketSkuId'] ?? undefined,
		'suggestions': !exists(json, 'suggestions') ? undefined : ((json['suggestions'] as Array<any>).map(GetInventoryCatalogMatchResponseSuggestionsFromJSON)),
	};
}
export function CreateInventoryCatalogMatchRefreshResponseToJSON(value?: CreateInventoryCatalogMatchRefreshResponse | null): any {
	if (value == null) return value;
	return {
			...value,
		'run': CreateInventoryCatalogMatchRefreshResponseRunToJSON(value.run),
		'boundMarketSkuId': value.boundMarketSkuId,
		'suggestions': value.suggestions === undefined ? undefined : ((value.suggestions as Array<any>).map(GetInventoryCatalogMatchResponseSuggestionsToJSON)),
	};
}
