export interface DeleteWorldPlaceBanResponseData {
	unbanned: boolean;
}
export function DeleteWorldPlaceBanResponseDataFromJSON(json: any): DeleteWorldPlaceBanResponseData {
	return DeleteWorldPlaceBanResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldPlaceBanResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPlaceBanResponseData {
	if (json == null) return json;
	return {
		'unbanned': json['unbanned'],
	};
}
export function DeleteWorldPlaceBanResponseDataToJSON(value?: DeleteWorldPlaceBanResponseData | null): any {
	if (value == null) return value;
	return {
		'unbanned': value.unbanned,
	};
}
