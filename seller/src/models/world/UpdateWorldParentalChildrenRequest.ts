import { UpdateWorldParentalChildrenRequestSettings, UpdateWorldParentalChildrenRequestSettingsFromJSON, UpdateWorldParentalChildrenRequestSettingsToJSON } from './UpdateWorldParentalChildrenRequestSettings.ts';
export interface UpdateWorldParentalChildrenRequest {
	pin: string;
	settings: UpdateWorldParentalChildrenRequestSettings;
}
export function UpdateWorldParentalChildrenRequestFromJSON(json: any): UpdateWorldParentalChildrenRequest {
	return UpdateWorldParentalChildrenRequestFromJSONTyped(json, false);
}
export function UpdateWorldParentalChildrenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldParentalChildrenRequest {
	if (json == null) return json;
	return {
		'pin': json['pin'],
		'settings': UpdateWorldParentalChildrenRequestSettingsFromJSON(json['settings']),
	};
}
export function UpdateWorldParentalChildrenRequestToJSON(value?: UpdateWorldParentalChildrenRequest | null): any {
	if (value == null) return value;
	return {
		'pin': value.pin,
		'settings': UpdateWorldParentalChildrenRequestSettingsToJSON(value.settings),
	};
}
