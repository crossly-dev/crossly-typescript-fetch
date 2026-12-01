export interface UpdateTeamSecurityRequest {
	/** Require two-step sign-in (an authenticator app or a passkey) of every teammate. */
	requireTwoFactor: boolean;
}
export function UpdateTeamSecurityRequestFromJSON(json: any): UpdateTeamSecurityRequest {
	return UpdateTeamSecurityRequestFromJSONTyped(json, false);
}
export function UpdateTeamSecurityRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateTeamSecurityRequest {
	if (json == null) return json;
	return {
		'requireTwoFactor': json['requireTwoFactor'],
	};
}
export function UpdateTeamSecurityRequestToJSON(value?: UpdateTeamSecurityRequest | null): any {
	if (value == null) return value;
	return {
		'requireTwoFactor': value.requireTwoFactor,
	};
}
