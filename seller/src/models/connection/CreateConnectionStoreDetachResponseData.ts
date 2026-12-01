export interface CreateConnectionStoreDetachResponseData {
	removed: boolean;
	remaining: number;
}
export function CreateConnectionStoreDetachResponseDataFromJSON(json: any): CreateConnectionStoreDetachResponseData {
	return CreateConnectionStoreDetachResponseDataFromJSONTyped(json, false);
}
export function CreateConnectionStoreDetachResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreDetachResponseData {
	if (json == null) return json;
	return {
		'removed': json['removed'],
		'remaining': json['remaining'],
	};
}
export function CreateConnectionStoreDetachResponseDataToJSON(value?: CreateConnectionStoreDetachResponseData | null): any {
	if (value == null) return value;
	return {
		'removed': value.removed,
		'remaining': value.remaining,
	};
}
