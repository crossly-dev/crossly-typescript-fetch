export interface GetConnectionStoreResponseDataStores {
	id: string;
	name: string;
	isDefault: boolean;
}
export function GetConnectionStoreResponseDataStoresFromJSON(json: any): GetConnectionStoreResponseDataStores {
	return GetConnectionStoreResponseDataStoresFromJSONTyped(json, false);
}
export function GetConnectionStoreResponseDataStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionStoreResponseDataStores {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'isDefault': json['isDefault'],
	};
}
export function GetConnectionStoreResponseDataStoresToJSON(value?: GetConnectionStoreResponseDataStores | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'isDefault': value.isDefault,
	};
}
