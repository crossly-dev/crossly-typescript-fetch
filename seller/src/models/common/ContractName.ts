export interface ContractName {
	contract: string;
	name?: string | null;
}
export function ContractNameFromJSON(json: any): ContractName {
	return ContractNameFromJSONTyped(json, false);
}
export function ContractNameFromJSONTyped(json: any, ignoreDiscriminator: boolean): ContractName {
	if (json == null) return json;
	return {
		'contract': json['contract'],
		'name': json['name'] ?? undefined,
	};
}
export function ContractNameToJSON(value?: ContractName | null): any {
	if (value == null) return value;
	return {
		'contract': value.contract,
		'name': value.name,
	};
}
