export interface GetVaultMarketCreditResponseEvents {
	createdAt: string;
	bookedAt?: string | null;
	kind: string;
	cents: number;
	status: string;
	note?: string | null;
}
export function GetVaultMarketCreditResponseEventsFromJSON(json: any): GetVaultMarketCreditResponseEvents {
	return GetVaultMarketCreditResponseEventsFromJSONTyped(json, false);
}
export function GetVaultMarketCreditResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreditResponseEvents {
	if (json == null) return json;
	return {
		'createdAt': json['createdAt'],
		'bookedAt': json['bookedAt'] ?? undefined,
		'kind': json['kind'],
		'cents': json['cents'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
	};
}
export function GetVaultMarketCreditResponseEventsToJSON(value?: GetVaultMarketCreditResponseEvents | null): any {
	if (value == null) return value;
	return {
		'createdAt': value.createdAt,
		'bookedAt': value.bookedAt,
		'kind': value.kind,
		'cents': value.cents,
		'status': value.status,
		'note': value.note,
	};
}
