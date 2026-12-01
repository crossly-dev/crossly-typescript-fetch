export interface CreateInventoryCatalogMatchRefreshResponseRun {
	outcome?: string;
	boundSkuId?: string | null;
	proposed?: number;
}
export function CreateInventoryCatalogMatchRefreshResponseRunFromJSON(json: any): CreateInventoryCatalogMatchRefreshResponseRun {
	return CreateInventoryCatalogMatchRefreshResponseRunFromJSONTyped(json, false);
}
export function CreateInventoryCatalogMatchRefreshResponseRunFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCatalogMatchRefreshResponseRun {
	if (json == null) return json;
	return {
		'outcome': json['outcome'] ?? undefined,
		'boundSkuId': json['boundSkuId'] ?? undefined,
		'proposed': json['proposed'] ?? undefined,
	};
}
export function CreateInventoryCatalogMatchRefreshResponseRunToJSON(value?: CreateInventoryCatalogMatchRefreshResponseRun | null): any {
	if (value == null) return value;
	return {
		'outcome': value.outcome,
		'boundSkuId': value.boundSkuId,
		'proposed': value.proposed,
	};
}
