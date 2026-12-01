export interface CreateNftMarketExternalResaleResponse {
	routed: boolean;
	cosmeticId?: string | null;
}
export function CreateNftMarketExternalResaleResponseFromJSON(json: any): CreateNftMarketExternalResaleResponse {
	return CreateNftMarketExternalResaleResponseFromJSONTyped(json, false);
}
export function CreateNftMarketExternalResaleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNftMarketExternalResaleResponse {
	if (json == null) return json;
	return {
		'routed': json['routed'],
		'cosmeticId': json['cosmeticId'] ?? undefined,
	};
}
export function CreateNftMarketExternalResaleResponseToJSON(value?: CreateNftMarketExternalResaleResponse | null): any {
	if (value == null) return value;
	return {
		'routed': value.routed,
		'cosmeticId': value.cosmeticId,
	};
}
