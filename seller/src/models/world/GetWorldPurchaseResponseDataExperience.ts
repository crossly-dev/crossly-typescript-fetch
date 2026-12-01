export interface GetWorldPurchaseResponseDataExperience {
	id: string;
	name: string;
	iconUrl?: string | null;
}
export function GetWorldPurchaseResponseDataExperienceFromJSON(json: any): GetWorldPurchaseResponseDataExperience {
	return GetWorldPurchaseResponseDataExperienceFromJSONTyped(json, false);
}
export function GetWorldPurchaseResponseDataExperienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPurchaseResponseDataExperience {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'iconUrl': json['iconUrl'] ?? undefined,
	};
}
export function GetWorldPurchaseResponseDataExperienceToJSON(value?: GetWorldPurchaseResponseDataExperience | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'iconUrl': value.iconUrl,
	};
}
