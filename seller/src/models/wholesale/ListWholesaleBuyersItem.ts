import { exists, mapValues } from '../../runtime.ts';
import {
  ListWholesaleBuyersItemCatalogs,
  ListWholesaleBuyersItemCatalogsFromJSON,
  ListWholesaleBuyersItemCatalogsFromJSONTyped,
  ListWholesaleBuyersItemCatalogsToJSON,
} from './ListWholesaleBuyersItemCatalogs.ts';
import {
  ListWholesaleBuyersItemGroups,
  ListWholesaleBuyersItemGroupsFromJSON,
  ListWholesaleBuyersItemGroupsFromJSONTyped,
  ListWholesaleBuyersItemGroupsToJSON,
} from './ListWholesaleBuyersItemGroups.ts';
import {
  ListWholesaleBuyersItemTerms,
  ListWholesaleBuyersItemTermsFromJSON,
  ListWholesaleBuyersItemTermsFromJSONTyped,
  ListWholesaleBuyersItemTermsToJSON,
} from './ListWholesaleBuyersItemTerms.ts';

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
  /**
   * An emailed invite nobody has signed up with yet.
   */
  pending: boolean;
}

export function ListWholesaleBuyersItemFromJSON(json: any): ListWholesaleBuyersItem {
  return ListWholesaleBuyersItemFromJSONTyped(json, false);
}

export function ListWholesaleBuyersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWholesaleBuyersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerUserId': !exists(json, 'buyerUserId') ? undefined : json['buyerUserId'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'businessName': !exists(json, 'businessName') ? undefined : json['businessName'],
    'businessVerifiedAt': !exists(json, 'businessVerifiedAt') ? undefined : (json['businessVerifiedAt'] === null ? null : new Date(json['businessVerifiedAt'])),
    'b2bStatus': !exists(json, 'b2bStatus') ? undefined : json['b2bStatus'],
    'taxExemptStatus': !exists(json, 'taxExemptStatus') ? undefined : json['taxExemptStatus'],
    'taxExemptCertificateUrl': !exists(json, 'taxExemptCertificateUrl') ? undefined : json['taxExemptCertificateUrl'],
    'catalogs': ((json['catalogs'] as Array<any>).map(ListWholesaleBuyersItemCatalogsFromJSON)),
    'groups': ((json['groups'] as Array<any>).map(ListWholesaleBuyersItemGroupsFromJSON)),
    'terms': !exists(json, 'terms') ? undefined : ListWholesaleBuyersItemTermsFromJSON(json['terms']),
    'outstandingCents': json['outstandingCents'],
    'wholesaleSpendCents': json['wholesaleSpendCents'],
    'pending': json['pending'],
  };
}

export function ListWholesaleBuyersItemToJSON(value?: ListWholesaleBuyersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

