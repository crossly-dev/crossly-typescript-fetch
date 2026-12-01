import { ListWholesaleCatalogItemsItemTermsBackorder, ListWholesaleCatalogItemsItemTermsBackorderFromJSON, ListWholesaleCatalogItemsItemTermsBackorderToJSON } from './ListWholesaleCatalogItemsItemTermsBackorder.ts';
import { ListWholesaleCatalogItemsItemTermsMoq, ListWholesaleCatalogItemsItemTermsMoqFromJSON, ListWholesaleCatalogItemsItemTermsMoqToJSON } from './ListWholesaleCatalogItemsItemTermsMoq.ts';
import { ListWholesaleCatalogItemsItemTermsPriceVisibility, ListWholesaleCatalogItemsItemTermsPriceVisibilityFromJSON, ListWholesaleCatalogItemsItemTermsPriceVisibilityToJSON } from './ListWholesaleCatalogItemsItemTermsPriceVisibility.ts';
import { ListWholesaleCatalogItemsItemTermsVerifiedOnly, ListWholesaleCatalogItemsItemTermsVerifiedOnlyFromJSON, ListWholesaleCatalogItemsItemTermsVerifiedOnlyToJSON } from './ListWholesaleCatalogItemsItemTermsVerifiedOnly.ts';
import { ValueSource, ValueSourceFromJSON, ValueSourceToJSON } from '../common/ValueSource.ts';
import { ValueSource2, ValueSource2FromJSON, ValueSource2ToJSON } from '../common/ValueSource2.ts';
export interface ListWholesaleCatalogItemsItemTerms {
	moq: ListWholesaleCatalogItemsItemTermsMoq;
	casePack: ListWholesaleCatalogItemsItemTermsMoq;
	leadTimeDays: ValueSource;
	verifiedOnly: ListWholesaleCatalogItemsItemTermsVerifiedOnly;
	priceVisibility: ListWholesaleCatalogItemsItemTermsPriceVisibility;
	returnPresetId: ValueSource2;
	paymentPresetId: ValueSource2;
	shippingPresetId: ValueSource2;
	orderMinCents: ValueSource;
	maxPerOrder: ValueSource;
	backorder: ListWholesaleCatalogItemsItemTermsBackorder;
	restockEta: ValueSource2;
}
export function ListWholesaleCatalogItemsItemTermsFromJSON(json: any): ListWholesaleCatalogItemsItemTerms {
	return ListWholesaleCatalogItemsItemTermsFromJSONTyped(json, false);
}
export function ListWholesaleCatalogItemsItemTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleCatalogItemsItemTerms {
	if (json == null) return json;
	return {
		'moq': ListWholesaleCatalogItemsItemTermsMoqFromJSON(json['moq']),
		'casePack': ListWholesaleCatalogItemsItemTermsMoqFromJSON(json['casePack']),
		'leadTimeDays': ValueSourceFromJSON(json['leadTimeDays']),
		'verifiedOnly': ListWholesaleCatalogItemsItemTermsVerifiedOnlyFromJSON(json['verifiedOnly']),
		'priceVisibility': ListWholesaleCatalogItemsItemTermsPriceVisibilityFromJSON(json['priceVisibility']),
		'returnPresetId': ValueSource2FromJSON(json['returnPresetId']),
		'paymentPresetId': ValueSource2FromJSON(json['paymentPresetId']),
		'shippingPresetId': ValueSource2FromJSON(json['shippingPresetId']),
		'orderMinCents': ValueSourceFromJSON(json['orderMinCents']),
		'maxPerOrder': ValueSourceFromJSON(json['maxPerOrder']),
		'backorder': ListWholesaleCatalogItemsItemTermsBackorderFromJSON(json['backorder']),
		'restockEta': ValueSource2FromJSON(json['restockEta']),
	};
}
export function ListWholesaleCatalogItemsItemTermsToJSON(value?: ListWholesaleCatalogItemsItemTerms | null): any {
	if (value == null) return value;
	return {
		'moq': ListWholesaleCatalogItemsItemTermsMoqToJSON(value.moq),
		'casePack': ListWholesaleCatalogItemsItemTermsMoqToJSON(value.casePack),
		'leadTimeDays': ValueSourceToJSON(value.leadTimeDays),
		'verifiedOnly': ListWholesaleCatalogItemsItemTermsVerifiedOnlyToJSON(value.verifiedOnly),
		'priceVisibility': ListWholesaleCatalogItemsItemTermsPriceVisibilityToJSON(value.priceVisibility),
		'returnPresetId': ValueSource2ToJSON(value.returnPresetId),
		'paymentPresetId': ValueSource2ToJSON(value.paymentPresetId),
		'shippingPresetId': ValueSource2ToJSON(value.shippingPresetId),
		'orderMinCents': ValueSourceToJSON(value.orderMinCents),
		'maxPerOrder': ValueSourceToJSON(value.maxPerOrder),
		'backorder': ListWholesaleCatalogItemsItemTermsBackorderToJSON(value.backorder),
		'restockEta': ValueSource2ToJSON(value.restockEta),
	};
}
