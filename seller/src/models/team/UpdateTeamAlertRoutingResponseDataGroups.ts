export interface UpdateTeamAlertRoutingResponseDataGroups {
	rule: { [key: string]: any; };
	id: string;
	label: string;
	description: string;
}
export function UpdateTeamAlertRoutingResponseDataGroupsFromJSON(json: any): UpdateTeamAlertRoutingResponseDataGroups {
	return UpdateTeamAlertRoutingResponseDataGroupsFromJSONTyped(json, false);
}
export function UpdateTeamAlertRoutingResponseDataGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamAlertRoutingResponseDataGroups {
	if (json == null) return json;
	return {
		'rule': json['rule'],
		'id': json['id'],
		'label': json['label'],
		'description': json['description'],
	};
}
export function UpdateTeamAlertRoutingResponseDataGroupsToJSON(value?: UpdateTeamAlertRoutingResponseDataGroups | null): any {
	if (value == null) return value;
	return {
		'rule': value.rule,
		'id': value.id,
		'label': value.label,
		'description': value.description,
	};
}
