export interface ListVaultMarketOptionSeriesItem {
	id: string;
	underlyingKind: ListVaultMarketOptionSeriesItemUnderlyingKindEnum;
	underlying: string;
	code: string;
	name: string;
	status: string;
	eligibility: { [key: string]: any; };
	eligibleAt?: string | null;
	refVol?: number | null;
}
export enum ListVaultMarketOptionSeriesItemUnderlyingKindEnum {
	Key = 'key',
	Share = 'share',
	Index = 'index'
}
export function ListVaultMarketOptionSeriesItemFromJSON(json: any): ListVaultMarketOptionSeriesItem {
	return ListVaultMarketOptionSeriesItemFromJSONTyped(json, false);
}
export function ListVaultMarketOptionSeriesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionSeriesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'underlyingKind': json['underlyingKind'],
		'underlying': json['underlying'],
		'code': json['code'],
		'name': json['name'],
		'status': json['status'],
		'eligibility': json['eligibility'],
		'eligibleAt': json['eligibleAt'] ?? undefined,
		'refVol': json['refVol'] ?? undefined,
	};
}
export function ListVaultMarketOptionSeriesItemToJSON(value?: ListVaultMarketOptionSeriesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'underlyingKind': value.underlyingKind,
		'underlying': value.underlying,
		'code': value.code,
		'name': value.name,
		'status': value.status,
		'eligibility': value.eligibility,
		'eligibleAt': value.eligibleAt,
		'refVol': value.refVol,
	};
}
