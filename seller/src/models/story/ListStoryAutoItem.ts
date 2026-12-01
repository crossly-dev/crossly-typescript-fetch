export interface ListStoryAutoItem {
	enabled: boolean;
	workflowId?: string | null;
	kind: ListStoryAutoItemKindEnum;
	templateId: string;
	label: string;
	description: string;
}
export enum ListStoryAutoItemKindEnum {
	PriceDrops = 'price_drops',
	NewListings = 'new_listings',
	DropStarting = 'drop_starting',
	GoingLive = 'going_live'
}
export function ListStoryAutoItemFromJSON(json: any): ListStoryAutoItem {
	return ListStoryAutoItemFromJSONTyped(json, false);
}
export function ListStoryAutoItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStoryAutoItem {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'workflowId': json['workflowId'] ?? undefined,
		'kind': json['kind'],
		'templateId': json['templateId'],
		'label': json['label'],
		'description': json['description'],
	};
}
export function ListStoryAutoItemToJSON(value?: ListStoryAutoItem | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'workflowId': value.workflowId,
		'kind': value.kind,
		'templateId': value.templateId,
		'label': value.label,
		'description': value.description,
	};
}
