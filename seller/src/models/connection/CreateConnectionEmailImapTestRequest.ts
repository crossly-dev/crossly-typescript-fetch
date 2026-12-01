export interface CreateConnectionEmailImapTestRequest {
	host: string;
	port?: number;
	username: string;
	password: string;
}
export function CreateConnectionEmailImapTestRequestFromJSON(json: any): CreateConnectionEmailImapTestRequest {
	return CreateConnectionEmailImapTestRequestFromJSONTyped(json, false);
}
export function CreateConnectionEmailImapTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailImapTestRequest {
	if (json == null) return json;
	return {
		'host': json['host'],
		'port': json['port'] ?? undefined,
		'username': json['username'],
		'password': json['password'],
	};
}
export function CreateConnectionEmailImapTestRequestToJSON(value?: CreateConnectionEmailImapTestRequest | null): any {
	if (value == null) return value;
	return {
		'host': value.host,
		'port': value.port,
		'username': value.username,
		'password': value.password,
	};
}
