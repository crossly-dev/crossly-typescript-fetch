import { exists } from '../../runtime.ts';
import { CreateFundingApplyRequestUseBreakdown, CreateFundingApplyRequestUseBreakdownFromJSON, CreateFundingApplyRequestUseBreakdownToJSON } from './CreateFundingApplyRequestUseBreakdown.ts';
import { CreateFundingApplyRequestUsesItem, CreateFundingApplyRequestUsesItemFromJSON, CreateFundingApplyRequestUsesItemToJSON } from './CreateFundingApplyRequestUsesItem.ts';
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
	if (json == null) return json;
	return {
		'requestedCents': json['requestedCents'],
		'legalName': json['legalName'] ?? undefined,
		'entityType': json['entityType'] ?? undefined,
		'yearsOperating': json['yearsOperating'] ?? undefined,
		'monthlyRevenueCrosslyCents': json['monthlyRevenueCrosslyCents'] ?? undefined,
		'monthlyRevenueOtherCents': json['monthlyRevenueOtherCents'] ?? undefined,
		'uses': !exists(json, 'uses') ? undefined : ((json['uses'] as Array<any>).map(CreateFundingApplyRequestUsesItemFromJSON)),
		'useBreakdown': !exists(json, 'useBreakdown') ? undefined : ((json['useBreakdown'] as Array<any>).map(CreateFundingApplyRequestUseBreakdownFromJSON)),
		'termDays': json['termDays'] ?? undefined,
		'autorepayPct': json['autorepayPct'] ?? undefined,
		'documentFileIds': json['documentFileIds'] ?? undefined,
		'attest': json['attest'] ?? undefined,
		'acceptedTermsVersion': json['acceptedTermsVersion'] ?? undefined,
		'intendedUse': json['intendedUse'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function CreateFundingApplyRequestToJSON(value?: CreateFundingApplyRequest | null): any {
	if (value == null) return value;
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
