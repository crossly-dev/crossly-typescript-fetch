export interface ListHubAgentChangesItemDiff {
	field: string;
	to: string;
}
export function ListHubAgentChangesItemDiffFromJSON(json: any): ListHubAgentChangesItemDiff {
	return ListHubAgentChangesItemDiffFromJSONTyped(json, false);
}
export function ListHubAgentChangesItemDiffFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHubAgentChangesItemDiff {
	if (json == null) return json;
	return {
		'field': json['field'],
		'to': json['to'],
	};
}
export function ListHubAgentChangesItemDiffToJSON(value?: ListHubAgentChangesItemDiff | null): any {
	if (value == null) return value;
	return {
		'field': value.field,
		'to': value.to,
	};
}
