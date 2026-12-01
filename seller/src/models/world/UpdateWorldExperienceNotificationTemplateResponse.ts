import { ListWorldExperienceNotificationTemplatesItem, ListWorldExperienceNotificationTemplatesItemFromJSON, ListWorldExperienceNotificationTemplatesItemToJSON } from './ListWorldExperienceNotificationTemplatesItem.ts';
export interface UpdateWorldExperienceNotificationTemplateResponse {
	data: ListWorldExperienceNotificationTemplatesItem;
}
export function UpdateWorldExperienceNotificationTemplateResponseFromJSON(json: any): UpdateWorldExperienceNotificationTemplateResponse {
	return UpdateWorldExperienceNotificationTemplateResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperienceNotificationTemplateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceNotificationTemplateResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperienceNotificationTemplatesItemFromJSON(json['data']),
	};
}
export function UpdateWorldExperienceNotificationTemplateResponseToJSON(value?: UpdateWorldExperienceNotificationTemplateResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperienceNotificationTemplatesItemToJSON(value.data),
	};
}
