export interface ListActionLogItemViewSteps {
	label: string;
	ok: boolean;
	reason?: string | null;
}
export function ListActionLogItemViewStepsFromJSON(json: any): ListActionLogItemViewSteps {
	return ListActionLogItemViewStepsFromJSONTyped(json, false);
}
export function ListActionLogItemViewStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewSteps {
	if (json == null) return json;
	return {
		'label': json['label'],
		'ok': json['ok'],
		'reason': json['reason'] ?? undefined,
	};
}
export function ListActionLogItemViewStepsToJSON(value?: ListActionLogItemViewSteps | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'ok': value.ok,
		'reason': value.reason,
	};
}
