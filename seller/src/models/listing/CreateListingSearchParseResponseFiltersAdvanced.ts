export interface CreateListingSearchParseResponseFiltersAdvanced {
	createdFrom?: string | null;
	createdTo?: string | null;
	modifiedFrom?: string | null;
	modifiedTo?: string | null;
	soldFrom?: string | null;
	soldTo?: string | null;
	lastListedFrom?: string | null;
	lastListedTo?: string | null;
	brand?: string | null;
	category?: string | null;
	minPrice?: string | null;
	maxPrice?: string | null;
	importOrigin?: CreateListingSearchParseResponseFiltersAdvancedImportOriginEnum;
	missingSaleDetails?: boolean | null;
	duplicates?: boolean | null;
	listedOutOfStock?: boolean | null;
	stillLive?: boolean | null;
	managedByApp?: boolean | null;
	promotedOn?: string | null;
	boosted?: boolean | null;
}
export enum CreateListingSearchParseResponseFiltersAdvancedImportOriginEnum {
	Manual = 'manual',
	Imported = 'imported',
	Orphan = 'orphan'
}
export function CreateListingSearchParseResponseFiltersAdvancedFromJSON(json: any): CreateListingSearchParseResponseFiltersAdvanced {
	return CreateListingSearchParseResponseFiltersAdvancedFromJSONTyped(json, false);
}
export function CreateListingSearchParseResponseFiltersAdvancedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingSearchParseResponseFiltersAdvanced {
	if (json == null) return json;
	return {
		'createdFrom': json['createdFrom'] ?? undefined,
		'createdTo': json['createdTo'] ?? undefined,
		'modifiedFrom': json['modifiedFrom'] ?? undefined,
		'modifiedTo': json['modifiedTo'] ?? undefined,
		'soldFrom': json['soldFrom'] ?? undefined,
		'soldTo': json['soldTo'] ?? undefined,
		'lastListedFrom': json['lastListedFrom'] ?? undefined,
		'lastListedTo': json['lastListedTo'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'category': json['category'] ?? undefined,
		'minPrice': json['minPrice'] ?? undefined,
		'maxPrice': json['maxPrice'] ?? undefined,
		'importOrigin': json['importOrigin'] ?? undefined,
		'missingSaleDetails': json['missingSaleDetails'] ?? undefined,
		'duplicates': json['duplicates'] ?? undefined,
		'listedOutOfStock': json['listedOutOfStock'] ?? undefined,
		'stillLive': json['stillLive'] ?? undefined,
		'managedByApp': json['managedByApp'] ?? undefined,
		'promotedOn': json['promotedOn'] ?? undefined,
		'boosted': json['boosted'] ?? undefined,
	};
}
export function CreateListingSearchParseResponseFiltersAdvancedToJSON(value?: CreateListingSearchParseResponseFiltersAdvanced | null): any {
	if (value == null) return value;
	return {
		'createdFrom': value.createdFrom,
		'createdTo': value.createdTo,
		'modifiedFrom': value.modifiedFrom,
		'modifiedTo': value.modifiedTo,
		'soldFrom': value.soldFrom,
		'soldTo': value.soldTo,
		'lastListedFrom': value.lastListedFrom,
		'lastListedTo': value.lastListedTo,
		'brand': value.brand,
		'category': value.category,
		'minPrice': value.minPrice,
		'maxPrice': value.maxPrice,
		'importOrigin': value.importOrigin,
		'missingSaleDetails': value.missingSaleDetails,
		'duplicates': value.duplicates,
		'listedOutOfStock': value.listedOutOfStock,
		'stillLive': value.stillLive,
		'managedByApp': value.managedByApp,
		'promotedOn': value.promotedOn,
		'boosted': value.boosted,
	};
}
