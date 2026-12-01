export interface GetInventoryLabelStatResponseLabels {
	label: string;
	itemCount: number;
	color?: string | null;
}
export function GetInventoryLabelStatResponseLabelsFromJSON(json: any): GetInventoryLabelStatResponseLabels {
	return GetInventoryLabelStatResponseLabelsFromJSONTyped(json, false);
}
export function GetInventoryLabelStatResponseLabelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelStatResponseLabels {
	if (json == null) return json;
	return {
		'label': json['label'],
		'itemCount': json['itemCount'],
		'color': json['color'] ?? undefined,
	};
}
export function GetInventoryLabelStatResponseLabelsToJSON(value?: GetInventoryLabelStatResponseLabels | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'itemCount': value.itemCount,
		'color': value.color,
	};
}
