export interface ListConnectionHealthItemForecast {
	/** ISO; null = nothing known ends this connection on a date. */
	expiresAt?: string | null;
	source?: ListConnectionHealthItemForecastSourceEnum;
	/** Whole days left, rounded up (0 = today or already past); null with no expiry. */
	daysLeft?: number | null;
	/** Alive and inside EXPIRING_SOON_DAYS. A dead connection is never "expiring": it already ended. */
	expiringSoon: boolean;
	/** The platform's typical lifetime, when it has one (CONNECTION_LIFETIMES). */
	lifetimeDays?: number | null;
}
export enum ListConnectionHealthItemForecastSourceEnum {
	Token = 'token',
	Typical = 'typical'
}
export function ListConnectionHealthItemForecastFromJSON(json: any): ListConnectionHealthItemForecast {
	return ListConnectionHealthItemForecastFromJSONTyped(json, false);
}
export function ListConnectionHealthItemForecastFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionHealthItemForecast {
	if (json == null) return json;
	return {
		'expiresAt': json['expiresAt'] ?? undefined,
		'source': json['source'] ?? undefined,
		'daysLeft': json['daysLeft'] ?? undefined,
		'expiringSoon': json['expiringSoon'],
		'lifetimeDays': json['lifetimeDays'] ?? undefined,
	};
}
export function ListConnectionHealthItemForecastToJSON(value?: ListConnectionHealthItemForecast | null): any {
	if (value == null) return value;
	return {
		'expiresAt': value.expiresAt,
		'source': value.source,
		'daysLeft': value.daysLeft,
		'expiringSoon': value.expiringSoon,
		'lifetimeDays': value.lifetimeDays,
	};
}
