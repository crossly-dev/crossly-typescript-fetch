export interface ListVaultMarketIndexCommitteeMinutesItemAttendees {
	userId?: string | null;
	name: string;
	role: string;
	independent: boolean;
}
export function ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSON(json: any): ListVaultMarketIndexCommitteeMinutesItemAttendees {
	return ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSONTyped(json, false);
}
export function ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexCommitteeMinutesItemAttendees {
	if (json == null) return json;
	return {
		'userId': json['userId'] ?? undefined,
		'name': json['name'],
		'role': json['role'],
		'independent': json['independent'],
	};
}
export function ListVaultMarketIndexCommitteeMinutesItemAttendeesToJSON(value?: ListVaultMarketIndexCommitteeMinutesItemAttendees | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
		'role': value.role,
		'independent': value.independent,
	};
}
