export interface CreateWholesaleDropRequest {
	name: string;
	dropAt: string;
	audience: CreateWholesaleDropRequestAudienceEnum;
	kind?: CreateWholesaleDropRequestKindEnum;
	description?: string | null;
	coverImageUrl?: string | null;
	endsAt?: string | null;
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
export enum CreateWholesaleDropRequestAudienceEnum {
	Catalog = 'catalog',
	Trade = 'trade'
}/**
*/
export enum CreateWholesaleDropRequestKindEnum {
	Release = 'release',
	Prebook = 'prebook'
}
export function CreateWholesaleDropRequestFromJSON(json: any): CreateWholesaleDropRequest {
	return CreateWholesaleDropRequestFromJSONTyped(json, false);
}
export function CreateWholesaleDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleDropRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'dropAt': json['dropAt'],
		'audience': json['audience'],
		'kind': json['kind'] ?? undefined,
		'description': json['description'] ?? undefined,
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'audienceCatalogId': json['audienceCatalogId'] ?? undefined,
		'depositBps': json['depositBps'] ?? undefined,
		'shipBy': json['shipBy'] ?? undefined,
		'balanceNetDays': json['balanceNetDays'] ?? undefined,
		'perCustomerLimit': json['perCustomerLimit'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
		'platformListingIds': json['platformListingIds'] ?? undefined,
	};
}
export function CreateWholesaleDropRequestToJSON(value?: CreateWholesaleDropRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'dropAt': value.dropAt,
		'audience': value.audience,
		'kind': value.kind,
		'description': value.description,
		'coverImageUrl': value.coverImageUrl,
		'endsAt': value.endsAt,
		'audienceCatalogId': value.audienceCatalogId,
		'depositBps': value.depositBps,
		'shipBy': value.shipBy,
		'balanceNetDays': value.balanceNetDays,
		'perCustomerLimit': value.perCustomerLimit,
		'listingIds': value.listingIds,
		'platformListingIds': value.platformListingIds,
	};
}
