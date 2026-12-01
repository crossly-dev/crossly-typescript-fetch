import { CreateListingBulkDelistPreviewResponseMarketplaces, CreateListingBulkDelistPreviewResponseMarketplacesFromJSON, CreateListingBulkDelistPreviewResponseMarketplacesToJSON } from './CreateListingBulkDelistPreviewResponseMarketplaces.ts';
export interface CreateListingBulkDelistPreviewResponse {
	marketplaces: Array<CreateListingBulkDelistPreviewResponseMarketplaces>;
	totalActive: number;
	totalSelected: number;
	matched: number;
}
export function CreateListingBulkDelistPreviewResponseFromJSON(json: any): CreateListingBulkDelistPreviewResponse {
	return CreateListingBulkDelistPreviewResponseFromJSONTyped(json, false);
}
export function CreateListingBulkDelistPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDelistPreviewResponse {
	if (json == null) return json;
	return {
		'marketplaces': ((json['marketplaces'] as Array<any>).map(CreateListingBulkDelistPreviewResponseMarketplacesFromJSON)),
		'totalActive': json['totalActive'],
		'totalSelected': json['totalSelected'],
		'matched': json['matched'],
	};
}
export function CreateListingBulkDelistPreviewResponseToJSON(value?: CreateListingBulkDelistPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'marketplaces': ((value.marketplaces as Array<any>).map(CreateListingBulkDelistPreviewResponseMarketplacesToJSON)),
		'totalActive': value.totalActive,
		'totalSelected': value.totalSelected,
		'matched': value.matched,
	};
}
