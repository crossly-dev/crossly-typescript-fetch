export interface IntegrationResponse2Data {
	queued: boolean;
}
export function IntegrationResponse2DataFromJSON(json: any): IntegrationResponse2Data {
	return IntegrationResponse2DataFromJSONTyped(json, false);
}
export function IntegrationResponse2DataFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationResponse2Data {
	if (json == null) return json;
	return {
		'queued': json['queued'],
	};
}
export function IntegrationResponse2DataToJSON(value?: IntegrationResponse2Data | null): any {
	if (value == null) return value;
	return {
		'queued': value.queued,
	};
}
