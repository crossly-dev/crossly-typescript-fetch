export interface GetAnalyticBenchmarkSharingResponseData {
	sharing: boolean;
	updatedAt?: string | null;
}
export function GetAnalyticBenchmarkSharingResponseDataFromJSON(json: any): GetAnalyticBenchmarkSharingResponseData {
	return GetAnalyticBenchmarkSharingResponseDataFromJSONTyped(json, false);
}
export function GetAnalyticBenchmarkSharingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkSharingResponseData {
	if (json == null) return json;
	return {
		'sharing': json['sharing'],
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function GetAnalyticBenchmarkSharingResponseDataToJSON(value?: GetAnalyticBenchmarkSharingResponseData | null): any {
	if (value == null) return value;
	return {
		'sharing': value.sharing,
		'updatedAt': value.updatedAt,
	};
}
