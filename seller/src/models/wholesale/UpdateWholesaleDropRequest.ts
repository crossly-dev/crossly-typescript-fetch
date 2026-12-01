export interface UpdateWholesaleDropRequest {
	status?: UpdateWholesaleDropRequestStatusEnum;
	name?: string;
	description?: string | null;
	coverImageUrl?: string | null;
	dropAt?: string;
	endsAt?: string | null;
	audience?: UpdateWholesaleDropRequestAudienceEnum;
	audienceCatalogId?: string | null;
	depositBps?: number | null;
	shipBy?: string | null;
	balanceNetDays?: number | null;
	perCustomerLimit?: number | null;
	/** Master listing ids (the seller's listings); each must be on Crossly. */
	listingIds?: Array<string>;
	/** Or the Crossly listing rows (platform listing ids, as the Hub's inventory picker has them). */
	platformListingIds?: Array<string>;
}
export enum UpdateWholesaleDropRequestStatusEnum {
	Draft = 'draft',
	Cancelled = 'cancelled',
	Scheduled = 'scheduled'
}/**
*/
export enum UpdateWholesaleDropRequestAudienceEnum {
	Catalog = 'catalog',
	Trade = 'trade'
}
export function UpdateWholesaleDropRequestFromJSON(json: any): UpdateWholesaleDropRequest {
	return UpdateWholesaleDropRequestFromJSONTyped(json, false);
}
export function UpdateWholesaleDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleDropRequest {
	if (json == null) return json;
	return {
		'status': json['status'] ?? undefined,
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'dropAt': json['dropAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'audience': json['audience'] ?? undefined,
		'audienceCatalogId': json['audienceCatalogId'] ?? undefined,
		'depositBps': json['depositBps'] ?? undefined,
		'shipBy': json['shipBy'] ?? undefined,
		'balanceNetDays': json['balanceNetDays'] ?? undefined,
		'perCustomerLimit': json['perCustomerLimit'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
		'platformListingIds': json['platformListingIds'] ?? undefined,
	};
}
export function UpdateWholesaleDropRequestToJSON(value?: UpdateWholesaleDropRequest | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'name': value.name,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'dropAt': value.dropAt,
		'endsAt': value.endsAt,
		'audience': value.audience,
		'audienceCatalogId': value.audienceCatalogId,
		'depositBps': value.depositBps,
		'shipBy': value.shipBy,
		'balanceNetDays': value.balanceNetDays,
		'perCustomerLimit': value.perCustomerLimit,
		'listingIds': value.listingIds,
		'platformListingIds': value.platformListingIds,
	};
}
