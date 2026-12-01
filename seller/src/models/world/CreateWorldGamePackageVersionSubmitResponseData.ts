export interface CreateWorldGamePackageVersionSubmitResponseData {
	semver: string;
	state: CreateWorldGamePackageVersionSubmitResponseDataStateEnum;
	designVersion: number;
}
export enum CreateWorldGamePackageVersionSubmitResponseDataStateEnum {
	Draft = 'draft',
	Pending = 'pending',
	Cancelled = 'cancelled',
	Rejected = 'rejected',
	Approved = 'approved',
	Withdrawn = 'withdrawn'
}
export function CreateWorldGamePackageVersionSubmitResponseDataFromJSON(json: any): CreateWorldGamePackageVersionSubmitResponseData {
	return CreateWorldGamePackageVersionSubmitResponseDataFromJSONTyped(json, false);
}
export function CreateWorldGamePackageVersionSubmitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageVersionSubmitResponseData {
	if (json == null) return json;
	return {
		'semver': json['semver'],
		'state': json['state'],
		'designVersion': json['designVersion'],
	};
}
export function CreateWorldGamePackageVersionSubmitResponseDataToJSON(value?: CreateWorldGamePackageVersionSubmitResponseData | null): any {
	if (value == null) return value;
	return {
		'semver': value.semver,
		'state': value.state,
		'designVersion': value.designVersion,
	};
}
