export interface CreateListingDiscrepancyResolveResponse {
	ok: boolean;
	bulkJobId?: string | null;
}
export function CreateListingDiscrepancyResolveResponseFromJSON(json: any): CreateListingDiscrepancyResolveResponse {
	return CreateListingDiscrepancyResolveResponseFromJSONTyped(json, false);
}
export function CreateListingDiscrepancyResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDiscrepancyResolveResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'bulkJobId': json['bulkJobId'] ?? undefined,
	};
}
export function CreateListingDiscrepancyResolveResponseToJSON(value?: CreateListingDiscrepancyResolveResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'bulkJobId': value.bulkJobId,
	};
}
