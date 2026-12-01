export interface CreateShowroomRequest {
	name: string;
	autoIncludeInventory?: boolean;
	theme?: string | null;
}
export function CreateShowroomRequestFromJSON(json: any): CreateShowroomRequest {
	return CreateShowroomRequestFromJSONTyped(json, false);
}
export function CreateShowroomRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShowroomRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'autoIncludeInventory': json['autoIncludeInventory'] ?? undefined,
		'theme': json['theme'] ?? undefined,
	};
}
export function CreateShowroomRequestToJSON(value?: CreateShowroomRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'autoIncludeInventory': value.autoIncludeInventory,
		'theme': value.theme,
	};
}
