import { CreateDetectedEventSimulateResponseDataGuards, CreateDetectedEventSimulateResponseDataGuardsFromJSON, CreateDetectedEventSimulateResponseDataGuardsToJSON } from './CreateDetectedEventSimulateResponseDataGuards.ts';
import { CreateDetectedEventSimulateResponseDataResolution, CreateDetectedEventSimulateResponseDataResolutionFromJSON, CreateDetectedEventSimulateResponseDataResolutionToJSON } from './CreateDetectedEventSimulateResponseDataResolution.ts';
import { ListDetectedEventEventsItemPlan, ListDetectedEventEventsItemPlanFromJSON, ListDetectedEventEventsItemPlanToJSON } from './ListDetectedEventEventsItemPlan.ts';
export interface CreateDetectedEventSimulateResponseData {
	resolution: CreateDetectedEventSimulateResponseDataResolution;
	guards: CreateDetectedEventSimulateResponseDataGuards;
	plan: Array<ListDetectedEventEventsItemPlan>;
}
export function CreateDetectedEventSimulateResponseDataFromJSON(json: any): CreateDetectedEventSimulateResponseData {
	return CreateDetectedEventSimulateResponseDataFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponseData {
	if (json == null) return json;
	return {
		'resolution': CreateDetectedEventSimulateResponseDataResolutionFromJSON(json['resolution']),
		'guards': CreateDetectedEventSimulateResponseDataGuardsFromJSON(json['guards']),
		'plan': ((json['plan'] as Array<any>).map(ListDetectedEventEventsItemPlanFromJSON)),
	};
}
export function CreateDetectedEventSimulateResponseDataToJSON(value?: CreateDetectedEventSimulateResponseData | null): any {
	if (value == null) return value;
	return {
		'resolution': CreateDetectedEventSimulateResponseDataResolutionToJSON(value.resolution),
		'guards': CreateDetectedEventSimulateResponseDataGuardsToJSON(value.guards),
		'plan': ((value.plan as Array<any>).map(ListDetectedEventEventsItemPlanToJSON)),
	};
}
