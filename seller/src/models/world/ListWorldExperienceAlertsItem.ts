export interface ListWorldExperienceAlertsItem {
	id: string;
	kind: string;
	severity: string;
	message: string;
	data: { [key: string]: any; };
	firedAt: string;
	delivered: boolean;
	suppressed?: string | null;
	acknowledgedAt?: string | null;
}
export function ListWorldExperienceAlertsItemFromJSON(json: any): ListWorldExperienceAlertsItem {
	return ListWorldExperienceAlertsItemFromJSONTyped(json, false);
}
export function ListWorldExperienceAlertsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceAlertsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'severity': json['severity'],
		'message': json['message'],
		'data': json['data'],
		'firedAt': json['firedAt'],
		'delivered': json['delivered'],
		'suppressed': json['suppressed'] ?? undefined,
		'acknowledgedAt': json['acknowledgedAt'] ?? undefined,
	};
}
export function ListWorldExperienceAlertsItemToJSON(value?: ListWorldExperienceAlertsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'severity': value.severity,
		'message': value.message,
		'data': value.data,
		'firedAt': value.firedAt,
		'delivered': value.delivered,
		'suppressed': value.suppressed,
		'acknowledgedAt': value.acknowledgedAt,
	};
}
