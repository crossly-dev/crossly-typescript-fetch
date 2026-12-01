export interface GetSpatialStreetAdmissionResponseDataToDecide {
	id: string;
	kind: string;
	street: string;
	streetName: string;
	shopName: string;
	shopSlug?: string | null;
	createdAt: string;
}
export function GetSpatialStreetAdmissionResponseDataToDecideFromJSON(json: any): GetSpatialStreetAdmissionResponseDataToDecide {
	return GetSpatialStreetAdmissionResponseDataToDecideFromJSONTyped(json, false);
}
export function GetSpatialStreetAdmissionResponseDataToDecideFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetAdmissionResponseDataToDecide {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'street': json['street'],
		'streetName': json['streetName'],
		'shopName': json['shopName'],
		'shopSlug': json['shopSlug'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetSpatialStreetAdmissionResponseDataToDecideToJSON(value?: GetSpatialStreetAdmissionResponseDataToDecide | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'street': value.street,
		'streetName': value.streetName,
		'shopName': value.shopName,
		'shopSlug': value.shopSlug,
		'createdAt': value.createdAt,
	};
}
