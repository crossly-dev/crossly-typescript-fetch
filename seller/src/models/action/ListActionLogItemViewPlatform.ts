export interface ListActionLogItemViewPlatform {
	id: string;
	name: string;
	account?: string | null;
}
export function ListActionLogItemViewPlatformFromJSON(json: any): ListActionLogItemViewPlatform {
	return ListActionLogItemViewPlatformFromJSONTyped(json, false);
}
export function ListActionLogItemViewPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewPlatform {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'account': json['account'] ?? undefined,
	};
}
export function ListActionLogItemViewPlatformToJSON(value?: ListActionLogItemViewPlatform | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'account': value.account,
	};
}
