export interface CreateToolboxAssetUseRequest {
	experienceId: string;
	placeId: string;
	parentId?: string;
	insert?: boolean;
}
export function CreateToolboxAssetUseRequestFromJSON(json: any): CreateToolboxAssetUseRequest {
	return CreateToolboxAssetUseRequestFromJSONTyped(json, false);
}
export function CreateToolboxAssetUseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseRequest {
	if (json == null) return json;
	return {
		'experienceId': json['experienceId'],
		'placeId': json['placeId'],
		'parentId': json['parentId'] ?? undefined,
		'insert': json['insert'] ?? undefined,
	};
}
export function CreateToolboxAssetUseRequestToJSON(value?: CreateToolboxAssetUseRequest | null): any {
	if (value == null) return value;
	return {
		'experienceId': value.experienceId,
		'placeId': value.placeId,
		'parentId': value.parentId,
		'insert': value.insert,
	};
}
