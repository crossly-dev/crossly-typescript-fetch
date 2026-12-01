export interface CreateDetectedEventSimulateImpactRequest {
	rules: Array<{ [key: string]: any; }>;
	days?: number;
}
export function CreateDetectedEventSimulateImpactRequestFromJSON(json: any): CreateDetectedEventSimulateImpactRequest {
	return CreateDetectedEventSimulateImpactRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateImpactRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactRequest {
	if (json == null) return json;
	return {
		'rules': json['rules'],
		'days': json['days'] ?? undefined,
	};
}
export function CreateDetectedEventSimulateImpactRequestToJSON(value?: CreateDetectedEventSimulateImpactRequest | null): any {
	if (value == null) return value;
	return {
		'rules': value.rules,
		'days': value.days,
	};
}
