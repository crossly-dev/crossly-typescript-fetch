export interface ListConnectionHealthItemWorkflows {
	id: string;
	name: string;
	active: boolean;
	/** CONNECTION_EXPIRED_PAUSE when Crossly paused it for this outage; null otherwise. */
	pausedReason?: string | null;
}
export function ListConnectionHealthItemWorkflowsFromJSON(json: any): ListConnectionHealthItemWorkflows {
	return ListConnectionHealthItemWorkflowsFromJSONTyped(json, false);
}
export function ListConnectionHealthItemWorkflowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionHealthItemWorkflows {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'active': json['active'],
		'pausedReason': json['pausedReason'] ?? undefined,
	};
}
export function ListConnectionHealthItemWorkflowsToJSON(value?: ListConnectionHealthItemWorkflows | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'active': value.active,
		'pausedReason': value.pausedReason,
	};
}
