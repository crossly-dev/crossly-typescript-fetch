export interface ListVaultMarketWorldCohostsItemShow {
	id: string;
	status: string;
	href: string;
}
export function ListVaultMarketWorldCohostsItemShowFromJSON(json: any): ListVaultMarketWorldCohostsItemShow {
	return ListVaultMarketWorldCohostsItemShowFromJSONTyped(json, false);
}
export function ListVaultMarketWorldCohostsItemShowFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketWorldCohostsItemShow {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'href': json['href'],
	};
}
export function ListVaultMarketWorldCohostsItemShowToJSON(value?: ListVaultMarketWorldCohostsItemShow | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'href': value.href,
	};
}
