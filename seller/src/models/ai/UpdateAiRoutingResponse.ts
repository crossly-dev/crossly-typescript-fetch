import { UpdateAiRoutingResponseRouting, UpdateAiRoutingResponseRoutingFromJSON, UpdateAiRoutingResponseRoutingToJSON } from './UpdateAiRoutingResponseRouting.ts';
export interface UpdateAiRoutingResponse {
	success: boolean;
	routing: UpdateAiRoutingResponseRouting;
}
export function UpdateAiRoutingResponseFromJSON(json: any): UpdateAiRoutingResponse {
	return UpdateAiRoutingResponseFromJSONTyped(json, false);
}
export function UpdateAiRoutingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiRoutingResponse {
	if (json == null) return json;
	return {
		'success': json['success'],
		'routing': UpdateAiRoutingResponseRoutingFromJSON(json['routing']),
	};
}
export function UpdateAiRoutingResponseToJSON(value?: UpdateAiRoutingResponse | null): any {
	if (value == null) return value;
	return {
		'success': value.success,
		'routing': UpdateAiRoutingResponseRoutingToJSON(value.routing),
	};
}
