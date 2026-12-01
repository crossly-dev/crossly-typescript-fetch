export interface GetCreatorOverviewResponseChecklist {
	key: string;
	label: string;
	done: boolean;
	href: string;
}
export function GetCreatorOverviewResponseChecklistFromJSON(json: any): GetCreatorOverviewResponseChecklist {
	return GetCreatorOverviewResponseChecklistFromJSONTyped(json, false);
}
export function GetCreatorOverviewResponseChecklistFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorOverviewResponseChecklist {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'done': json['done'],
		'href': json['href'],
	};
}
export function GetCreatorOverviewResponseChecklistToJSON(value?: GetCreatorOverviewResponseChecklist | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'done': value.done,
		'href': value.href,
	};
}
