import { ListDetectedEventEventsItemGuards, ListDetectedEventEventsItemGuardsFromJSON, ListDetectedEventEventsItemGuardsToJSON } from './ListDetectedEventEventsItemGuards.ts';
export interface CreateDetectedEventSimulateResponseDataGuards {
	actions: Array<any>;
	notes: Array<ListDetectedEventEventsItemGuards>;
}
export function CreateDetectedEventSimulateResponseDataGuardsFromJSON(json: any): CreateDetectedEventSimulateResponseDataGuards {
	return CreateDetectedEventSimulateResponseDataGuardsFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateResponseDataGuardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponseDataGuards {
	if (json == null) return json;
	return {
		'actions': json['actions'],
		'notes': ((json['notes'] as Array<any>).map(ListDetectedEventEventsItemGuardsFromJSON)),
	};
}
export function CreateDetectedEventSimulateResponseDataGuardsToJSON(value?: CreateDetectedEventSimulateResponseDataGuards | null): any {
	if (value == null) return value;
	return {
		'actions': value.actions,
		'notes': ((value.notes as Array<any>).map(ListDetectedEventEventsItemGuardsToJSON)),
	};
}
