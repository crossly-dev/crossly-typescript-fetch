import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPartnerApplyResponsePartner {
  id: string;
  userId: string;
  status: CreateVaultMarketPartnerApplyResponsePartnerStatusEnum;
  shopName: string;
  address?: { [key: string]: any; } | null;
  website?: string | null;
  note?: string | null;
  code?: string | null;
  shareBps: number;
  capCents: number;
  appliedAt: string;
  decidedAt?: string | null;
  decisionNote?: string | null;
  postalCode?: string | null;
  hours?: { [key: string]: any; } | null;
  services: Array<string>;
  listed: boolean;
}

export enum CreateVaultMarketPartnerApplyResponsePartnerStatusEnum {
  Applied = 'applied',
  Rejected = 'rejected',
  Approved = 'approved',
  Suspended = 'suspended'
}

export function CreateVaultMarketPartnerApplyResponsePartnerFromJSON(json: any): CreateVaultMarketPartnerApplyResponsePartner {
  return CreateVaultMarketPartnerApplyResponsePartnerFromJSONTyped(json, false);
}

export function CreateVaultMarketPartnerApplyResponsePartnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPartnerApplyResponsePartner {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'userId': json['userId'],
    'status': json['status'],
    'shopName': json['shopName'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'website': !exists(json, 'website') ? undefined : json['website'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'shareBps': json['shareBps'],
    'capCents': json['capCents'],
    'appliedAt': json['appliedAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'decisionNote': !exists(json, 'decisionNote') ? undefined : json['decisionNote'],
    'postalCode': !exists(json, 'postalCode') ? undefined : json['postalCode'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
    'services': json['services'],
    'listed': json['listed'],
  };
}

export function CreateVaultMarketPartnerApplyResponsePartnerToJSON(value?: CreateVaultMarketPartnerApplyResponsePartner | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'userId': value.userId,
    'status': value.status,
    'shopName': value.shopName,
    'address': value.address,
    'website': value.website,
    'note': value.note,
    'code': value.code,
    'shareBps': value.shareBps,
    'capCents': value.capCents,
    'appliedAt': value.appliedAt,
    'decidedAt': value.decidedAt,
    'decisionNote': value.decisionNote,
    'postalCode': value.postalCode,
    'hours': value.hours,
    'services': value.services,
    'listed': value.listed,
  };
}

