import { exists } from '../../runtime.ts';
import { CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom, CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSON, CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromToJSON } from './CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom.ts';
export interface CreateStorefrontSitePreviewResponseDataTradeTerms {
	storefrontId: string;
	storeSlug: string;
	companyName?: string | null;
	orderMinCents?: number | null;
	firstOrderMinCents?: number | null;
	reorderMinCents?: number | null;
	leadTimeDays?: number | null;
	moqDefault?: number | null;
	casePackDefault?: number | null;
	backorders?: string | null;
	shipsFrom?: CreateStorefrontSitePreviewResponseDataTradeTermsShipsFrom | null;
	/** Payment methods the store's payment preset accepts (card, cbx, ach, on_account…). */
	paymentMethods: Array<string>;
	/** Net days when this viewer is approved for terms; null otherwise. */
	netDays?: number | null;
	returnsSummary?: string | null;
	brandsCarried: Array<string>;
	categories: Array<string>;
	verifiedOnly: boolean;
	requiresResaleCert: boolean;
	applyPath: string;
}
export function CreateStorefrontSitePreviewResponseDataTradeTermsFromJSON(json: any): CreateStorefrontSitePreviewResponseDataTradeTerms {
	return CreateStorefrontSitePreviewResponseDataTradeTermsFromJSONTyped(json, false);
}
export function CreateStorefrontSitePreviewResponseDataTradeTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataTradeTerms {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'],
		'storeSlug': json['storeSlug'],
		'companyName': json['companyName'] ?? undefined,
		'orderMinCents': json['orderMinCents'] ?? undefined,
		'firstOrderMinCents': json['firstOrderMinCents'] ?? undefined,
		'reorderMinCents': json['reorderMinCents'] ?? undefined,
		'leadTimeDays': json['leadTimeDays'] ?? undefined,
		'moqDefault': json['moqDefault'] ?? undefined,
		'casePackDefault': json['casePackDefault'] ?? undefined,
		'backorders': json['backorders'] ?? undefined,
		'shipsFrom': !exists(json, 'shipsFrom') ? undefined : CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromFromJSON(json['shipsFrom']),
		'paymentMethods': json['paymentMethods'],
		'netDays': json['netDays'] ?? undefined,
		'returnsSummary': json['returnsSummary'] ?? undefined,
		'brandsCarried': json['brandsCarried'],
		'categories': json['categories'],
		'verifiedOnly': json['verifiedOnly'],
		'requiresResaleCert': json['requiresResaleCert'],
		'applyPath': json['applyPath'],
	};
}
export function CreateStorefrontSitePreviewResponseDataTradeTermsToJSON(value?: CreateStorefrontSitePreviewResponseDataTradeTerms | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'storeSlug': value.storeSlug,
		'companyName': value.companyName,
		'orderMinCents': value.orderMinCents,
		'firstOrderMinCents': value.firstOrderMinCents,
		'reorderMinCents': value.reorderMinCents,
		'leadTimeDays': value.leadTimeDays,
		'moqDefault': value.moqDefault,
		'casePackDefault': value.casePackDefault,
		'backorders': value.backorders,
		'shipsFrom': CreateStorefrontSitePreviewResponseDataTradeTermsShipsFromToJSON(value.shipsFrom),
		'paymentMethods': value.paymentMethods,
		'netDays': value.netDays,
		'returnsSummary': value.returnsSummary,
		'brandsCarried': value.brandsCarried,
		'categories': value.categories,
		'verifiedOnly': value.verifiedOnly,
		'requiresResaleCert': value.requiresResaleCert,
		'applyPath': value.applyPath,
	};
}
