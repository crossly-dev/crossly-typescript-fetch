export interface UserIdRequest {
	userId: string;
}
export function UserIdRequestFromJSON(json: any): UserIdRequest {
	return UserIdRequestFromJSONTyped(json, false);
}
export function UserIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UserIdRequest {
	if (json == null) return json;
	return {
		'userId': json['userId'],
	};
}
export function UserIdRequestToJSON(value?: UserIdRequest | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
	};
}
