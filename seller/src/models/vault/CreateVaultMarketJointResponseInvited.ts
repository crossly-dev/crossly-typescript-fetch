export interface CreateVaultMarketJointResponseInvited {
	to: string;
	ok: boolean;
	error?: string | null;
}
export function CreateVaultMarketJointResponseInvitedFromJSON(json: any): CreateVaultMarketJointResponseInvited {
	return CreateVaultMarketJointResponseInvitedFromJSONTyped(json, false);
}
export function CreateVaultMarketJointResponseInvitedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketJointResponseInvited {
	if (json == null) return json;
	return {
		'to': json['to'],
		'ok': json['ok'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateVaultMarketJointResponseInvitedToJSON(value?: CreateVaultMarketJointResponseInvited | null): any {
	if (value == null) return value;
	return {
		'to': value.to,
		'ok': value.ok,
		'error': value.error,
	};
}
