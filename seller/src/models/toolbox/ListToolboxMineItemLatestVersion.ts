export interface ListToolboxMineItemLatestVersion {
	number: number;
	reviewState: string;
	reviewNote?: string | null;
}
export function ListToolboxMineItemLatestVersionFromJSON(json: any): ListToolboxMineItemLatestVersion {
	return ListToolboxMineItemLatestVersionFromJSONTyped(json, false);
}
export function ListToolboxMineItemLatestVersionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxMineItemLatestVersion {
	if (json == null) return json;
	return {
		'number': json['number'],
		'reviewState': json['reviewState'],
		'reviewNote': json['reviewNote'] ?? undefined,
	};
}
export function ListToolboxMineItemLatestVersionToJSON(value?: ListToolboxMineItemLatestVersion | null): any {
	if (value == null) return value;
	return {
		'number': value.number,
		'reviewState': value.reviewState,
		'reviewNote': value.reviewNote,
	};
}
