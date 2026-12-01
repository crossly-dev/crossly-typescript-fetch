import { CreateTcgMatchActRequestAction, CreateTcgMatchActRequestActionFromJSON, CreateTcgMatchActRequestActionToJSON } from './CreateTcgMatchActRequestAction.ts';
export interface CreateTcgMatchActRequest {
	action: CreateTcgMatchActRequestAction;
}
export function CreateTcgMatchActRequestFromJSON(json: any): CreateTcgMatchActRequest {
	return CreateTcgMatchActRequestFromJSONTyped(json, false);
}
export function CreateTcgMatchActRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgMatchActRequest {
	if (json == null) return json;
	return {
		'action': CreateTcgMatchActRequestActionFromJSON(json['action']),
	};
}
export function CreateTcgMatchActRequestToJSON(value?: CreateTcgMatchActRequest | null): any {
	if (value == null) return value;
	return {
		'action': CreateTcgMatchActRequestActionToJSON(value.action),
	};
}
