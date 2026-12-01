export interface UpdateWorldVoteRequest {
	key: string;
	vote: UpdateWorldVoteRequestVoteEnum;
}
export enum UpdateWorldVoteRequestVoteEnum {
	Up = 'up',
	Down = 'down'
}
export function UpdateWorldVoteRequestFromJSON(json: any): UpdateWorldVoteRequest {
	return UpdateWorldVoteRequestFromJSONTyped(json, false);
}
export function UpdateWorldVoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldVoteRequest {
	if (json == null) return json;
	return {
		'key': json['key'],
		'vote': json['vote'],
	};
}
export function UpdateWorldVoteRequestToJSON(value?: UpdateWorldVoteRequest | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'vote': value.vote,
	};
}
