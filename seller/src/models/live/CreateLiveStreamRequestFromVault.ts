export interface CreateLiveStreamRequestFromVault {
	platformListingId: string;
	vaultItemId?: string | null;
}
export function CreateLiveStreamRequestFromVaultFromJSON(json: any): CreateLiveStreamRequestFromVault {
	return CreateLiveStreamRequestFromVaultFromJSONTyped(json, false);
}
export function CreateLiveStreamRequestFromVaultFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamRequestFromVault {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'vaultItemId': json['vaultItemId'] ?? undefined,
	};
}
export function CreateLiveStreamRequestFromVaultToJSON(value?: CreateLiveStreamRequestFromVault | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'vaultItemId': value.vaultItemId,
	};
}
