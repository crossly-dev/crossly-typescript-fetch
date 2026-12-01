export interface CreateVaultMarketGradeToVaultRequest {
	source: CreateVaultMarketGradeToVaultRequestSourceEnum;
	inventoryItemId?: string;
	vaultItemId?: string;
	runId?: string;
	/** What it is worth, for the grader's tier limit and insurance (a raw vault unit defaults to its mark). */
	declaredValueCents?: number;
	/** The price in mind. Shown again after the grade; never placed without a confirmation. */
	targetPriceCents?: number;
	prescreen?: boolean;
	missMode?: CreateVaultMarketGradeToVaultRequestMissModeEnum;
}
export enum CreateVaultMarketGradeToVaultRequestSourceEnum {
	Inventory = 'inventory',
	VaultUnit = 'vault_unit'
}/**
*/
export enum CreateVaultMarketGradeToVaultRequestMissModeEnum {
	Release = 'release',
	RollOver = 'roll_over'
}
export function CreateVaultMarketGradeToVaultRequestFromJSON(json: any): CreateVaultMarketGradeToVaultRequest {
	return CreateVaultMarketGradeToVaultRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketGradeToVaultRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradeToVaultRequest {
	if (json == null) return json;
	return {
		'source': json['source'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'runId': json['runId'] ?? undefined,
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
		'targetPriceCents': json['targetPriceCents'] ?? undefined,
		'prescreen': json['prescreen'] ?? undefined,
		'missMode': json['missMode'] ?? undefined,
	};
}
export function CreateVaultMarketGradeToVaultRequestToJSON(value?: CreateVaultMarketGradeToVaultRequest | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'inventoryItemId': value.inventoryItemId,
		'vaultItemId': value.vaultItemId,
		'runId': value.runId,
		'declaredValueCents': value.declaredValueCents,
		'targetPriceCents': value.targetPriceCents,
		'prescreen': value.prescreen,
		'missMode': value.missMode,
	};
}
