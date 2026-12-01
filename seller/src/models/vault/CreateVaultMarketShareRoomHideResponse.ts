export interface CreateVaultMarketShareRoomHideResponse {
	id: string;
	hidden: boolean;
}
export function CreateVaultMarketShareRoomHideResponseFromJSON(json: any): CreateVaultMarketShareRoomHideResponse {
	return CreateVaultMarketShareRoomHideResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketShareRoomHideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareRoomHideResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'hidden': json['hidden'],
	};
}
export function CreateVaultMarketShareRoomHideResponseToJSON(value?: CreateVaultMarketShareRoomHideResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'hidden': value.hidden,
	};
}
