export interface CreateWeb3LaunchFollowCreatorResponse {
	following: boolean;
}
export function CreateWeb3LaunchFollowCreatorResponseFromJSON(json: any): CreateWeb3LaunchFollowCreatorResponse {
	return CreateWeb3LaunchFollowCreatorResponseFromJSONTyped(json, false);
}
export function CreateWeb3LaunchFollowCreatorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3LaunchFollowCreatorResponse {
	if (json == null) return json;
	return {
		'following': json['following'],
	};
}
export function CreateWeb3LaunchFollowCreatorResponseToJSON(value?: CreateWeb3LaunchFollowCreatorResponse | null): any {
	if (value == null) return value;
	return {
		'following': value.following,
	};
}
