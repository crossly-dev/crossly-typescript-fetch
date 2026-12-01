export interface GetToolboxAssetResponseDataVersions {
	number: number;
	notes: string;
	reviewState: string;
	createdAt: string;
}
export function GetToolboxAssetResponseDataVersionsFromJSON(json: any): GetToolboxAssetResponseDataVersions {
	return GetToolboxAssetResponseDataVersionsFromJSONTyped(json, false);
}
export function GetToolboxAssetResponseDataVersionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetResponseDataVersions {
	if (json == null) return json;
	return {
		'number': json['number'],
		'notes': json['notes'],
		'reviewState': json['reviewState'],
		'createdAt': json['createdAt'],
	};
}
export function GetToolboxAssetResponseDataVersionsToJSON(value?: GetToolboxAssetResponseDataVersions | null): any {
	if (value == null) return value;
	return {
		'number': value.number,
		'notes': value.notes,
		'reviewState': value.reviewState,
		'createdAt': value.createdAt,
	};
}
