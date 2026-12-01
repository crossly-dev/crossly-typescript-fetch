export interface GetOrderPickListResponseGroups {
	/** The bin code; null = items with no bin recorded. */
	bin?: string | null;
	lines: Array<{ [key: string]: any; }>;
}
export function GetOrderPickListResponseGroupsFromJSON(json: any): GetOrderPickListResponseGroups {
	return GetOrderPickListResponseGroupsFromJSONTyped(json, false);
}
export function GetOrderPickListResponseGroupsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderPickListResponseGroups {
	if (json == null) return json;
	return {
		'bin': json['bin'] ?? undefined,
		'lines': json['lines'],
	};
}
export function GetOrderPickListResponseGroupsToJSON(value?: GetOrderPickListResponseGroups | null): any {
	if (value == null) return value;
	return {
		'bin': value.bin,
		'lines': value.lines,
	};
}
