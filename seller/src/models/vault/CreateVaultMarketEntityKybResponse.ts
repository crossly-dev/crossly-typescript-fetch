export interface CreateVaultMarketEntityKybResponse {
	kybStatus: CreateVaultMarketEntityKybResponseKybStatusEnum;
	onboardingUrl?: string | null;
}
export enum CreateVaultMarketEntityKybResponseKybStatusEnum {
	Pending = 'pending',
	Rejected = 'rejected',
	Approved = 'approved',
	Restricted = 'restricted'
}
export function CreateVaultMarketEntityKybResponseFromJSON(json: any): CreateVaultMarketEntityKybResponse {
	return CreateVaultMarketEntityKybResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketEntityKybResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityKybResponse {
	if (json == null) return json;
	return {
		'kybStatus': json['kybStatus'],
		'onboardingUrl': json['onboardingUrl'] ?? undefined,
	};
}
export function CreateVaultMarketEntityKybResponseToJSON(value?: CreateVaultMarketEntityKybResponse | null): any {
	if (value == null) return value;
	return {
		'kybStatus': value.kybStatus,
		'onboardingUrl': value.onboardingUrl,
	};
}
