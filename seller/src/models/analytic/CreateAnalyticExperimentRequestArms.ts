export interface CreateAnalyticExperimentRequestArms {
	label?: CreateAnalyticExperimentRequestArmsLabelEnum;
	platformListingId: string;
}
export enum CreateAnalyticExperimentRequestArmsLabelEnum {
	A = 'A',
	B = 'B',
	C = 'C',
	D = 'D'
}
export function CreateAnalyticExperimentRequestArmsFromJSON(json: any): CreateAnalyticExperimentRequestArms {
	return CreateAnalyticExperimentRequestArmsFromJSONTyped(json, false);
}
export function CreateAnalyticExperimentRequestArmsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticExperimentRequestArms {
	if (json == null) return json;
	return {
		'label': json['label'] ?? undefined,
		'platformListingId': json['platformListingId'],
	};
}
export function CreateAnalyticExperimentRequestArmsToJSON(value?: CreateAnalyticExperimentRequestArms | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'platformListingId': value.platformListingId,
	};
}
