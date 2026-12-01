import { ListHubAgentChangesItem, ListHubAgentChangesItemFromJSON, ListHubAgentChangesItemToJSON } from '../hub/ListHubAgentChangesItem.ts';
export interface HubAgentChangeResponse {
	data: ListHubAgentChangesItem;
}
export function HubAgentChangeResponseFromJSON(json: any): HubAgentChangeResponse {
	return HubAgentChangeResponseFromJSONTyped(json, false);
}
export function HubAgentChangeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): HubAgentChangeResponse {
	if (json == null) return json;
	return {
		'data': ListHubAgentChangesItemFromJSON(json['data']),
	};
}
export function HubAgentChangeResponseToJSON(value?: HubAgentChangeResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListHubAgentChangesItemToJSON(value.data),
	};
}
