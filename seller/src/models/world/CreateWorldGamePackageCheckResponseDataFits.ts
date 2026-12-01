export interface CreateWorldGamePackageCheckResponseDataFits {
	desktop: boolean;
	phone: boolean;
}
export function CreateWorldGamePackageCheckResponseDataFitsFromJSON(json: any): CreateWorldGamePackageCheckResponseDataFits {
	return CreateWorldGamePackageCheckResponseDataFitsFromJSONTyped(json, false);
}
export function CreateWorldGamePackageCheckResponseDataFitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageCheckResponseDataFits {
	if (json == null) return json;
	return {
		'desktop': json['desktop'],
		'phone': json['phone'],
	};
}
export function CreateWorldGamePackageCheckResponseDataFitsToJSON(value?: CreateWorldGamePackageCheckResponseDataFits | null): any {
	if (value == null) return value;
	return {
		'desktop': value.desktop,
		'phone': value.phone,
	};
}
