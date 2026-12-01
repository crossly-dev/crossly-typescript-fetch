export interface UpdateIntegrationLinearRequestEvents {
	connectionLost?: boolean;
	publishFailed?: boolean;
	automationFailed?: boolean;
	lowStock?: boolean;
	returnRequested?: boolean;
}
export function UpdateIntegrationLinearRequestEventsFromJSON(json: any): UpdateIntegrationLinearRequestEvents {
	return UpdateIntegrationLinearRequestEventsFromJSONTyped(json, false);
}
export function UpdateIntegrationLinearRequestEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationLinearRequestEvents {
	if (json == null) return json;
	return {
		'connectionLost': json['connection_lost'] ?? undefined,
		'publishFailed': json['publish_failed'] ?? undefined,
		'automationFailed': json['automation_failed'] ?? undefined,
		'lowStock': json['low_stock'] ?? undefined,
		'returnRequested': json['return_requested'] ?? undefined,
	};
}
export function UpdateIntegrationLinearRequestEventsToJSON(value?: UpdateIntegrationLinearRequestEvents | null): any {
	if (value == null) return value;
	return {
		'connection_lost': value.connectionLost,
		'publish_failed': value.publishFailed,
		'automation_failed': value.automationFailed,
		'low_stock': value.lowStock,
		'return_requested': value.returnRequested,
	};
}
