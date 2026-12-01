export interface CreateWeb3RaribleDraftResponseTypedDataDomain {
	name: string;
	version: string;
	chainId: number;
	verifyingContract: string;
}
export function CreateWeb3RaribleDraftResponseTypedDataDomainFromJSON(json: any): CreateWeb3RaribleDraftResponseTypedDataDomain {
	return CreateWeb3RaribleDraftResponseTypedDataDomainFromJSONTyped(json, false);
}
export function CreateWeb3RaribleDraftResponseTypedDataDomainFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftResponseTypedDataDomain {
	if (json == null) return json;
	return {
		'name': json['name'],
		'version': json['version'],
		'chainId': json['chainId'],
		'verifyingContract': json['verifyingContract'],
	};
}
export function CreateWeb3RaribleDraftResponseTypedDataDomainToJSON(value?: CreateWeb3RaribleDraftResponseTypedDataDomain | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'version': value.version,
		'chainId': value.chainId,
		'verifyingContract': value.verifyingContract,
	};
}
