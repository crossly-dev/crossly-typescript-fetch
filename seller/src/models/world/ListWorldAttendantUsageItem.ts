export interface ListWorldAttendantUsageItem {
	id: string;
	at: string;
	action: string;
	test: boolean;
	sceneId?: string | null;
	tokensIn: number;
	tokensOut: number;
	provider?: string | null;
	model?: string | null;
	detail: { [key: string]: any; };
}
export function ListWorldAttendantUsageItemFromJSON(json: any): ListWorldAttendantUsageItem {
	return ListWorldAttendantUsageItemFromJSONTyped(json, false);
}
export function ListWorldAttendantUsageItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAttendantUsageItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'at': json['at'],
		'action': json['action'],
		'test': json['test'],
		'sceneId': json['sceneId'] ?? undefined,
		'tokensIn': json['tokensIn'],
		'tokensOut': json['tokensOut'],
		'provider': json['provider'] ?? undefined,
		'model': json['model'] ?? undefined,
		'detail': json['detail'],
	};
}
export function ListWorldAttendantUsageItemToJSON(value?: ListWorldAttendantUsageItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'at': value.at,
		'action': value.action,
		'test': value.test,
		'sceneId': value.sceneId,
		'tokensIn': value.tokensIn,
		'tokensOut': value.tokensOut,
		'provider': value.provider,
		'model': value.model,
		'detail': value.detail,
	};
}
