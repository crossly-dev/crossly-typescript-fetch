import { ListVaultMarketAgentWatchesItem, ListVaultMarketAgentWatchesItemFromJSON, ListVaultMarketAgentWatchesItemToJSON } from './ListVaultMarketAgentWatchesItem.ts';
export interface CreateVaultMarketAgentWatchResponse {
	watch: ListVaultMarketAgentWatchesItem;
	currentCents?: number | null;
	alreadyPast: boolean;
}
export function CreateVaultMarketAgentWatchResponseFromJSON(json: any): CreateVaultMarketAgentWatchResponse {
	return CreateVaultMarketAgentWatchResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketAgentWatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAgentWatchResponse {
	if (json == null) return json;
	return {
		'watch': ListVaultMarketAgentWatchesItemFromJSON(json['watch']),
		'currentCents': json['currentCents'] ?? undefined,
		'alreadyPast': json['alreadyPast'],
	};
}
export function CreateVaultMarketAgentWatchResponseToJSON(value?: CreateVaultMarketAgentWatchResponse | null): any {
	if (value == null) return value;
	return {
		'watch': ListVaultMarketAgentWatchesItemToJSON(value.watch),
		'currentCents': value.currentCents,
		'alreadyPast': value.alreadyPast,
	};
}
