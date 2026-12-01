export interface GetWorldExperienceDataUsageResponseDataMemory {
	opsPerMinute: number;
	bytes?: number | null;
	limitBytes?: number | null;
}
export function GetWorldExperienceDataUsageResponseDataMemoryFromJSON(json: any): GetWorldExperienceDataUsageResponseDataMemory {
	return GetWorldExperienceDataUsageResponseDataMemoryFromJSONTyped(json, false);
}
export function GetWorldExperienceDataUsageResponseDataMemoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDataUsageResponseDataMemory {
	if (json == null) return json;
	return {
		'opsPerMinute': json['opsPerMinute'],
		'bytes': json['bytes'] ?? undefined,
		'limitBytes': json['limitBytes'] ?? undefined,
	};
}
export function GetWorldExperienceDataUsageResponseDataMemoryToJSON(value?: GetWorldExperienceDataUsageResponseDataMemory | null): any {
	if (value == null) return value;
	return {
		'opsPerMinute': value.opsPerMinute,
		'bytes': value.bytes,
		'limitBytes': value.limitBytes,
	};
}
