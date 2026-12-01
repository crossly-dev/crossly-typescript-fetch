export interface CreateConnectionStoreCopyRequest {
	kind: CreateConnectionStoreCopyRequestKindEnum;
	connectionId: string;
	storefrontIds: Array<string>;
}
export enum CreateConnectionStoreCopyRequestKindEnum {
	Api = 'api',
	Cookie = 'cookie'
}
export function CreateConnectionStoreCopyRequestFromJSON(json: any): CreateConnectionStoreCopyRequest {
	return CreateConnectionStoreCopyRequestFromJSONTyped(json, false);
}
export function CreateConnectionStoreCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreCopyRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'connectionId': json['connectionId'],
		'storefrontIds': json['storefrontIds'],
	};
}
export function CreateConnectionStoreCopyRequestToJSON(value?: CreateConnectionStoreCopyRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'connectionId': value.connectionId,
		'storefrontIds': value.storefrontIds,
	};
}
