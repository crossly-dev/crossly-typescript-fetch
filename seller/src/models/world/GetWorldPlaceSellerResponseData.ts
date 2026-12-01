export interface GetWorldPlaceSellerResponseData {
	username: string;
	name?: string | null;
}
export function GetWorldPlaceSellerResponseDataFromJSON(json: any): GetWorldPlaceSellerResponseData {
	return GetWorldPlaceSellerResponseDataFromJSONTyped(json, false);
}
export function GetWorldPlaceSellerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceSellerResponseData {
	if (json == null) return json;
	return {
		'username': json['username'],
		'name': json['name'] ?? undefined,
	};
}
export function GetWorldPlaceSellerResponseDataToJSON(value?: GetWorldPlaceSellerResponseData | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
		'name': value.name,
	};
}
