export interface CreateWorldGameReportResponseData {
	reported: boolean;
}
export function CreateWorldGameReportResponseDataFromJSON(json: any): CreateWorldGameReportResponseData {
	return CreateWorldGameReportResponseDataFromJSONTyped(json, false);
}
export function CreateWorldGameReportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameReportResponseData {
	if (json == null) return json;
	return {
		'reported': json['reported'],
	};
}
export function CreateWorldGameReportResponseDataToJSON(value?: CreateWorldGameReportResponseData | null): any {
	if (value == null) return value;
	return {
		'reported': value.reported,
	};
}
