import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultReceiptsItem {
  form: ListVaultReceiptsItemFormEnum;
  termsVersion: string;
  status: ListVaultReceiptsItemStatusEnum;
  pledged: boolean;
  certNo?: string | null;
  holderHash: string;
  head: string;
  events: number;
  issuedAt: string;
  updatedAt: string;
  closedAt?: string | null;
  bookKey: string;
  title?: string | null;
  imageUrl?: string | null;
  receiptNo: string;
  issuer: string;
  vaultItemId: string;
}

export enum ListVaultReceiptsItemFormEnum {
  NonNegotiable = 'non_negotiable',
  Negotiable = 'negotiable'
}/**
*/
export enum ListVaultReceiptsItemStatusEnum {
  Void = 'void',
  Pledged = 'pledged',
  Issued = 'issued',
  Transferred = 'transferred',
  Surrendered = 'surrendered'
}

export function ListVaultReceiptsItemFromJSON(json: any): ListVaultReceiptsItem {
  return ListVaultReceiptsItemFromJSONTyped(json, false);
}

export function ListVaultReceiptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultReceiptsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'form': json['form'],
    'termsVersion': json['termsVersion'],
    'status': json['status'],
    'pledged': json['pledged'],
    'certNo': !exists(json, 'certNo') ? undefined : json['certNo'],
    'holderHash': json['holderHash'],
    'head': json['head'],
    'events': json['events'],
    'issuedAt': json['issuedAt'],
    'updatedAt': json['updatedAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'bookKey': json['bookKey'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'receiptNo': json['receiptNo'],
    'issuer': json['issuer'],
    'vaultItemId': json['vaultItemId'],
  };
}

export function ListVaultReceiptsItemToJSON(value?: ListVaultReceiptsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'form': value.form,
    'termsVersion': value.termsVersion,
    'status': value.status,
    'pledged': value.pledged,
    'certNo': value.certNo,
    'holderHash': value.holderHash,
    'head': value.head,
    'events': value.events,
    'issuedAt': value.issuedAt,
    'updatedAt': value.updatedAt,
    'closedAt': value.closedAt,
    'bookKey': value.bookKey,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'receiptNo': value.receiptNo,
    'issuer': value.issuer,
    'vaultItemId': value.vaultItemId,
  };
}

