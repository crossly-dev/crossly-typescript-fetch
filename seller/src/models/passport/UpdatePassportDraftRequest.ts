export interface UpdatePassportDraftRequest {
	step?: UpdatePassportDraftRequestStepEnum;
	template?: string | null;
	addItemIds?: Array<string>;
	removePassportIds?: Array<string>;
}
export enum UpdatePassportDraftRequestStepEnum {
	Items = 'items',
	Details = 'details',
	Review = 'review',
	Capture = 'capture',
	Attach = 'attach'
}
export function UpdatePassportDraftRequestFromJSON(json: any): UpdatePassportDraftRequest {
	return UpdatePassportDraftRequestFromJSONTyped(json, false);
}
export function UpdatePassportDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePassportDraftRequest {
	if (json == null) return json;
	return {
		'step': json['step'] ?? undefined,
		'template': json['template'] ?? undefined,
		'addItemIds': json['addItemIds'] ?? undefined,
		'removePassportIds': json['removePassportIds'] ?? undefined,
	};
}
export function UpdatePassportDraftRequestToJSON(value?: UpdatePassportDraftRequest | null): any {
	if (value == null) return value;
	return {
		'step': value.step,
		'template': value.template,
		'addItemIds': value.addItemIds,
		'removePassportIds': value.removePassportIds,
	};
}
