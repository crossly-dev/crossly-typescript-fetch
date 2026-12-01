export interface GetWorldCapabilityWearResponseDataPicks {
	body?: string | null;
	head?: string | null;
	legs?: string | null;
	feet?: string | null;
	back?: string | null;
}
export function GetWorldCapabilityWearResponseDataPicksFromJSON(json: any): GetWorldCapabilityWearResponseDataPicks {
	return GetWorldCapabilityWearResponseDataPicksFromJSONTyped(json, false);
}
export function GetWorldCapabilityWearResponseDataPicksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityWearResponseDataPicks {
	if (json == null) return json;
	return {
		'body': json['body'] ?? undefined,
		'head': json['head'] ?? undefined,
		'legs': json['legs'] ?? undefined,
		'feet': json['feet'] ?? undefined,
		'back': json['back'] ?? undefined,
	};
}
export function GetWorldCapabilityWearResponseDataPicksToJSON(value?: GetWorldCapabilityWearResponseDataPicks | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
		'head': value.head,
		'legs': value.legs,
		'feet': value.feet,
		'back': value.back,
	};
}
