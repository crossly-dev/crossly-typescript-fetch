export interface ListVaultMarketWorldMarketOpenItemShow {
	id: string;
	status: string;
	scheduledAt?: string | null;
	href: string;
}
export function ListVaultMarketWorldMarketOpenItemShowFromJSON(json: any): ListVaultMarketWorldMarketOpenItemShow {
	return ListVaultMarketWorldMarketOpenItemShowFromJSONTyped(json, false);
}
export function ListVaultMarketWorldMarketOpenItemShowFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldMarketOpenItemShow {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'scheduledAt': json['scheduledAt'] ?? undefined,
		'href': json['href'],
	};
}
export function ListVaultMarketWorldMarketOpenItemShowToJSON(value?: ListVaultMarketWorldMarketOpenItemShow | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'scheduledAt': value.scheduledAt,
		'href': value.href,
	};
}
