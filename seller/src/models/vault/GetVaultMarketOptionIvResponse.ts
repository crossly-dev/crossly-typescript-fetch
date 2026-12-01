export interface GetVaultMarketOptionIvResponse {
	underlying: string;
	listed: boolean;
	iv?: any | null;
	label: string;
	quality: string;
	derived: boolean;
	expiry?: string;
	refVol?: number;
}
export function GetVaultMarketOptionIvResponseFromJSON(json: any): GetVaultMarketOptionIvResponse {
	return GetVaultMarketOptionIvResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionIvResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionIvResponse {
	if (json == null) return json;
	return {
		'underlying': json['underlying'],
		'listed': json['listed'],
		'iv': json['iv'] ?? undefined,
		'label': json['label'],
		'quality': json['quality'],
		'derived': json['derived'],
		'expiry': json['expiry'] ?? undefined,
		'refVol': json['refVol'] ?? undefined,
	};
}
export function GetVaultMarketOptionIvResponseToJSON(value?: GetVaultMarketOptionIvResponse | null): any {
	if (value == null) return value;
	return {
		'underlying': value.underlying,
		'listed': value.listed,
		'iv': value.iv,
		'label': value.label,
		'quality': value.quality,
		'derived': value.derived,
		'expiry': value.expiry,
		'refVol': value.refVol,
	};
}
