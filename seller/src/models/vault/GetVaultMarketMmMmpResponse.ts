export interface GetVaultMarketMmMmpResponse {
	enabled: boolean;
	windowSeconds: number;
	maxUnits?: number | null;
	maxNotionalCents?: number | null;
	freezeSeconds: number;
	frozen: boolean;
	frozenUntil?: string | null;
	trips: number;
	lastTripAt?: string | null;
}
export function GetVaultMarketMmMmpResponseFromJSON(json: any): GetVaultMarketMmMmpResponse {
	return GetVaultMarketMmMmpResponseFromJSONTyped(json, false);
}
export function GetVaultMarketMmMmpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmMmpResponse {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'windowSeconds': json['windowSeconds'],
		'maxUnits': json['maxUnits'] ?? undefined,
		'maxNotionalCents': json['maxNotionalCents'] ?? undefined,
		'freezeSeconds': json['freezeSeconds'],
		'frozen': json['frozen'],
		'frozenUntil': json['frozenUntil'] ?? undefined,
		'trips': json['trips'],
		'lastTripAt': json['lastTripAt'] ?? undefined,
	};
}
export function GetVaultMarketMmMmpResponseToJSON(value?: GetVaultMarketMmMmpResponse | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'windowSeconds': value.windowSeconds,
		'maxUnits': value.maxUnits,
		'maxNotionalCents': value.maxNotionalCents,
		'freezeSeconds': value.freezeSeconds,
		'frozen': value.frozen,
		'frozenUntil': value.frozenUntil,
		'trips': value.trips,
		'lastTripAt': value.lastTripAt,
	};
}
