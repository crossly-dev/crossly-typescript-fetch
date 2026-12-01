import { exists } from '../../runtime.ts';
import { GetBuyerWholesaleCatalogApplyResponseDataCatalog, GetBuyerWholesaleCatalogApplyResponseDataCatalogFromJSON, GetBuyerWholesaleCatalogApplyResponseDataCatalogToJSON } from './GetBuyerWholesaleCatalogApplyResponseDataCatalog.ts';
import { GetBuyerWholesaleCatalogApplyResponseDataPrefill, GetBuyerWholesaleCatalogApplyResponseDataPrefillFromJSON, GetBuyerWholesaleCatalogApplyResponseDataPrefillToJSON } from './GetBuyerWholesaleCatalogApplyResponseDataPrefill.ts';
import { GetBuyerWholesaleCatalogApplyResponseDataRequirements, GetBuyerWholesaleCatalogApplyResponseDataRequirementsFromJSON, GetBuyerWholesaleCatalogApplyResponseDataRequirementsToJSON } from './GetBuyerWholesaleCatalogApplyResponseDataRequirements.ts';
export interface GetBuyerWholesaleCatalogApplyResponseData {
	applicable: boolean;
	catalog?: GetBuyerWholesaleCatalogApplyResponseDataCatalog | null;
	sellerName?: string | null;
	requirements: GetBuyerWholesaleCatalogApplyResponseDataRequirements;
	prefill: GetBuyerWholesaleCatalogApplyResponseDataPrefill;
}
export function GetBuyerWholesaleCatalogApplyResponseDataFromJSON(json: any): GetBuyerWholesaleCatalogApplyResponseData {
	return GetBuyerWholesaleCatalogApplyResponseDataFromJSONTyped(json, false);
}
export function GetBuyerWholesaleCatalogApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCatalogApplyResponseData {
	if (json == null) return json;
	return {
		'applicable': json['applicable'],
		'catalog': !exists(json, 'catalog') ? undefined : GetBuyerWholesaleCatalogApplyResponseDataCatalogFromJSON(json['catalog']),
		'sellerName': json['sellerName'] ?? undefined,
		'requirements': GetBuyerWholesaleCatalogApplyResponseDataRequirementsFromJSON(json['requirements']),
		'prefill': GetBuyerWholesaleCatalogApplyResponseDataPrefillFromJSON(json['prefill']),
	};
}
export function GetBuyerWholesaleCatalogApplyResponseDataToJSON(value?: GetBuyerWholesaleCatalogApplyResponseData | null): any {
	if (value == null) return value;
	return {
		'applicable': value.applicable,
		'catalog': GetBuyerWholesaleCatalogApplyResponseDataCatalogToJSON(value.catalog),
		'sellerName': value.sellerName,
		'requirements': GetBuyerWholesaleCatalogApplyResponseDataRequirementsToJSON(value.requirements),
		'prefill': GetBuyerWholesaleCatalogApplyResponseDataPrefillToJSON(value.prefill),
	};
}
