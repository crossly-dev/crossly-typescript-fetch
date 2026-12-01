export interface CreateCosmAttestationAnchorResponseData {
	recorded: boolean;
}
export function CreateCosmAttestationAnchorResponseDataFromJSON(json: any): CreateCosmAttestationAnchorResponseData {
	return CreateCosmAttestationAnchorResponseDataFromJSONTyped(json, false);
}
export function CreateCosmAttestationAnchorResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAttestationAnchorResponseData {
	if (json == null) return json;
	return {
		'recorded': json['recorded'],
	};
}
export function CreateCosmAttestationAnchorResponseDataToJSON(value?: CreateCosmAttestationAnchorResponseData | null): any {
	if (value == null) return value;
	return {
		'recorded': value.recorded,
	};
}
