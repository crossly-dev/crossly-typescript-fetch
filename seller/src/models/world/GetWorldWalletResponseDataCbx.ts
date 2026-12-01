export interface GetWorldWalletResponseDataCbx {
	available: boolean;
	decimals?: number;
	granted?: string;
	earned?: string;
	connected?: string;
	pendingCents?: number;
}
export function GetWorldWalletResponseDataCbxFromJSON(json: any): GetWorldWalletResponseDataCbx {
	return GetWorldWalletResponseDataCbxFromJSONTyped(json, false);
}
export function GetWorldWalletResponseDataCbxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWalletResponseDataCbx {
	if (json == null) return json;
	return {
		'available': json['available'],
		'decimals': json['decimals'] ?? undefined,
		'granted': json['granted'] ?? undefined,
		'earned': json['earned'] ?? undefined,
		'connected': json['connected'] ?? undefined,
		'pendingCents': json['pendingCents'] ?? undefined,
	};
}
export function GetWorldWalletResponseDataCbxToJSON(value?: GetWorldWalletResponseDataCbx | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'decimals': value.decimals,
		'granted': value.granted,
		'earned': value.earned,
		'connected': value.connected,
		'pendingCents': value.pendingCents,
	};
}
