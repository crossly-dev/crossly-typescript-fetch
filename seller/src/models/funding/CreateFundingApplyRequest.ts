import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingApplyRequestUseBreakdown,
  CreateFundingApplyRequestUseBreakdownFromJSON,
  CreateFundingApplyRequestUseBreakdownFromJSONTyped,
  CreateFundingApplyRequestUseBreakdownToJSON,
} from './CreateFundingApplyRequestUseBreakdown.ts';
import {
  CreateFundingApplyRequestUsesItem,
  CreateFundingApplyRequestUsesItemFromJSON,
  CreateFundingApplyRequestUsesItemFromJSONTyped,
  CreateFundingApplyRequestUsesItemToJSON,
} from './CreateFundingApplyRequestUsesItem.ts';

export interface CreateFundingApplyRequest {
  requestedCents: number;
  legalName?: string;
  entityType?: CreateFundingApplyRequestEntityTypeEnum;
  yearsOperating?: number;
  monthlyRevenueCrosslyCents?: number;
  monthlyRevenueOtherCents?: number;
  uses?: Array<CreateFundingApplyRequestUsesItem>;
  useBreakdown?: Array<CreateFundingApplyRequestUseBreakdown>;
  termDays?: any | null;
  autorepayPct?: number;
  documentFileIds?: Array<string>;
  attest?: boolean;
  acceptedTermsVersion?: string;
  intendedUse?: CreateFundingApplyRequestIntendedUseEnum;
  note?: string;
}

export enum CreateFundingApplyRequestEntityTypeEnum {
  Other = 'other',
  Llc = 'llc',
  Corporation = 'corporation',
  Partnership = 'partnership',
  NonProfit = 'non_profit'
}/**
*/
export enum CreateFundingApplyRequestIntendedUseEnum {
  Other = 'other',
  WholesaleInventory = 'wholesale_inventory',
  SupplierOrder = 'supplier_order',
  BulkSourcing = 'bulk_sourcing'
}

export function CreateFundingApplyRequestFromJSON(json: any): CreateFundingApplyRequest {
  return CreateFundingApplyRequestFromJSONTyped(json, false);
}

export function CreateFundingApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingApplyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requestedCents': json['requestedCents'],
    'legalName': !exists(json, 'legalName') ? undefined : json['legalName'],
    'entityType': !exists(json, 'entityType') ? undefined : json['entityType'],
    'yearsOperating': !exists(json, 'yearsOperating') ? undefined : json['yearsOperating'],
    'monthlyRevenueCrosslyCents': !exists(json, 'monthlyRevenueCrosslyCents') ? undefined : json['monthlyRevenueCrosslyCents'],
    'monthlyRevenueOtherCents': !exists(json, 'monthlyRevenueOtherCents') ? undefined : json['monthlyRevenueOtherCents'],
    'uses': !exists(json, 'uses') ? undefined : ((json['uses'] as Array<any>).map(CreateFundingApplyRequestUsesItemFromJSON)),
    'useBreakdown': !exists(json, 'useBreakdown') ? undefined : ((json['useBreakdown'] as Array<any>).map(CreateFundingApplyRequestUseBreakdownFromJSON)),
    'termDays': !exists(json, 'termDays') ? undefined : json['termDays'],
    'autorepayPct': !exists(json, 'autorepayPct') ? undefined : json['autorepayPct'],
    'documentFileIds': !exists(json, 'documentFileIds') ? undefined : json['documentFileIds'],
    'attest': !exists(json, 'attest') ? undefined : json['attest'],
    'acceptedTermsVersion': !exists(json, 'acceptedTermsVersion') ? undefined : json['acceptedTermsVersion'],
    'intendedUse': !exists(json, 'intendedUse') ? undefined : json['intendedUse'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateFundingApplyRequestToJSON(value?: CreateFundingApplyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requestedCents': value.requestedCents,
    'legalName': value.legalName,
    'entityType': value.entityType,
    'yearsOperating': value.yearsOperating,
    'monthlyRevenueCrosslyCents': value.monthlyRevenueCrosslyCents,
    'monthlyRevenueOtherCents': value.monthlyRevenueOtherCents,
    'uses': value.uses === undefined ? undefined : ((value.uses as Array<any>).map(CreateFundingApplyRequestUsesItemToJSON)),
    'useBreakdown': value.useBreakdown === undefined ? undefined : ((value.useBreakdown as Array<any>).map(CreateFundingApplyRequestUseBreakdownToJSON)),
    'termDays': value.termDays,
    'autorepayPct': value.autorepayPct,
    'documentFileIds': value.documentFileIds,
    'attest': value.attest,
    'acceptedTermsVersion': value.acceptedTermsVersion,
    'intendedUse': value.intendedUse,
    'note': value.note,
  };
}

