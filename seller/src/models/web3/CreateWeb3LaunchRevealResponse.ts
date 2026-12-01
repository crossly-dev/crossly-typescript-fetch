export interface CreateWeb3LaunchRevealResponse {
	revealedAt: string;
}
export function CreateWeb3LaunchRevealResponseFromJSON(json: any): CreateWeb3LaunchRevealResponse {
	return CreateWeb3LaunchRevealResponseFromJSONTyped(json, false);
}
export function CreateWeb3LaunchRevealResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3LaunchRevealResponse {
	if (json == null) return json;
	return {
		'revealedAt': json['revealedAt'],
	};
}
export function CreateWeb3LaunchRevealResponseToJSON(value?: CreateWeb3LaunchRevealResponse | null): any {
	if (value == null) return value;
	return {
		'revealedAt': value.revealedAt,
	};
}
