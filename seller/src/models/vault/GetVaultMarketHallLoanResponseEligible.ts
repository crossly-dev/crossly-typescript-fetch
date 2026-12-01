import { CreateVaultMarketHallLoanResponseNext, CreateVaultMarketHallLoanResponseNextFromJSON, CreateVaultMarketHallLoanResponseNextToJSON } from './CreateVaultMarketHallLoanResponseNext.ts';
export interface GetVaultMarketHallLoanResponseEligible {
	vaultItemId: string;
	skuId: string;
	name: string;
	imageUrl?: string | null;
	grade?: string | null;
	canLend: boolean;
	blocker?: string | null;
	next: CreateVaultMarketHallLoanResponseNext;
}
export function GetVaultMarketHallLoanResponseEligibleFromJSON(json: any): GetVaultMarketHallLoanResponseEligible {
	return GetVaultMarketHallLoanResponseEligibleFromJSONTyped(json, false);
}
export function GetVaultMarketHallLoanResponseEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHallLoanResponseEligible {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'skuId': json['skuId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'grade': json['grade'] ?? undefined,
		'canLend': json['canLend'],
		'blocker': json['blocker'] ?? undefined,
		'next': CreateVaultMarketHallLoanResponseNextFromJSON(json['next']),
	};
}
export function GetVaultMarketHallLoanResponseEligibleToJSON(value?: GetVaultMarketHallLoanResponseEligible | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'skuId': value.skuId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'grade': value.grade,
		'canLend': value.canLend,
		'blocker': value.blocker,
		'next': CreateVaultMarketHallLoanResponseNextToJSON(value.next),
	};
}
