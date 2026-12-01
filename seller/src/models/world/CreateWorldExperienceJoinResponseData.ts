export interface CreateWorldExperienceJoinResponseData {
	status: string;
	serverId: string;
	experienceId: string;
	placeId: string;
	region: string;
	url?: string;
	ticket?: string;
	ticketExpiresAt?: string;
	protocolVersion?: number;
	subprotocol?: string;
	reason: string;
	retryAfterMs?: number;
}
export function CreateWorldExperienceJoinResponseDataFromJSON(json: any): CreateWorldExperienceJoinResponseData {
	return CreateWorldExperienceJoinResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceJoinResponseData {
	if (json == null) return json;
	return {
		'status': json['status'],
		'serverId': json['serverId'],
		'experienceId': json['experienceId'],
		'placeId': json['placeId'],
		'region': json['region'],
		'url': json['url'] ?? undefined,
		'ticket': json['ticket'] ?? undefined,
		'ticketExpiresAt': json['ticketExpiresAt'] ?? undefined,
		'protocolVersion': json['protocolVersion'] ?? undefined,
		'subprotocol': json['subprotocol'] ?? undefined,
		'reason': json['reason'],
		'retryAfterMs': json['retryAfterMs'] ?? undefined,
	};
}
export function CreateWorldExperienceJoinResponseDataToJSON(value?: CreateWorldExperienceJoinResponseData | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'serverId': value.serverId,
		'experienceId': value.experienceId,
		'placeId': value.placeId,
		'region': value.region,
		'url': value.url,
		'ticket': value.ticket,
		'ticketExpiresAt': value.ticketExpiresAt,
		'protocolVersion': value.protocolVersion,
		'subprotocol': value.subprotocol,
		'reason': value.reason,
		'retryAfterMs': value.retryAfterMs,
	};
}
