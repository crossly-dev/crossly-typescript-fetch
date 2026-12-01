export interface CreateDetectedEventSimulateRequest {
	event: { [key: string]: any; };
	rules?: Array<{ [key: string]: any; }>;
}
export function CreateDetectedEventSimulateRequestFromJSON(json: any): CreateDetectedEventSimulateRequest {
	return CreateDetectedEventSimulateRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateRequest {
	if (json == null) return json;
	return {
		'event': json['event'],
		'rules': json['rules'] ?? undefined,
	};
}
export function CreateDetectedEventSimulateRequestToJSON(value?: CreateDetectedEventSimulateRequest | null): any {
	if (value == null) return value;
	return {
		'event': value.event,
		'rules': value.rules,
	};
}
