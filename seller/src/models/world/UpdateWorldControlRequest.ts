export interface UpdateWorldControlRequest {
	prefs?: { [key: string]: any; };
	tutorialSeen?: boolean;
}
export function UpdateWorldControlRequestFromJSON(json: any): UpdateWorldControlRequest {
	return UpdateWorldControlRequestFromJSONTyped(json, false);
}
export function UpdateWorldControlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldControlRequest {
	if (json == null) return json;
	return {
		'prefs': json['prefs'] ?? undefined,
		'tutorialSeen': json['tutorialSeen'] ?? undefined,
	};
}
export function UpdateWorldControlRequestToJSON(value?: UpdateWorldControlRequest | null): any {
	if (value == null) return value;
	return {
		'prefs': value.prefs,
		'tutorialSeen': value.tutorialSeen,
	};
}
