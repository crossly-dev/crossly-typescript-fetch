export interface CreateBuyerStoreReportResponseData {
	ok: boolean;
	reportId?: string | null;
	/** true = folded into your earlier report that is still under review. */
	updated: boolean;
}
export function CreateBuyerStoreReportResponseDataFromJSON(json: any): CreateBuyerStoreReportResponseData {
	return CreateBuyerStoreReportResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerStoreReportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerStoreReportResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'reportId': json['reportId'] ?? undefined,
		'updated': json['updated'],
	};
}
export function CreateBuyerStoreReportResponseDataToJSON(value?: CreateBuyerStoreReportResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'reportId': value.reportId,
		'updated': value.updated,
	};
}
