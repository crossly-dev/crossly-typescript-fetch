import { GetInventoryLabelStatResponseLabels, GetInventoryLabelStatResponseLabelsFromJSON, GetInventoryLabelStatResponseLabelsToJSON } from './GetInventoryLabelStatResponseLabels.ts';
export interface GetInventoryLabelStatResponse {
	labels: Array<GetInventoryLabelStatResponseLabels>;
}
export function GetInventoryLabelStatResponseFromJSON(json: any): GetInventoryLabelStatResponse {
	return GetInventoryLabelStatResponseFromJSONTyped(json, false);
}
export function GetInventoryLabelStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelStatResponse {
	if (json == null) return json;
	return {
		'labels': ((json['labels'] as Array<any>).map(GetInventoryLabelStatResponseLabelsFromJSON)),
	};
}
export function GetInventoryLabelStatResponseToJSON(value?: GetInventoryLabelStatResponse | null): any {
	if (value == null) return value;
	return {
		'labels': ((value.labels as Array<any>).map(GetInventoryLabelStatResponseLabelsToJSON)),
	};
}
