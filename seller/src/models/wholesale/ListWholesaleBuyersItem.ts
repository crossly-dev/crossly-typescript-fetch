import { exists } from '../../runtime.ts';
import { ListWholesaleBuyersItemCatalogs, ListWholesaleBuyersItemCatalogsFromJSON, ListWholesaleBuyersItemCatalogsToJSON } from './ListWholesaleBuyersItemCatalogs.ts';
import { ListWholesaleBuyersItemGroups, ListWholesaleBuyersItemGroupsFromJSON, ListWholesaleBuyersItemGroupsToJSON } from './ListWholesaleBuyersItemGroups.ts';
import { ListWholesaleBuyersItemTerms, ListWholesaleBuyersItemTermsFromJSON, ListWholesaleBuyersItemTermsToJSON } from './ListWholesaleBuyersItemTerms.ts';
export interface ListWholesaleBuyersItem {
	buyerUserId?: string | null;
	email?: string | null;
	name?: string | null;
	businessName?: string | null;
	businessVerifiedAt?: Date | null;
	b2bStatus?: string | null;
	taxExemptStatus?: string | null;
	taxExemptCertificateUrl?: string | null;
	catalogs: Array<ListWholesaleBuyersItemCatalogs>;
	groups: Array<ListWholesaleBuyersItemGroups>;
	terms?: ListWholesaleBuyersItemTerms | null;
	outstandingCents: number;
	wholesaleSpendCents: number;
	/** An emailed invite nobody has signed up with yet. */
	pending: boolean;
}
export function ListWholesaleBuyersItemFromJSON(json: any): ListWholesaleBuyersItem {
	return ListWholesaleBuyersItemFromJSONTyped(json, false);
}
export function ListWholesaleBuyersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleBuyersItem {
	if (json == null) return json;
	return {
		'buyerUserId': json['buyerUserId'] ?? undefined,
		'email': json['email'] ?? undefined,
		'name': json['name'] ?? undefined,
		'businessName': json['businessName'] ?? undefined,
		'businessVerifiedAt': !exists(json, 'businessVerifiedAt') ? undefined : (json['businessVerifiedAt'] === null ? null : new Date(json['businessVerifiedAt'])),
		'b2bStatus': json['b2bStatus'] ?? undefined,
		'taxExemptStatus': json['taxExemptStatus'] ?? undefined,
		'taxExemptCertificateUrl': json['taxExemptCertificateUrl'] ?? undefined,
		'catalogs': ((json['catalogs'] as Array<any>).map(ListWholesaleBuyersItemCatalogsFromJSON)),
		'groups': ((json['groups'] as Array<any>).map(ListWholesaleBuyersItemGroupsFromJSON)),
		'terms': !exists(json, 'terms') ? undefined : ListWholesaleBuyersItemTermsFromJSON(json['terms']),
		'outstandingCents': json['outstandingCents'],
		'wholesaleSpendCents': json['wholesaleSpendCents'],
		'pending': json['pending'],
	};
}
export function ListWholesaleBuyersItemToJSON(value?: ListWholesaleBuyersItem | null): any {
	if (value == null) return value;
	return {
		'buyerUserId': value.buyerUserId,
		'email': value.email,
		'name': value.name,
		'businessName': value.businessName,
		'businessVerifiedAt': value.businessVerifiedAt === undefined ? undefined : (value.businessVerifiedAt === null ? null : value.businessVerifiedAt.toISOString()),
		'b2bStatus': value.b2bStatus,
		'taxExemptStatus': value.taxExemptStatus,
		'taxExemptCertificateUrl': value.taxExemptCertificateUrl,
		'catalogs': ((value.catalogs as Array<any>).map(ListWholesaleBuyersItemCatalogsToJSON)),
		'groups': ((value.groups as Array<any>).map(ListWholesaleBuyersItemGroupsToJSON)),
		'terms': ListWholesaleBuyersItemTermsToJSON(value.terms),
		'outstandingCents': value.outstandingCents,
		'wholesaleSpendCents': value.wholesaleSpendCents,
		'pending': value.pending,
	};
}
