export interface CreateMagicScanResponseMatchReferenceIdentifier {
	namespace: string;
	value: string;
}
export function CreateMagicScanResponseMatchReferenceIdentifierFromJSON(json: any): CreateMagicScanResponseMatchReferenceIdentifier {
	return CreateMagicScanResponseMatchReferenceIdentifierFromJSONTyped(json, false);
}
export function CreateMagicScanResponseMatchReferenceIdentifierFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanResponseMatchReferenceIdentifier {
	if (json == null) return json;
	return {
		'namespace': json['namespace'],
		'value': json['value'],
	};
}
export function CreateMagicScanResponseMatchReferenceIdentifierToJSON(value?: CreateMagicScanResponseMatchReferenceIdentifier | null): any {
	if (value == null) return value;
	return {
		'namespace': value.namespace,
		'value': value.value,
	};
}
