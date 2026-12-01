export interface CreateVaultMarketEntityHaltResponseViewSubaccounts {
	id: string;
	accountId: string;
	name: string;
	strategyTag?: string | null;
	status: string;
	atCustodian: boolean;
	limits?: { [key: string]: any; } | null;
	effectiveLimits: { [key: string]: any; };
	halted: boolean;
	createdAt: string;
}
export function CreateVaultMarketEntityHaltResponseViewSubaccountsFromJSON(json: any): CreateVaultMarketEntityHaltResponseViewSubaccounts {
	return CreateVaultMarketEntityHaltResponseViewSubaccountsFromJSONTyped(json, false);
}
export function CreateVaultMarketEntityHaltResponseViewSubaccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityHaltResponseViewSubaccounts {
	if (json == null) return json;
	return {
		'id': json['id'],
		'accountId': json['accountId'],
		'name': json['name'],
		'strategyTag': json['strategyTag'] ?? undefined,
		'status': json['status'],
		'atCustodian': json['atCustodian'],
		'limits': json['limits'] ?? undefined,
		'effectiveLimits': json['effectiveLimits'],
		'halted': json['halted'],
		'createdAt': json['createdAt'],
	};
}
export function CreateVaultMarketEntityHaltResponseViewSubaccountsToJSON(value?: CreateVaultMarketEntityHaltResponseViewSubaccounts | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'accountId': value.accountId,
		'name': value.name,
		'strategyTag': value.strategyTag,
		'status': value.status,
		'atCustodian': value.atCustodian,
		'limits': value.limits,
		'effectiveLimits': value.effectiveLimits,
		'halted': value.halted,
		'createdAt': value.createdAt,
	};
}
