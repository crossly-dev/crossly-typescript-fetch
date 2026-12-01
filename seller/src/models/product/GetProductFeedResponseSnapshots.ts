export interface GetProductFeedResponseSnapshots {
	format: string;
	generatedAt: string;
	itemCount: number;
	bytes: number;
}
export function GetProductFeedResponseSnapshotsFromJSON(json: any): GetProductFeedResponseSnapshots {
	return GetProductFeedResponseSnapshotsFromJSONTyped(json, false);
}
export function GetProductFeedResponseSnapshotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedResponseSnapshots {
	if (json == null) return json;
	return {
		'format': json['format'],
		'generatedAt': json['generatedAt'],
		'itemCount': json['itemCount'],
		'bytes': json['bytes'],
	};
}
export function GetProductFeedResponseSnapshotsToJSON(value?: GetProductFeedResponseSnapshots | null): any {
	if (value == null) return value;
	return {
		'format': value.format,
		'generatedAt': value.generatedAt,
		'itemCount': value.itemCount,
		'bytes': value.bytes,
	};
}
